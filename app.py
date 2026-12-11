
import os
import uuid

import sys

from fastapi import Request
from fastapi.exceptions import RequestValidationError
from fastapi.responses import JSONResponse
from fastapi.encoders import jsonable_encoder

from fastapi import FastAPI, HTTPException
from pydantic import BaseModel, Field, ConfigDict
from openai import OpenAI
from openai import APITimeoutError, APIConnectionError

from main import run_turn, BASE_URL,plan_command,finish_command

from typing import Literal

api_key = os.getenv("DEEPSEEK_API_KEY", "").strip()

if not api_key:
    raise RuntimeError("没有读取到 DEEPSEEK_API_KEY")



# 创建 FastAPI 专用的 DeepSeek 客户端
client = OpenAI(
    api_key=api_key,
    base_url=BASE_URL,
    timeout=30.0,           #单次 HTTP 请求最多等待约30秒
    max_retries=0           #不自动重试
)
#问题：
#为什么不直接复用终端里的 client？

#因为终端程序和 FastAPI 服务是两种不同的运行入口。

#它们可以使用同一个 API Key 和相同的配置，但各自需要初始化自己的客户端。




# 1. 创建 FastAPI 应用对象,以后你定义的 HTTP 接口都会注册到这个 app 对象上。
app = FastAPI(
    title="UE Agent Bridge",
    description="UE5 AI Agent 本地服务",
    version="1.0.0"
)

# 2. 定义健康检查接口
@app.get("/health")
#当 /health 被访问时，它就会执行。
def health_check():

    return {
        "status": "ok",
        "message": "UE Agent Bridge 服务运行正常"
    }


# 定义客户端发送的数据格式
#它继承了 BaseModel。
class CommandRequest(BaseModel):

    #表示自动去除字符串首尾的空格。 
    model_config = ConfigDict(str_strip_whitespace=True)

    text: str = Field(
        min_length=1,
        max_length=1000
    )

    session_id: str = Field(
        min_length=1,
        max_length=128
    )

#定义 UE 回传的数据
class ActionResult(BaseModel):
    tool_call_id: str
    status: Literal["success", "failed", "skipped"]
    message: str

class ActionResultRequest(BaseModel):
    request_id: str
    session_id: str
    results: list[ActionResult]


def make_error_response(
        request,
        status_code,
        error_code,
        message,
        details=None
):

    request_id = request.state.request_id

    payload = {
        "request_id": request_id,
        "session_id": getattr(
            request.state,
            "session_id",
            None
        ),
        "status": "error",
        "error": {
            "code": error_code,
            "message": message
        }
    }

    if details is not None:
        payload["error"]["details"] = details

    return JSONResponse(
        status_code=status_code,
        content=jsonable_encoder(payload)
    )

#async def：定义异步函数，调用时会产生一个协程对象(Coroutine），需要由事件循环调度执行。

#请求刚进入 FastAPI，就生成 request_id,这样即使 Pydantic 拒绝请求，也有 request_id。
@app.middleware("http")
async def add_request_id(request: Request, call_next):

    # 每个 HTTP 请求先生成一个 ID
    request_id = uuid.uuid4().hex

    # 保存到当前请求对象
    request.state.request_id = request_id

    # 继续处理请求
    response = await call_next(request)

    # 把 ID 放入 HTTP 响应头
    response.headers["X-Request-ID"] = request_id

    return response

#注册 Pydantic 错误处理器
@app.exception_handler(RequestValidationError)
async def validation_error_handler(request: Request, exc: RequestValidationError):

    return make_error_response(
        request,
        422,
        "VALIDATION_ERROR",
        "请求参数不合法",
        details=jsonable_encoder(exc.errors())
    )

#注册 API 超时处理器
@app.exception_handler(APITimeoutError)
async def api_timeout_handler(request: Request, exc: APITimeoutError):

    return make_error_response(
        request,
        504,
        "REQUEST_TIMEOUT",
        "模型请求超时，请稍后重试"
    )

#注册 API 网络错误处理器
@app.exception_handler(APIConnectionError)
async def api_connection_handler(request: Request, exc: APIConnectionError):

    print(
        f"[API 网络错误] request_id={request.state.request_id}: {exc}",
        file=sys.stderr
    )

    return make_error_response(
        request,
        502,
        "API_CONNECTION_ERROR",
        "无法连接大模型服务，请检查网络或代理"
    )

#注册通用异常处理器
@app.exception_handler(Exception)
async def general_error_handler(request: Request, exc: Exception):

    print(
        f"[服务内部错误] request_id={request.state.request_id} "
        f"type={type(exc).__name__} error={exc}",
        file=sys.stderr
    )

    return make_error_response(
        request,
        500,
        "AGENT_EXECUTION_ERROR",
        "Agent 处理失败，请根据 request_id 查看服务日志"
    )

#DeepSeek 超时，自动进入超时处理器。

#网络连接失败，自动进入网络错误处理器。

#Agent 内部错误，自动进入通用异常处理器。


#request 是 FastAPI 根据客户端请求自动创建的 CommandRequest 对象,自动执行类似：CommandRequest(**json_data)
@app.post("/command")
def receive_command(
        request: CommandRequest,
        http_request: Request
):

    request_id = http_request.state.request_id

    user_input = request.text
    session_id = request.session_id

    # 让异常处理器也能取得 session_id
    http_request.state.session_id = session_id

    result = plan_command(
        client,
        session_id,
        user_input,
        request_id=request_id
    )

    return {
        "request_id": request_id,
        "session_id": session_id,
        "status": result["status"],
        "message": result["message"],
        "actions": result["actions"]
    }

@app.post("/action_result")
def receive_action_result(request: ActionResultRequest):
    try:
        message = finish_command(
            client,
            request.session_id,
            request.request_id,
            [item.model_dump() for item in request.results],
        )
    except ValueError as exc:
        raise HTTPException(status_code=400, detail=str(exc)) from exc

    return {
        "request_id": request.request_id,
        "session_id": request.session_id,
        "status": "success",
        "message": message,
        "actions": [],
    }