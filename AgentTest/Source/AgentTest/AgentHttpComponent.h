
#pragma once

#include "CoreMinimal.h"
#include "Components/ActorComponent.h"
#include "Interfaces/IHttpRequest.h"
#include "Interfaces/IHttpResponse.h"
#include "AgentHttpComponent.generated.h"

//Dynamic 表示它支持 UE 的反射系统，可以配合 BlueprintAssignable 让蓝图绑定事件。
//Multicast 表示可以有多个监听者。比如界面可以显示结果，另一个监听者可以更新调试面板。
//OneParam 表示广播时会传一个参数。成功事件传 ResponseJson，失败事件传 ErrorMessage。

// HTTP 请求成功事件
DECLARE_DYNAMIC_MULTICAST_DELEGATE_OneParam(
	FAgentResponseReceived,
	const FString&,
	ResponseJson
);


// HTTP 请求失败事件
DECLARE_DYNAMIC_MULTICAST_DELEGATE_OneParam(
	FAgentRequestFailed,
	const FString&,
	ErrorMessage
);

DECLARE_DYNAMIC_MULTICAST_DELEGATE_OneParam(
	FAgentFinalReplyReceived,
	const FString&,
	Message
);

USTRUCT(BlueprintType)
struct FAgentToolResult
{
	GENERATED_BODY()

	UPROPERTY(EditAnywhere, BlueprintReadWrite, Category="Agent")
	FString ToolCallId;

	UPROPERTY(EditAnywhere, BlueprintReadWrite, Category="Agent")
	FString Status;

	UPROPERTY(EditAnywhere, BlueprintReadWrite, Category="Agent")
	FString Message;
};


UCLASS(ClassGroup=(Custom), meta=(BlueprintSpawnableComponent))
class AGENTTEST_API UAgentHttpComponent : public UActorComponent
{
	GENERATED_BODY()

public:

	UAgentHttpComponent();

	// 发送玩家指令
	UFUNCTION(BlueprintCallable, Category="Agent")
	void SendCommand(
		const FString& Text,
		const FString& SessionId
	);

	// 请求成功时通知蓝图
	UPROPERTY(BlueprintAssignable, Category="Agent")
	FAgentResponseReceived OnResponseReceived;

	// 请求失败时通知蓝图
	UPROPERTY(BlueprintAssignable, Category="Agent")
	FAgentRequestFailed OnRequestFailed;
	
	UPROPERTY(BlueprintAssignable, Category = "Agent")
	FAgentFinalReplyReceived OnFinalReplyReceived;

	UFUNCTION(BlueprintCallable, Category="Agent")
	void SendActionResult(
		const FString& RequestId,
		const FString& SessionId,
		const TArray<FAgentToolResult>& Results
	);
	
	void OnActionResultCompleted(
	FHttpRequestPtr Request,
	FHttpResponsePtr Response,
	bool bWasSuccessful
	);
	
protected:

	// HTTP 请求完成回调
	void OnRequestCompleted(
		FHttpRequestPtr Request,
		FHttpResponsePtr Response,
		bool bWasSuccessful
	);

};
