import http.server
import socketserver
import os

PORT = 8000

Handler = http.server.SimpleHTTPRequestHandler

# Change to the directory where index.html is located
web_dir = os.path.join(os.getcwd())
os.chdir(web_dir)

with socketserver.TCPServer(("", PORT), Handler) as httpd:
    print(f"Serving at port {PORT}")
    print(f"You can access the website at http://localhost:{PORT}")
    httpd.serve_forever()
