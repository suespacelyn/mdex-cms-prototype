"""Local server for the MDEX CMS prototype.

index.html is written as an Artifact body (no doctype/charset), so this server
adds them when serving it; every other file is served as-is.

Auto reload (local only): the server also injects a small script that checks
/__mtime every second and reloads the page when index.html or any file in
css/ or js/ is saved, putting
you back on the same page and scroll position. index.html itself is never
changed, so the published artifact does not get this script.
Run: python3 serve.py [port]   (default 4196)
"""
import http.server, os, sys

RELOAD = b'''<script>(()=>{const K='mdex-live-reload';let last=null;
  try{const st=JSON.parse(sessionStorage.getItem(K)||'null');sessionStorage.removeItem(K);
    if(st&&typeof S!=='undefined'){if(st.exh&&typeof setExh==='function')setExh(st.exh);Object.assign(S,st.s);render();requestAnimationFrame(()=>scrollTo(0,st.y||0))}}catch(e){}
  setInterval(async()=>{try{const t=await (await fetch('/__mtime',{cache:'no-store'})).text();if(last&&t!==last){
    try{sessionStorage.setItem(K,JSON.stringify({exh:typeof EXH!=='undefined'&&EXHS.find(x=>x.name===EXH.name)?.key,y:scrollY,s:{page:S.page,sec:S.sec,exhFolder:S.exhFolder,catK:S.catK,catOpen:S.catOpen,stTab:S.stTab,nf:S.nf}}))}catch(e){}
    location.reload()}last=t}catch(e){}},1000)})();</script>'''

ROOT = os.path.dirname(os.path.abspath(__file__))
PORT = int(sys.argv[1]) if len(sys.argv) > 1 else 4196


class Handler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *a, **kw):
        super().__init__(*a, directory=ROOT, **kw)

    def do_GET(self):
        path = self.path.split('?')[0]
        if path == '/__mtime':
            files = [os.path.join(ROOT, 'index.html')] + [os.path.join(ROOT, d, f) for d in ('css', 'js') if os.path.isdir(os.path.join(ROOT, d)) for f in os.listdir(os.path.join(ROOT, d))]
            body = str(max(os.path.getmtime(f) for f in files)).encode()
            self.send_response(200)
            self.send_header('Content-Type', 'text/plain')
            self.send_header('Cache-Control', 'no-store')
            self.send_header('Content-Length', str(len(body)))
            self.end_headers()
            self.wfile.write(body)
            return
        if path in ('/', '/index.html'):
            with open(os.path.join(ROOT, 'index.html'), 'rb') as f:
                body = b'<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">' + f.read() + RELOAD
            self.send_response(200)
            self.send_header('Content-Type', 'text/html; charset=utf-8')
            self.send_header('Cache-Control', 'no-store')
            self.send_header('Content-Length', str(len(body)))
            self.end_headers()
            self.wfile.write(body)
            return
        super().do_GET()

    def end_headers(self):
        if self.path.split('?')[0].endswith(('.css', '.js')):
            self.send_header('Cache-Control', 'no-store')
        super().end_headers()


if __name__ == '__main__':
    print(f'MDEX CMS prototype on http://localhost:{PORT}')
    http.server.ThreadingHTTPServer(('127.0.0.1', PORT), Handler).serve_forever()
