#!/usr/bin/env python3
"""
Local static server + append-only Question & Answer logger.
Saves every response to both responses.txt and responses.json on your machine
and serves the password-protected (9080) responses.html dashboard.
"""

import json
import os
import threading
import urllib.parse
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

ROOT_DIR = Path(__file__).resolve().parent
TXT_LOG_PATH = ROOT_DIR / "responses.txt"
JSON_LOG_PATH = ROOT_DIR / "responses.json"
ADMIN_PIN = "9080"
WRITE_LOCK = threading.Lock()


def load_records():
    if not JSON_LOG_PATH.exists():
        return []
    try:
        data = json.loads(JSON_LOG_PATH.read_text(encoding="utf-8"))
        return data if isinstance(data, list) else []
    except (json.JSONDecodeError, OSError):
        return []


def append_records(items):
    if not isinstance(items, list):
        items = [items]

    added = []
    with WRITE_LOCK:
        existing = load_records()
        seen_ids = {rec.get("id") for rec in existing if rec.get("id")}

        for item in items:
            if not isinstance(item, dict):
                continue
            rec_id = item.get("id")
            if rec_id and rec_id in seen_ids:
                continue
            record = {
                "id": rec_id or "",
                "timestamp": item.get("timestamp", ""),
                "sessionId": item.get("sessionId", ""),
                "stage": item.get("stage", ""),
                "question": item.get("question", ""),
                "answer": item.get("answer", ""),
            }
            existing.append(record)
            added.append(record)
            if rec_id:
                seen_ids.add(rec_id)

        if added:
            JSON_LOG_PATH.write_text(
                json.dumps(existing, indent=2, ensure_ascii=False), encoding="utf-8"
            )
            with TXT_LOG_PATH.open("a", encoding="utf-8") as fh:
                for rec in added:
                    fh.write(
                        f"============================================================\n"
                        f"Time    : {rec['timestamp']}\n"
                        f"Session : {rec['sessionId']}\n"
                        f"Stage   : {rec['stage']}\n"
                        f"Question: {rec['question']}\n"
                        f"Answer  : {rec['answer']}\n"
                    )
    return len(added)


class AppHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(ROOT_DIR), **kwargs)

    def _send_json(self, status, payload):
        body = json.dumps(payload, ensure_ascii=False).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Access-Control-Allow-Headers", "Content-Type")
        self.send_header("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
        self.end_headers()
        self.wfile.write(body)

    def do_OPTIONS(self):
        self._send_json(200, {"ok": True})

    def do_GET(self):
        parsed = urllib.parse.urlparse(self.path)
        if parsed.path == "/api/responses":
            params = urllib.parse.parse_qs(parsed.query)
            pin = (params.get("pin") or [""])[0]
            if pin != ADMIN_PIN:
                self._send_json(401, {"ok": False, "error": "Unauthorized"})
                return
            self._send_json(200, {"ok": True, "records": load_records()})
            return
        super().do_GET()

    def do_POST(self):
        parsed = urllib.parse.urlparse(self.path)
        if parsed.path != "/api/responses":
            self._send_json(404, {"ok": False, "error": "Not found"})
            return

        length = int(self.headers.get("Content-Length", "0"))
        raw = self.rfile.read(length) if length > 0 else b"{}"
        try:
            payload = json.loads(raw.decode("utf-8"))
        except json.JSONDecodeError:
            self._send_json(400, {"ok": False, "error": "Invalid JSON"})
            return

        count = append_records(payload)
        self._send_json(200, {"ok": True, "saved": count})


if __name__ == "__main__":
    port = int(os.environ.get("PORT", "8080"))
    server = ThreadingHTTPServer(("0.0.0.0", port), AppHandler)
    print(f"Serving static site + response logger at http://localhost:{port}")
    print(f"Responses page: http://localhost:{port}/responses.html (PIN: {ADMIN_PIN})")
    print(f"Local text log: {TXT_LOG_PATH}")
    server.serve_forever()
