#!/usr/bin/env python3
import http.server
import socketserver
import os
import sys

PORT = int(sys.argv[1]) if len(sys.argv) > 1 else 8085
DIRECTORY = os.path.dirname(os.path.abspath(__file__))

class CloudflarePagesHandler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=DIRECTORY, **kwargs)

    def translate_path(self, path):
        clean_path = path.split('?')[0].rstrip('/')
        if clean_path == '/legal':
            return super().translate_path('/legal.html')
        return super().translate_path(path)

    def end_headers(self):
        self.send_header('Cache-Control', 'no-cache')
        super().end_headers()

    def do_GET(self):
        clean_path = self.path.split('?')[0].rstrip('/')
        
        # 1. Redirección del QR físico o rutas de menú a la Carta HTML oficial (/carta/)
        if clean_path in ('/assets/carta-es.pdf', '/menu', '/nueva%20carta', '/carta.html'):
            self.send_response(302)
            self.send_header('Location', '/carta/')
            self.end_headers()
            return
            
        return super().do_GET()

    def do_HEAD(self):
        clean_path = self.path.split('?')[0].rstrip('/')
        if clean_path in ('/assets/carta-es.pdf', '/menu', '/nueva%20carta', '/carta.html'):
            self.send_response(302)
            self.send_header('Location', '/carta/')
            self.end_headers()
            return
        return super().do_HEAD()

class ReusableThreadingHTTPServer(http.server.ThreadingHTTPServer):
    allow_reuse_address = True
    daemon_threads = True

if __name__ == '__main__':
    with ReusableThreadingHTTPServer(("", PORT), CloudflarePagesHandler) as httpd:
        print(f"🌐 Servidor local Bar Luna Llena en http://localhost:{PORT}")
        print("⚡ Simulación Cloudflare Pages (_redirects activados · multihilo)")
        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            print("\nServidor detenido.")
