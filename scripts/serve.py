#!/usr/bin/env python3
"""Local portfolio preview with the byte-range requests needed by video players."""

import argparse
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import re


class PreviewHandler(SimpleHTTPRequestHandler):
    protocol_version = "HTTP/1.1"

    def send_head(self):
        self.remaining_bytes = None
        path = Path(self.translate_path(self.path))
        if path.is_dir():
            return super().send_head()
        try:
            stream = path.open("rb")
        except OSError:
            self.send_error(404, "File not found")
            return None

        stat = path.stat()
        size = stat.st_size
        start, end = 0, size - 1
        requested = self.headers.get("Range", "")
        match = re.fullmatch(r"bytes=(\d*)-(\d*)", requested)
        partial = bool(match and any(match.groups()) and not self.headers.get("If-Range"))
        if partial:
            first, last = match.groups()
            if first:
                start = int(first)
                end = min(int(last), end) if last else end
            else:
                start = max(0, size - int(last))
            if start > end or start >= size:
                stream.close()
                self.send_response(416)
                self.send_header("Content-Range", f"bytes */{size}")
                self.send_header("Content-Length", "0")
                self.end_headers()
                return None

        self.send_response(206 if partial else 200)
        self.send_header("Content-Type", self.guess_type(str(path)))
        self.send_header("Accept-Ranges", "bytes")
        self.send_header("Content-Length", str(max(0, end - start + 1)))
        self.send_header("Last-Modified", self.date_time_string(stat.st_mtime))
        self.send_header("Cache-Control", "no-cache")
        if partial:
            self.send_header("Content-Range", f"bytes {start}-{end}/{size}")
        self.end_headers()
        stream.seek(start)
        self.remaining_bytes = max(0, end - start + 1)
        return stream

    def copyfile(self, source, outputfile):
        if self.remaining_bytes is None:
            return super().copyfile(source, outputfile)
        try:
            while self.remaining_bytes:
                chunk = source.read(min(64 * 1024, self.remaining_bytes))
                if not chunk:
                    break
                outputfile.write(chunk)
                self.remaining_bytes -= len(chunk)
        except (BrokenPipeError, ConnectionResetError):
            # Browsers cancel buffered ranges when pausing or switching projects.
            pass


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--port", type=int, default=8000)
    args = parser.parse_args()
    root = Path(__file__).resolve().parents[1]
    handler = lambda *a, **kw: PreviewHandler(*a, directory=str(root), **kw)
    server = ThreadingHTTPServer(("127.0.0.1", args.port), handler)
    print(f"Portfolio preview: http://127.0.0.1:{args.port}/", flush=True)
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        pass
    finally:
        server.server_close()


if __name__ == "__main__":
    main()
