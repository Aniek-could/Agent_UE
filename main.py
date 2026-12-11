import json
import os
import sys
import uuid
from datetime import datetime
from pathlib import Path

from openai import OpenAI


MODEL = "deepseek-flash"
BASE_URL = "https://api.deepseek.com"
TRACE_PATH = Path(__file__).resolve().with_name("agent_trace.jsonl")
MAX_TOOL_ROUNDS = 8

ALLOWED_DIRECTIONS = ["forward", "backward", "left", "right"]
ALLOWED_ANIMATIONS = ["待机", "走路", "跑步", "跳跃"]


def jump_character():
    print("[本地函数] jump_character() 正在执行")
    return "角色跳跃成功"


def move_character(direction, distance_cm):
    print(f"[本地函数] 角色向 {direction} 移动 {distance_cm} 厘米")
    return f"角色向 {direction} 移动了 {distance_cm} 厘米"


def play_animation(name):
    print(f"[本地函数] 播放{name}动画")
    return f"角色成功播放{name}动画"


tools = [
    {
        "type": "function",
        "function": {
            "name": "jump_character",
            "description": "让游戏角色跳跃一次。",
            "parameters": {
                "type": "object",
                "properties": {},
                "required": [],
                "additionalProperties": False,
            },
        },
    },
    {
        "type": "function",
        "function": {
            "name": "move_character",
            "description": "让游戏角色向指定方向移动 1 到 500 厘米。",
            "parameters": {
                "type": "object",
                "properties": {
                    "direction": {
                        "type": "string",
                        "enum": ALLOWED_DIRECTIONS,
                    },
                    "distance_cm": {
                        "type": "number",
                        "minimum": 1,
                        "maximum": 500,
                    },
                },
                "required": ["direction", "distance_cm"],
                "additionalProperties": False,
            },
        },
    },
    {
        "type": "function",
        "function": {
            "name": "play_animation",
            "description": "播放白名单内的角色动画。",
            "parameters": {
                "type": "object",
                "properties": {
                    "name": {
                        "type": "string",
                        "enum": ALLOWED_ANIMATIONS,
                    },
                },
                "required": ["name"],
                "additionalProperties": False,
            },
        },
    },
]

instructions = """\
你是一个 UE 游戏角色控制助手。使用 jump_character 让角色跳跃，
使用 move_character 移动角色，使用 play_animation 播放动画。

1. 移动方向仅限 forward、backward、left、right。
2. 移动距离必须在 1 到 500 厘米之间，含两个端点。
3. 距离超出范围时，告知用户合法范围。
4. 动画仅限待机、走路、跑步、跳跃。用户要求未知动画时，告知允许的动画。
5. 当用户说“然后”“继续”“再按刚才的方向”等时，结合当前会话的历史理解。
6. 如果当前指令和当前会话的历史都无法确定所需参数，询问用户。
7. 玩家用“然后、接着、再”明确指定多个动作，且每个动作的参数已经确定时，
   在第一次回复中按顺序返回所有工具调用。UE 会依次执行，前一个失败时会跳过后续动作。
   例如“往前走500cm，然后walk一下”需要返回两个工具调用：
   第一个是 move_character(direction="forward", distance_cm=500)，
   第二个是 play_animation(name="走路")。

8. 收到 UE 的工具结果后，逐项核对玩家原始指令。
   只有返回 success 的动作可以说“已完成”。
   failed 的动作说明失败原因，skipped 的动作说明已跳过。
   玩家要求但没有对应工具结果的动作，应明确说“未确认执行”。
9. 仅使用当前会话提供的历史。

总结：处理完玩家指令后，用一段自然的中文回复。说明本轮调用了哪个函数、
它对应哪个动作，并询问玩家接下来想做什么。有多个动作时，按顺序描述。
根据收到的结果描述成功或失败。如果游戏端尚未确认动作完成，
请说“已安排”，并说明正在等待游戏端确认。
"""

#sessions 保存已经结束的对话，pending_turns 保存正在等待 UE 执行的这一轮。
sessions = {}
pending_turns = {}

