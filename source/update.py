from pathlib import Path
import tempfile, shutil, subprocess, os, sys, datetime
here = Path(__file__).resolve().parent
root = here.parent
project = root/'Xintai_East_v28.blend'
assert project.is_file()
with tempfile.TemporaryDirectory(dir=root) as work:
    dest = Path(work)
    model = dest / 'Xintai_East_v28.glb'
    subprocess.run([sys.argv[1], '-b', '--factory-startup', '--disable-autoexec', str(project), '--python-exit-code', '1', '-P', str(here/'export.py'), '--', str(model)],check=True)
    subprocess.run([sys.executable, '-X','utf8',str(here/'pack.py')],env=dict(os.environ,XINTAI_STAGE=work),check=True)
    backup=root/'backups'/datetime.datetime.now().strftime('%Y%m%d-%H%M%S-%f')
    backup.mkdir(parents=True)
    for name in [model.name, 'XTno.1East-CampusWalk.html']:
        if (root/name).exists(): shutil.copy2(root/name,backup/name)
    for name in [model.name, 'XTno.1East-CampusWalk.html']:
        os.replace(dest/name,root/name)
print('Updated HTML and GLB. Previous outputs saved in backups.')
