"""Bundle the prototype for the Artifact: inlines css/*.css and js/*.js into one page
(dist-artifact/index.html) and writes dist-artifact/files.json listing every image/asset
file to upload alongside it. Local files are unchanged. Run: python3 build-artifact.py"""
import os, re, json
ROOT = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(ROOT, 'dist-artifact'); os.makedirs(OUT, exist_ok=True)
html = open(os.path.join(ROOT, 'index.html')).read()
def css(m):
    t = open(os.path.join(ROOT, m.group(1))).read()
    t = re.sub(r"url\((['\"]?)\.\./", r"url(\1", t)          # css/ -> page root
    return '<style>\n' + t + '\n</style>'
def js(m):
    t = open(os.path.join(ROOT, m.group(1))).read()
    return '<script>\n' + t.replace('</script', '<\\/script') + '\n</script>'
html = re.sub(r'<link rel="stylesheet" href="(css/[^"]+)">', css, html)
html = re.sub(r'<script src="(js/[^"]+)"></script>', js, html)
assert 'href="css/' not in html and 'src="js/' not in html
open(os.path.join(OUT, 'index.html'), 'w').write(html)
files = {}
for d in ['cw-assets', 'exh-assets', 'md-assets', 'sidebar-assets', 'td-assets', 'ui-assets']:
    for dp, _, fs in os.walk(os.path.join(ROOT, d)):
        for f in fs:
            if f.startswith('.'): continue
            rel = os.path.relpath(os.path.join(dp, f), ROOT)
            files[rel] = rel
json.dump(files, open(os.path.join(OUT, 'files.json'), 'w'), indent=0)
print('page bytes', len(html), 'asset files', len(files))
