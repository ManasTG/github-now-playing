from http.server import BaseHTTPRequestHandler
import json

from listenBrainz.lsbz import now_playing


class handler(BaseHTTPRequestHandler):

    def do_GET(self):
        try:
            track = now_playing()

            self.send_response(200)
            self.send_header("Content-Type", "application/json")
            self.send_header("Cache-Control", "no-store")
            self.end_headers()

            self.wfile.write(
                json.dumps(track).encode("utf-8")
            )

        except Exception as error:
            self.send_response(500)
            self.send_header("Content-Type", "application/json")
            self.end_headers()

            self.wfile.write(
                json.dumps({"error": str(error)}).encode("utf-8")
            )
