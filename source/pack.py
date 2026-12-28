"""Repackage the local GLB and Three.js as one offline HTML."""
from pathlib import Path
import base64, gzip, subprocess, json, struct, tempfile

here = Path(__file__).resolve().parent
import os
root = Path(os.environ.get('XINTAI_STAGE', here.parent))
glb = (root/'Xintai_East_v25.glb').read_bytes()
assert struct.unpack_from('<4sII',glb) == (b'glTF',2,len(glb))
meta = json.loads(glb[20:20+struct.unpack_from('<I',glb,12)[0]])
assert not any('uri' in a for k in ('images','buffers') for a in meta.get(k,[]))
print(len(meta['nodes']),'nodes,',len(meta['meshes']),'meshes')
with tempfile.TemporaryDirectory(dir=here) as tmp:
    js = Path(tmp)/'game.min.js'
    subprocess.run([str(here.parent/'node_modules/esbuild/bin/esbuild' if os.name!='nt' else here.parent/'node_modules/@esbuild/win32-x64/esbuild.exe'),'game.js','--bundle','--minify','--outfile='+str(js)],cwd=here,check=True)
    code = js.read_text(encoding='utf-8')
assert code.count('MODEL_GZIP') == 1
code = code.replace('MODEL_GZIP',base64.b64encode(gzip.compress(glb,compresslevel=5,mtime=0)).decode()).replace('</script>',r'<\/script>')
license = (here.parent/'node_modules/three/LICENSE').read_text(encoding='utf-8')
html = (here/'template').read_text(encoding='utf-8').replace('/*LICENSE*/','/*'+license+'*/').replace('JS_CODE',code)
major=json.loads((here.parent/'package.json').read_text(encoding='utf8'))['version'].split('.')[0]
html=html.replace('__MAJOR__',major)
assets=[]
for path in sorted((here/'textures').iterdir()):
    if path.suffix not in ('.webp','.bin'):continue
    assets.append('<script type="application/octet-stream" id="asset-'+path.stem+'">'+base64.b64encode(path.read_bytes()).decode()+'</script>')
html=html.replace('<script>/*',''.join(assets)+'<script>/*',1)
assert 'asset-terrain' in html and 'asset-road-diff' in html
(root/'XTno.1East-CampusWalk.html').write_text(html,encoding='utf-8',newline='\n')
print('Offline page ready')

