
#include "AgentHttpComponent.h"

#include "HttpModule.h"
#include "Dom/JsonObject.h"
#include "Interfaces/IHttpRequest.h"
#include "Interfaces/IHttpResponse.h"
#include "Serialization/JsonSerializer.h"
#include "Serialization/JsonReader.h"
#include "Serialization/JsonWriter.h"


// 构造函数
UAgentHttpComponent::UAgentHttpComponent()
{
    PrimaryComponentTick.bCanEverTick = false;
}


// =========================
// 1. 发送玩家指令
// =========================

void UAgentHttpComponent::SendCommand(
    const FString& Text,
    const FString& SessionId
)

{
    // 检查输入
    if (Text.TrimStartAndEnd().IsEmpty() ||
        SessionId.TrimStartAndEnd().IsEmpty())
    {
        OnRequestFailed.Broadcast(
            TEXT("指令或 Session ID 不能为空")
        );
        return;
    }

    //TSharedRef 是 UE 的一种智能指针，表示持有一个一定存在的对象，并和其他持有者共享它的生命周期。
    // 创建 HTTP 请求
    TSharedRef<IHttpRequest, ESPMode::ThreadSafe> Request =
        FHttpModule::Get().CreateRequest();


    // 设置请求地址
    Request->SetURL(
        TEXT("http://127.0.0.1:8000/command")
    );


    // 设置请求方式
    Request->SetVerb(TEXT("POST"));


    // 设置请求头,SetHeader() 声明请求体是什么格式。
    Request->SetHeader(
        TEXT("Content-Type"),
        TEXT("application/json")
    );


    // =========================
    // 2. 创建 JSON 请求数据
    // =========================

    TSharedPtr<FJsonObject> JsonObject =
        MakeShared<FJsonObject>();


    JsonObject->SetStringField(
        TEXT("text"),
        Text
    );

    JsonObject->SetStringField(
        TEXT("session_id"),
        SessionId
    );


    // =========================
    // 3. JSON 序列化
    // =========================

    FString RequestBody;

    TSharedRef<TJsonWriter<>> Writer =
        TJsonWriterFactory<>::Create(&RequestBody);
    
    //尝试把 JsonObject 转成 JSON 字符串，如果转换失败，就进入 if 里面处理错误。
    if (!FJsonSerializer::Serialize(
        JsonObject.ToSharedRef(),
        Writer
    ))
    {
        OnRequestFailed.Broadcast(
            TEXT("JSON 序列化失败")
        );
        return;
    }


    // 设置 HTTP 请求内容
    Request->SetContentAsString(RequestBody);


    // =========================
    // 4. 绑定请求完成回调
    // =========================

    Request->OnProcessRequestComplete().BindUObject(
        this,
        &UAgentHttpComponent::OnRequestCompleted
    );


    // =========================
    // 5. 启动异步 HTTP 请求
    // =========================

    if (!Request->ProcessRequest())
    {
        OnRequestFailed.Broadcast(
            TEXT("HTTP 请求启动失败")
        );
    }
}


// =========================
// 6. HTTP 请求完成回调
// =========================

void UAgentHttpComponent::SendActionResult(const FString& RequestId, const FString& SessionId,
    const TArray<FAgentToolResult>& Results)
{
    TSharedRef<FJsonObject> Body = MakeShared<FJsonObject>();
    Body->SetStringField(TEXT("request_id"), RequestId);
    Body->SetStringField(TEXT("session_id"), SessionId);

    TArray<TSharedPtr<FJsonValue>> Items;
    for (const FAgentToolResult& Result : Results)
    {
        TSharedRef<FJsonObject> Item = MakeShared<FJsonObject>();
        Item->SetStringField(TEXT("tool_call_id"), Result.ToolCallId);
        Item->SetStringField(TEXT("status"), Result.Status);
        Item->SetStringField(TEXT("message"), Result.Message);
        Items.Add(MakeShared<FJsonValueObject>(Item));
    }
    Body->SetArrayField(TEXT("results"), Items);
    
    // 1. 把刚才组装好的 Body 转成可以通过 HTTP 发送的 JSON 字符串
    FString RequestBody;
    TSharedRef<TJsonWriter<>> Writer = TJsonWriterFactory<>::Create(&RequestBody);

    if (!FJsonSerializer::Serialize(Body, Writer))
    {
        OnRequestFailed.Broadcast(TEXT("动作结果 JSON 序列化失败"));
        return;
    }

    // 2. 创建请求，指定 Python 接口
    auto Request = FHttpModule::Get().CreateRequest();
    Request->SetURL(TEXT("http://127.0.0.1:8000/action_result"));
    Request->SetVerb(TEXT("POST"));
    Request->SetHeader(TEXT("Content-Type"), TEXT("application/json"));
    Request->SetContentAsString(RequestBody);

    // 3. 告诉 UE：这个请求结束时，调用下面这个 C++ 函数
    Request->OnProcessRequestComplete().BindUObject(
        this,
        &UAgentHttpComponent::OnActionResultCompleted
    );

    // 4. 真正发出去
    if (!Request->ProcessRequest())
    {
        OnRequestFailed.Broadcast(TEXT("动作结果请求未能启动"));
    }
}

