"""将「云衡」离线演示页部署到华为云 ECS。

流程：
  1. 运行 export.py 生成 dist/云衡-离线演示.html（单文件）
  2. 用 scp 上传到 <remote-dir>/index.html
  3. 用 ssh 确认静态服务在运行；未运行则用 nohup python3 -m http.server 拉起
  4. 用 curl 拉取公网首页，校验字节数与本地一致

只依赖 Python 标准库和系统自带的 ssh / scp / curl 命令。
脚本内不保存任何密码：请使用 SSH 密钥，或直接运行让 ssh/scp 在终端提示输入密码。

用法（Windows PowerShell）：
  py -3 deploy.py --dry-run     # 仅打印将执行的命令，不真正执行
  py -3 deploy.py               # 正式部署
"""
import argparse
import shlex
import shutil
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent
EXPORT_SCRIPT = ROOT / "export.py"
LOCAL_HTML = ROOT / "dist" / "云衡-离线演示.html"

DEFAULT_HOST = "1.94.216.207"
DEFAULT_USER = "root"
DEFAULT_PORT = 22
DEFAULT_REMOTE_DIR = "/root/pub"
DEFAULT_HTTP_PORT = 80


def build_remote_script(remote_dir: str, http_port: int) -> str:
    """生成远端 bash 脚本：探测端口 -> 未监听则拉起 http.server -> 复检。"""
    listen = f"(exec 3<>/dev/tcp/127.0.0.1/{http_port}) 2>/dev/null"
    return "\n".join([
        "set -e",
        f"if {listen}; then",
        '  echo "SERVICE_UP"',
        "else",
        '  echo "SERVICE_DOWN"',
        f"  nohup python3 -m http.server {http_port} --bind 0.0.0.0 "
        f"--directory {remote_dir} >{remote_dir}/http.log 2>&1 </dev/null &",
        "  sleep 1.5",
        f"  if {listen}; then",
        '    echo "SERVICE_STARTED"',
        "  else",
        '    echo "SERVICE_FAILED"',
        f"    cat {remote_dir}/http.log 2>/dev/null || true",
        "    exit 1",
        "  fi",
        "fi",
    ])


def show(argv) -> None:
    print("$ " + shlex.join(argv))


def main() -> None:
    try:  # 让 Windows 控制台正确显示中文
        sys.stdout.reconfigure(encoding="utf-8")
    except Exception:
        pass

    parser = argparse.ArgumentParser(description="部署云衡离线演示页到华为云 ECS")
    parser.add_argument("--host", default=DEFAULT_HOST, help="服务器公网 IP")
    parser.add_argument("--user", default=DEFAULT_USER, help="SSH 用户")
    parser.add_argument("--port", type=int, default=DEFAULT_PORT, help="SSH 端口")
    parser.add_argument("--remote-dir", default=DEFAULT_REMOTE_DIR, help="远端服务目录")
    parser.add_argument("--http-port", type=int, default=DEFAULT_HTTP_PORT, help="静态服务端口")
    parser.add_argument("--url", default=None, help="用于校验的公网首页地址，默认 http://<host>/")
    parser.add_argument("--dry-run", action="store_true", help="只打印将执行的命令，不真正执行")
    args = parser.parse_args()

    url = args.url or f"http://{args.host}/"
    remote_html = f"{args.remote_dir}/index.html"
    remote_script = build_remote_script(args.remote_dir, args.http_port)
    dry = args.dry_run

    # 1. 生成离线单文件 -----------------------------------------------------
    print("[1/4] 生成离线单文件：dist/云衡-离线演示.html")
    export_cmd = [sys.executable, str(EXPORT_SCRIPT)]
    show(export_cmd)
    if not dry:
        subprocess.run(export_cmd, check=True)
        if not LOCAL_HTML.exists():
            sys.exit(f"导出失败：未找到 {LOCAL_HTML}")

    # 2. 上传 ---------------------------------------------------------------
    print("\n[2/4] scp 上传到服务器")
    upload_src = LOCAL_HTML
    ascii_copy = None
    if not LOCAL_HTML.name.isascii():
        # Windows 下 scp 对中文源文件名可能有编码问题，复制成 ASCII 名再传
        ascii_copy = LOCAL_HTML.with_name("_cloudheng_upload.html")
        upload_src = ascii_copy
        print(f"# 复制 {LOCAL_HTML.name} -> {ascii_copy.name}（规避中文文件名在 scp 下的编码问题）")
    scp_cmd = ["scp", "-P", str(args.port), str(upload_src),
               f"{args.user}@{args.host}:{remote_html}"]
    show(scp_cmd)
    if not dry:
        try:
            if ascii_copy is not None:
                shutil.copyfile(LOCAL_HTML, ascii_copy)
            subprocess.run(scp_cmd, check=True)
        finally:
            if ascii_copy is not None and ascii_copy.exists():
                ascii_copy.unlink()

    # 3. 确认静态服务 -------------------------------------------------------
    print("\n[3/4] ssh 确认静态服务（未运行则 nohup 拉起）")
    print(f"$ ssh -p {args.port} {args.user}@{args.host}   # 远端执行：")
    for line in remote_script.splitlines():
        print("    " + line)
    ssh_cmd = ["ssh", "-p", str(args.port), f"{args.user}@{args.host}",
               "bash -c " + shlex.quote(remote_script)]
    if not dry:
        if subprocess.run(ssh_cmd).returncode != 0:
            sys.exit("远端静态服务启动失败，请检查服务器日志")

    # 4. curl 校验字节数 ----------------------------------------------------
    print("\n[4/4] curl 校验公网首页字节数")
    curl_cmd = ["curl", "-fsS", url]
    show(curl_cmd)
    if dry:
        print("\n[dry-run] 以上为将执行的命令，未真正执行。")
        return

    local_size = LOCAL_HTML.stat().st_size
    result = subprocess.run(curl_cmd, capture_output=True)
    if result.returncode != 0:
        sys.exit(f"curl 请求失败，返回码 {result.returncode}")
    remote_size = len(result.stdout)
    print(f"本地字节数：{local_size}")
    print(f"线上字节数：{remote_size}")
    if local_size == remote_size:
        print(f"校验通过：{url} 与本地文件字节数一致（{local_size} 字节）。")
    else:
        sys.exit(f"校验失败：字节数不一致（本地 {local_size}，线上 {remote_size}）")


if __name__ == "__main__":
    main()
