"""Execute com python painel/servir.py na cópia do repositório."""
import json
import os
import re
import subprocess
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import parse_qs, urlsplit

APP = Path(__file__).resolve().parent
ROOT = APP.parent

def git(*args):
    return subprocess.check_output(["git", "-C", str(ROOT), *args], text=True, encoding="utf-8").strip()

def catalog():
    return sorted(str(p.relative_to(ROOT).as_posix()) for p in ROOT.rglob("*.md")
                  if not any(x.startswith(".") or x == "node_modules" for x in p.relative_to(ROOT).parts)
                  and p.is_file() and p.resolve().is_relative_to(ROOT))

class Handler(BaseHTTPRequestHandler):
    def do_GET(self):
        url = urlsplit(self.path)
        route = url.path.strip("/")
        try:
            if route == "catalog":
                remote = os.environ.get("GITHUB_REPOSITORY") or git("remote", "get-url", "origin")
                match = re.search(r"(?:^|github\.com[:/])([\w.-]+/[\w.-]+?)(?:\.git)?$", remote)
                if not match:
                    raise ValueError("Configure o remoto origin do GitHub.")
                data = json.dumps(dict(repo=match[1], branch=git("branch", "--show-current"), files=catalog())).encode()
                mime = "application/json"
            elif route == "file":
                path = parse_qs(url.query).get("path", [""])[0]
                if path not in catalog():
                    return self.send_error(404)
                data, mime = (ROOT / path).read_bytes(), "text/plain"
            elif route in ("", "index.html", "app.js", "style.css"):
                name = route or "index.html"
                data = (APP / name).read_bytes()
                mime = {"index.html":"text/html","app.js":"text/javascript","style.css":"text/css"}[name]
            else:
                return self.send_error(404)
            self.send_response(200)
            self.send_header("Content-Type", mime + "; charset=utf-8")
            self.send_header("Cache-Control", "no-store")
            self.end_headers()
            self.wfile.write(data)
        except (OSError, ValueError, subprocess.CalledProcessError):
            self.send_error(500)

if __name__ == "__main__":
    print("Abra a porta privada 8000 no Codespace ou http://localhost:8000", flush=True)
    ThreadingHTTPServer(("127.0.0.1", 8000), Handler).serve_forever()