#日志记录，包括回答失败，输入成功……
#**details 可以接收数量不固定的关键字参数，并将它们收集成一个字典。
def trace_event(request_id, session_id, step, status, **details):
    event = {
        "timestamp": datetime.now().astimezone().isoformat(timespec="milliseconds"),
        "request_id": request_id,
        "session_id": session_id,
        "step": step,
        "status": status,
        **details,
    }
    try:
        with TRACE_PATH.open("a", encoding="utf-8") as file:
            file.write(json.dumps(event, ensure_ascii=False) + "\n")
    except OSError as exc:
        print(f"[日志写入失败] {TRACE_PATH}，{exc}", file=sys.stderr)

#客户端请求回答
def ask_model(client, messages, *, tool_choice="auto"):
    response = client.chat.completions.create(
        model=MODEL,
        messages=messages,
        tools=tools,
        tool_choice=tool_choice,
        extra_body={"thinking": {"type": "disabled"}},
    )

    if not response.choices:
        raise RuntimeError("DeepSeek 未返回任何候选消息。")
    #raise 是 Python 中的主动抛出异常的关键字。

    choice = response.choices[0]
    if choice.finish_reason not in ("stop", "tool_calls"):
        raise RuntimeError(f"模型响应未正常完成（{choice.finish_reason}）。")
    return choice.message

#检查 JSON 中是否出现了不合法的特殊数值，如果出现，就主动抛出异常，拒绝解析。
def reject_json_constant(value):
    raise ValueError(f"JSON 不支持数值 {value}。")

#检查异常
def validate_tool_arguments(action, arguments):
    if not isinstance(arguments, dict):
        raise ValueError("工具参数必须是 JSON 对象。")

    if action == "jump_character":
        if arguments:
            raise ValueError("跳跃工具不接受参数。")
    elif action == "move_character":
        if arguments.keys() != {"direction", "distance_cm"}:
            raise ValueError("移动工具仅接受 direction 和 distance_cm。")
        if arguments["direction"] not in ALLOWED_DIRECTIONS:
            raise ValueError("方向必须是 forward、backward、left 或 right。")
        distance = arguments["distance_cm"]
        if type(distance) not in (int, float) or not 1 <= distance <= 500:
            raise ValueError("移动距离必须是 1 到 500 之间的数字，单位为厘米。")
    elif action == "play_animation":
        if arguments.keys() != {"name"}:
            raise ValueError("动画工具仅接受 name 参数。")
        if arguments["name"] not in ALLOWED_ANIMATIONS:
            raise ValueError("动画必须是待机、走路、跑步或跳跃。")
    else:
        raise ValueError(f"未知工具 {action}。")


#每次需要调用函数的时候验证（一次性）
def execute_tool(tool_call, request_id, session_id):

    action = tool_call.function.name
    raw_arguments = tool_call.function.arguments

    # 保存解析后的参数
    arguments = None

    details = {
        "action": action,
        "tool_call_id": tool_call.id
    }

    trace_event(
        request_id, session_id,
        "tool_validation", "started",
        raw_arguments=raw_arguments,
        **details
    )

    # 第一阶段：解析和验证参数
    try:
        arguments = json.loads(
            raw_arguments,
            parse_constant=reject_json_constant
        )

        validate_tool_arguments(action, arguments)

    except (TypeError, ValueError, RecursionError) as exc:

        trace_event(
            request_id, session_id,
            "tool_validation", "rejected",
            error=str(exc),
            **details
        )

        return {
            "action": action,
            "parameters": arguments,
            "status": "rejected",
            "error": str(exc)
        }

    # 第二阶段：记录验证成功
    details["parameters"] = arguments

    trace_event(
        request_id, session_id,
        "tool_validation", "success",
        **details
    )

    trace_event(
        request_id, session_id,
        "tool_execution", "started",
        **details
    )

    # 第三阶段：执行本地工具
    try:

        if action == "jump_character":
            result = jump_character()

        elif action == "move_character":
            result = move_character(**arguments)

        elif action == "play_animation":
            result = play_animation(**arguments)

        else:
            raise ValueError(f"未知工具：{action}")

    except Exception as exc:

        trace_event(
            request_id, session_id,
            "tool_execution", "error",
            error_type=type(exc).__name__,
            error=str(exc),
            **details
        )

        return {
            "action": action,
            "parameters": arguments,
            "status": "error",
            "error": f"{action} 执行异常。"
        }

    # 第四阶段：记录执行成功
    trace_event(
        request_id, session_id,
        "tool_execution", "success",
        result=result,
        **details
    )

    # 第五阶段：返回完整工具执行记录
    return {
        "action": action,
        "parameters": arguments,
        "status": "success",
        "result": result
    }