void UAgentHttpComponent::OnActionResultCompleted(
    FHttpRequestPtr Request,
    FHttpResponsePtr Response,
    bool bWasSuccessful
)
{
    if (!bWasSuccessful || !Response.IsValid())
    {
        OnRequestFailed.Broadcast(TEXT("动作已结束，但未收到 Python 的最终回复"));
        return;
    }

    const int32 StatusCode = Response->GetResponseCode();
    const FString ResponseBody = Response->GetContentAsString();

    if (StatusCode < 200 || StatusCode >= 300)
    {
        OnRequestFailed.Broadcast(FString::Printf(
            TEXT("提交动作结果失败（HTTP %d）：%s"),
            StatusCode, *ResponseBody
        ));
        return;
    }

    TSharedPtr<FJsonObject> ResponseObject;
    auto Reader = TJsonReaderFactory<>::Create(ResponseBody);

    if (!FJsonSerializer::Deserialize(Reader, ResponseObject) ||
        !ResponseObject.IsValid())
    {
        OnRequestFailed.Broadcast(TEXT("Python 返回的最终回复不是有效的 JSON"));
        return;
    }

    FString FinalMessage;
    if (!ResponseObject->TryGetStringField(TEXT("message"), FinalMessage))
    {
        OnRequestFailed.Broadcast(TEXT("Python 的最终回复缺少 message 字段"));
        return;
    }

    // 玩家蓝图绑定的事件，会在这一行被触发
    OnFinalReplyReceived.Broadcast(FinalMessage);
}

void UAgentHttpComponent::OnRequestCompleted(
    FHttpRequestPtr Request,
    FHttpResponsePtr Response,
    bool bWasSuccessful
)
{
    // 检查网络请求是否成功
    if (!bWasSuccessful || !Response.IsValid())
    {
        OnRequestFailed.Broadcast(
            TEXT("无法连接 Python 服务")
        );
        return;
    }


    // 获取 HTTP 状态码
    int32 StatusCode = Response->GetResponseCode();

    // 获取响应内容
    FString ResponseBody = Response->GetContentAsString();


    // 检查 HTTP 状态
    if (StatusCode < 200 || StatusCode >= 300)
    {
        OnRequestFailed.Broadcast(
            FString::Printf(
                TEXT("HTTP 请求失败，状态码：%d，响应：%s"),
                StatusCode,
                *ResponseBody
            )
        );
        return;
    }


    // =========================
    // 7. 解析 Python 返回的 JSON
    // =========================

    TSharedPtr<FJsonObject> ResponseObject;

    TSharedRef<TJsonReader<>> Reader =
        TJsonReaderFactory<>::Create(ResponseBody);

    if (!FJsonSerializer::Deserialize(
        Reader,
        ResponseObject
    ) || !ResponseObject.IsValid())
    {
        OnRequestFailed.Broadcast(
            TEXT("Python 返回的 JSON 解析失败")
        );
        return;
    }


    // =========================
    // 8. 读取返回字段
    // =========================

    FString RequestId;
    FString Status;
    FString Message;

    ResponseObject->TryGetStringField(
        TEXT("request_id"),
        RequestId
    );

    ResponseObject->TryGetStringField(
        TEXT("status"),
        Status
    );

    ResponseObject->TryGetStringField(
        TEXT("message"),
        Message
    );


    UE_LOG(
        LogTemp,
        Log,
        TEXT("Request ID: %s"),
        *RequestId
    );

    UE_LOG(
        LogTemp,
        Log,
        TEXT("Agent Status: %s"),
        *Status
    );

    UE_LOG(
        LogTemp,
        Log,
        TEXT("Agent Message: %s"),
        *Message
    );


    // =========================
    // 9. 读取 actions 数组
    // =========================

    const TArray<TSharedPtr<FJsonValue>>* Actions = nullptr;

    if (ResponseObject->TryGetArrayField(
        TEXT("actions"),
        Actions
    ) && Actions != nullptr)
    {
        for (const TSharedPtr<FJsonValue>& ActionValue : *Actions)
        {
            TSharedPtr<FJsonObject> ActionObject =
                ActionValue->AsObject();

            if (!ActionObject.IsValid())
            {
                continue;
            }

            FString ActionName;
            FString ActionStatus;

            ActionObject->TryGetStringField(
                TEXT("action"),
                ActionName
            );

            ActionObject->TryGetStringField(
                TEXT("status"),
                ActionStatus
            );

            UE_LOG(
                LogTemp,
                Log,
                TEXT("Action: %s, Status: %s"),
                *ActionName,
                *ActionStatus
            );
        }
    }


    // 将原始 JSON 通知给蓝图
    OnResponseReceived.Broadcast(ResponseBody);
}
