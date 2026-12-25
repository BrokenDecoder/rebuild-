#!/usr/bin/env python3
"""Serve the reconstructed runner: plain ESM modules, no bundler."""
import http.server, socketserver, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent / "runner"
PORT = int(sys.argv[1]) if len(sys.argv) > 1 else 5175

MIME = {".js": "text/javascript; charset=utf-8", ".mjs": "text/javascript; charset=utf-8",
        ".css": "text/css; charset=utf-8", ".html": "text/html; charset=utf-8",
        ".json": "application/json; charset=utf-8", ".woff2": "font/woff2",
        ".webp": "image/webp", ".jpg": "image/jpeg", ".png": "image/png",
        ".ico": "image/x-icon", ".mp4": "video/mp4", ".webm": "video/webm", ".bin": "application/octet-stream"}

class H(http.server.BaseHTTPRequestHandler):
    protocol_version = "HTTP/1.1"
    def log_message(self, *a): pass
    def do_GET(self):
        path = self.path.split("?")[0]
        if path == "/": path = "/index.html"
        target = (ROOT / path.lstrip("/")).resolve()
        if not str(target).startswith(str(ROOT.resolve())):
            self.send_response(403); self.send_header("Content-Length","0"); self.end_headers(); return
        if target.is_dir(): target = target / "index.html"
        # the shipped code fetches absolute paths like /voidy/sky/stars.bin;
        # serve those from the bundled assets folder
        if not target.is_file() and path.startswith(("/voidy/", "/landing/")):
            target = (ROOT / "assets" / path.lstrip("/")).resolve()
        if not target.is_file():
            body = f"not found: {path}".encode()
            self.send_response(404); self.send_header("Content-Type","text/plain")
            self.send_header("Content-Length", str(len(body))); self.end_headers()
            self.wfile.write(body); return
        data = target.read_bytes()
        self.send_response(200)
        self.send_header("Content-Type", MIME.get(target.suffix.lower(), "application/octet-stream"))
        self.send_header("Content-Length", str(len(data)))
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        self.wfile.write(data)

class S(socketserver.ThreadingTCPServer):
    allow_reuse_address = True
    daemon_threads = True

with S(("127.0.0.1", PORT), H) as s:
    print(f"runner on http://127.0.0.1:{PORT}/", flush=True)
    s.serve_forever()