#重新抛出刚刚捕获的异常，让上层程序也知道发生了错误，用户输入成功后的执行的代码

def run_turn(client, session_id, user_input, request_id=None):

    if request_id is None:
        request_id = uuid.uuid4().hex

    print(f"[Request ID] {request_id}")

    # 1. 获取当前会话历史
    history = sessions.get(
        session_id,
        [{"role": "system", "content": instructions}]
    )

    messages = history.copy()

    # 2. 添加用户输入
    messages.append({
        "role": "user",
        "content": user_input
    })

    # 3. 保存本轮所有工具执行记录,记录的是本轮动作
    actions = []

    trace_event(
        request_id,
        session_id,
        "receive_input",
        "success",
        content=user_input
    )

    step = "first_model_request"

    try:

        # 4. 多轮请求模型
        for tool_round in range(MAX_TOOL_ROUNDS + 1):

            step = (
                "first_model_request"
                if tool_round == 0
                else "followup_model_request"
            )

            trace_event(
                request_id,
                session_id,
                step,
                "started",
                round=tool_round
            )

            # 请求模型
            reply = ask_model(client, messages)

            calls = reply.tool_calls or []

            trace_event(
                request_id,
                session_id,
                step,
                "success",
                round=tool_round,
                tool_call_count=len(calls)
            )

            # 5. 模型不再要求调用工具，生成最终答复
            if not calls:

                step = "final_response"

                if (
                        not isinstance(reply.content, str)
                        or not reply.content.strip()
                ):
                    raise RuntimeError(
                        "模型未返回有效的最终回复。"
                    )

                messages.append({
                    "role": "assistant",
                    "content": reply.content
                })

                # 正常完成后才提交会话
                sessions[session_id] = messages

                trace_event(
                    request_id,
                    session_id,
                    step,
                    "success",
                    content=reply.content,
                    message_count=len(messages),
                    action_count=len(actions)
                )

                # 返回结构化结果
                return {
                    "request_id": request_id,
                    "session_id": session_id,
                    "status": "success",
                    "message": reply.content,
                    "actions": actions
                }

            # 6. 处理工具调用
            step = "tool_selection"

            if tool_round == MAX_TOOL_ROUNDS:
                raise RuntimeError(
                    "本轮已达到工具调用轮数上限。"
                )

            call_ids = set()
            assistant_calls = []

            for call in calls:

                if (
                        call.type != "function"
                        or not call.id
                        or call.id in call_ids
                ):
                    raise RuntimeError(
                        "模型返回了无效或重复的工具调用 ID。"
                    )

                call_ids.add(call.id)

                assistant_calls.append({
                    "id": call.id,
                    "type": "function",
                    "function": {
                        "name": call.function.name,
                        "arguments": call.function.arguments
                    }
                })

            # 保存模型的工具调用消息
            messages.append({
                "role": "assistant",
                "content": reply.content,
                "tool_calls": assistant_calls
            })

            trace_event(
                request_id,
                session_id,
                step,
                "success",
                round=tool_round,
                tool_calls=assistant_calls
            )

            # 7. 执行工具并收集结果
            step = "tool_result"

            for call in calls:

                result = execute_tool(
                    call,
                    request_id,
                    session_id
                )

                # 把工具结果返回给模型
                messages.append({
                    "role": "tool",
                    "tool_call_id": call.id,
                    "content": json.dumps(
                        result,
                        ensure_ascii=False
                    )
                })

                # 保存结构化动作记录
                action_record = {
                    "action": result["action"],
                    "parameters": result["parameters"],
                    "status": result["status"],
                    "tool_call_id": call.id
                }

                if "result" in result:
                    action_record["result"] = result["result"]

                if "error" in result:
                    action_record["error"] = result["error"]

                actions.append(action_record)

                trace_event(
                    request_id,
                    session_id,
                    step,
                    result["status"],
                    action=call.function.name,
                    tool_call_id=call.id,
                    result=result
                )

    except (Exception, KeyboardInterrupt) as exc:

        trace_event(
            request_id,
            session_id,
            step,
            "error",
            error_type=type(exc).__name__,
            error=str(exc)
        )

        trace_event(
            request_id,
            session_id,
            "rollback",
            "success",
            discarded_message_count=len(messages) - len(history)
        )

        raise


