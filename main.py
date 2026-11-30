import os
import sys
from urllib.request import getproxies, proxy_bypass

from openai import AuthenticationError, DefaultHttpxClient, OpenAI


def windows_user_api_key():
    if sys.platform != "win32":
        return None

    import winreg

    try:
        with winreg.OpenKey(winreg.HKEY_CURRENT_USER, "Environment") as key:
            value, _ = winreg.QueryValueEx(key, "DEEPSEEK_API_KEY")
    except FileNotFoundError:
        return None

    return value.strip() or None


proxy = getproxies().get("https")
api_key = windows_user_api_key() or os.getenv("DEEPSEEK_API_KEY")
if not api_key:
    sys.exit("请配置 DEEPSEEK_API_KEY。")
client_options = {"api_key": api_key, "base_url": "https://api.deepseek.com"}
if proxy and not proxy_bypass("api.deepseek.com"):
    client_options["http_client"] = DefaultHttpxClient(proxy=proxy)

with OpenAI(**client_options) as client:
    user_input = input("请输入你想让游戏角色做什么：")
    try:
        response = client.chat.completions.create(
            model="deepseek-flash",
            messages=[{"role": "user", "content": user_input}],
            extra_body={"thinking": {"type": "disabled"}},
        )
    except AuthenticationError:
        sys.exit("DeepSeek 拒绝了当前 API 密钥（401）。请检查 Windows 用户变量 DEEPSEEK_API_KEY。")

print("AI返回的结果：")
print(response.choices[0].message.content)
