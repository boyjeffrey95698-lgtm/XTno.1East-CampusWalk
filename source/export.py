"""Export a saved local project without writing to the blend file."""
import bpy as b
import sys
from pathlib import Path
scene = b.context.scene
dst = Path(sys.argv[sys.argv.index('--')+1]).resolve()
if b.context.object and b.context.object.mode != 'OBJECT':
    b.ops.object.mode_set(mode='OBJECT')
b.ops.object.select_all(action='DESELECT')
for obj in scene.objects:
    if obj.type == 'MESH' and not obj.name.startswith('00_') and not any(c.name.startswith('90  ') for c in obj.users_collection):
        if obj.name in b.context.view_layer.objects and not obj.hide_render:
            obj.select_set(True)
assert len(b.context.selected_objects)>0
result = b.ops.export_scene.gltf(filepath=str(dst),use_selection=True,export_format='GLB',export_materials='EXPORT',export_yup=True,export_cameras=False,export_lights=False,export_animations=False)
assert 'FINISHED' in result and dst.exists()