def plan_command(client, session_id, user_input, request_id):
    
    history = sessions.get(session_id, [{"role": "system", "content": instructions}])
    messages = [*history, {"role": "user", "content": user_input}]
    reply = ask_model(client, messages)
    calls = reply.tool_calls or []

    # 普通聊天或需要向玩家追问，第一次调用就结束。
    if not calls:
        message = reply.content or "请再说明一下你的指令。"
        sessions[session_id] = [
            *messages, {"role": "assistant", "content": message}
        ]
        return {"status": "success", "message": message, "actions": []}

    actions = []
    tool_calls = []

    for call in calls:
        name = call.function.name
        try:
            parameters = json.loads(
                call.function.arguments, parse_constant=reject_json_constant
            )
            validate_tool_arguments(name, parameters)
        except (TypeError, ValueError) as exc:
            return {"status": "error", "message": str(exc), "actions": []}

        actions.append({
            "tool_call_id": call.id,
            "action": name,
            "parameters": parameters,
        })
        tool_calls.append({
            "id": call.id,
            "type": "function",
            "function": {"name": name, "arguments": call.function.arguments},
        })

    # 保留模型发出的原始工具调用。第二次请求需要与它逐一对应。
    messages.append({
        "role": "assistant",
        "content": reply.content or "",
        "tool_calls": tool_calls,
    })
    pending_turns[request_id] = {
        "session_id": session_id,
        "messages": messages,
        "actions": actions,
    }

    return {
        "status": "success",
        "message": "正在执行动作……",
        "actions": actions,
    }


def finish_command(client, session_id, request_id, results):
    turn = pending_turns.get(request_id)
    if turn is None or turn["session_id"] != session_id:
        raise ValueError("找不到对应的待完成请求。")

    #第一行看安排了哪些动作，第二行看每个动作做得怎么样。
    expected_ids = [action["tool_call_id"] for action in turn["actions"]]
    result_by_id = {result["tool_call_id"]: result for result in results}

    if len(results) != len(expected_ids) or set(result_by_id) != set(expected_ids):
        raise ValueError("回传结果必须与原动作逐一对应。")

    messages = list(turn["messages"])
    for call_id in expected_ids:
        messages.append({
            "role": "tool",
            "tool_call_id": call_id,
            "content": json.dumps(result_by_id[call_id], ensure_ascii=False),
        })

    reply = ask_model(client, messages, tool_choice="none")
    if not reply.content:
        raise RuntimeError("模型未生成最终回复。")

    sessions[session_id] = [
        *messages, {"role": "assistant", "content": reply.content}
    ]
    del pending_turns[request_id]
    return reply.content

def main():
    api_key = os.getenv("DEEPSEEK_API_KEY", "").strip()
    if not api_key:
        print("请先设置 DEEPSEEK_API_KEY 环境变量。", file=sys.stderr)
        return 1

    with OpenAI(api_key=api_key, base_url=BASE_URL, timeout=60.0) as client:
        try:
            while True:
                session_id = input("\n请输入 Session ID（输入 exit 退出）：").strip()
                if session_id.lower() == "exit":
                    break
                if not session_id:
                    print("Session ID 不能为空。")
                    continue

                user_input = input("请输入游戏指令：").strip()
                if not user_input:
                    continue

                try:
                    reply = run_turn(client, session_id, user_input)
                except Exception as exc:
                    print(f"本轮处理失败（{type(exc).__name__}），请查看 {TRACE_PATH.name}。")
                    continue
                print(f"AI：{reply['message']}")
        except (EOFError, KeyboardInterrupt):
            print()

    print("程序已经退出")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())