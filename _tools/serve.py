#!/usr/bin/env python3
"""Offline mirror server for the saved voidy front-end.

Serves the exact original URL paths from disk. Anything not local gets a
deny response -- that is the point: if the page needs it, the mirror is wrong
and we want to see it fail loudly in the console.

  python _tools/serve.py [port]
"""
import http.server
import json
import os
import socketserver
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
MIRROR = ROOT / "mirror"
PORT = int(sys.argv[1]) if len(sys.argv) > 1 else 5174

MIME = {
    ".js": "text/javascript; charset=utf-8",
    ".mjs": "text/javascript; charset=utf-8",
    ".css": "text/css; charset=utf-8",
    ".html": "text/html; charset=utf-8",
    ".json": "application/json; charset=utf-8",
    ".woff2": "font/woff2",
    ".woff": "font/woff",
    ".webp": "image/webp",
    ".jpg": "image/jpeg",
    ".jpeg": "image/jpeg",
    ".png": "image/png",
    ".svg": "image/svg+xml",
    ".ico": "image/x-icon",
    ".mp4": "video/mp4",
    ".bin": "application/octet-stream",
    ".txt": "text/plain; charset=utf-8",
}


class Handler(http.server.BaseHTTPRequestHandler):
    protocol_version = "HTTP/1.1"

    def log_message(self, fmt, *args):
        with (ROOT / "_tools" / "server.log").open("a", encoding="utf-8") as f:
            f.write("%s %s\n" % (self.address_string(), fmt % args))

    def _send(self, code, body=b"", ctype="text/plain; charset=utf-8", extra=None):
        self.send_response(code)
        self.send_header("Content-Type", ctype)
        self.send_header("Content-Length", str(len(body)))
        if extra:
            for k, v in extra.items():
                self.send_header(k, v)
        self.end_headers()
        if self.command != "HEAD":
            self.wfile.write(body)

    def _resolve(self, path):
        """Map a URL path onto a mirror file, guarding traversal."""
        clean = path.split("?")[0].split("#")[0]
        if clean in ("/", "/team/voidy", "/team/voidy/"):
            return MIRROR / "index.html"
        target = (MIRROR / clean.lstrip("/")).resolve()
        if not str(target).startswith(str(MIRROR.resolve())):
            return None
        if target.is_dir():
            target = target / "index.html"
        return target

    def do_GET(self):
        # the site's own telemetry ping; the app only needs "no error"
        if self.path.startswith("/api/t"):
            return self._send(204)
        if self.path.startswith("/cdn-cgi/"):
            return self._send(204)

        target = self._resolve(self.path)
        if target is None:
            return self._send(403)
        if not target.is_file():
            return self._send(404, f"not in mirror: {self.path}".encode())
        body = target.read_bytes()
        ctype = MIME.get(target.suffix.lower(), "application/octet-stream")
        extra = {
            "Cache-Control": "no-store",
            "Access-Control-Allow-Origin": "*",
        }
        if target.suffix.lower() == ".html":
            extra["Content-Security-Policy"] = (
                "default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval' "
                "blob:; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; "
                "font-src 'self'; connect-src 'self' data: blob:; "
                "media-src 'self' blob:; worker-src 'self' blob:"
            )
        self._send(200, body, ctype, extra)

    do_HEAD = do_GET

    def do_POST(self):
        # telemetry beacon: swallow it, answer like the original (204)
        length = int(self.headers.get("Content-Length") or 0)
        if length:
            self.rfile.read(length)
        if self.path.startswith(("/api/t", "/cdn-cgi/")):
            return self._send(204)
        return self._send(404)


class Server(socketserver.ThreadingTCPServer):
    allow_reuse_address = True
    daemon_threads = True


if __name__ == "__main__":
    if not MIRROR.exists():
        sys.exit(f"no mirror at {MIRROR}")
    with Server(("127.0.0.1", PORT), Handler) as httpd:
        print(f"mirror on http://127.0.0.1:{PORT}/team/voidy", flush=True)
        httpd.serve_forever()
