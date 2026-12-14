# Local dev server: like `python3 -m http.server`, but tells the browser not to cache files,
# so after you edit code a normal refresh always shows the new version.
# Run: python3 serve.py   (then open http://localhost:8000)
import http.server
import sys

PORT = int(sys.argv[1]) if len(sys.argv) > 1 else 8000


class NoCacheHandler(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header('Cache-Control', 'no-store')
        super().end_headers()


if __name__ == '__main__':
    print(f'Pinecone Cottage on http://localhost:{PORT}  (Ctrl+C to stop)')
    http.server.ThreadingHTTPServer(('', PORT), NoCacheHandler).serve_forever()
