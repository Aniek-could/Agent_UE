
#pragma once

#include "CoreMinimal.h"
#include "Components/ActorComponent.h"
#include "Interfaces/IHttpRequest.h"
#include "Interfaces/IHttpResponse.h"
#include "AgentHttpComponent.generated.h"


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


protected:

	// HTTP 请求完成回调
	void OnRequestCompleted(
		FHttpRequestPtr Request,
		FHttpResponsePtr Response,
		bool bWasSuccessful
	);

};
