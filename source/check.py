import bpy as b
from pathlib import Path
s = b.context.scene
print(s.name, len(s.objects),'objects')
assert 'v1.3' in s.name
for key in ['B01','B02','B03','B04','B05','B06','S01']:
    assert any(o.name.startswith(key) for o in s.objects),key
assert not any(o.data.validate() for o in s.objects if o.type=='MESH')
assert not b.data.libraries
paths = list(b.utils.blend_paths(absolute=True, packed=False))
print('External paths:',paths)
assert not paths
assert any(o.name.startswith('G04 楼间小花园') for o in s.objects)
for phrase,face in [('学生公寓1','B04'),('学生公寓2','B05'),('科研楼','B02'),('严细实恒','B02'),('办公楼','B03'),('育民族英才','B03'),('创中华名校','B03')]:
    letters=sorted([o for o in s.objects if o.name.startswith(face) and (' '+phrase+' ') in o.name],key=lambda o:o.name)
    if phrase=='严细实恒':
        letters=sorted([o for o in s.objects if o.name.startswith('B02 西廊横额')], key=lambda o:-o.matrix_world.translation.y)
    if phrase=='科研楼':
        assert all(abs(o.rotation_euler.z)<.01 and 81.85<o.matrix_world.translation.x<85.5 and 90.7<o.matrix_world.translation.y<90.89 for o in letters)
    assert len(letters)==len(phrase),phrase
    assert all(o.parent.name.startswith(face) and o.name.endswith(c) for o,c in zip(letters,phrase))
    axis=1 if phrase=='严细实恒' else 2
    assert all(a.matrix_world.translation[axis]>b.matrix_world.translation[axis] for a,b in zip(letters,letters[1:]))
    print(phrase, 'OK')
for key in ['B04','B05']:
 seq=sorted([o for o in s.objects if o.name.startswith(key+' 公寓题字')],key=lambda o:o.name)
 rim=next(o for o in s.objects if o.name.startswith(key+' 编号圆环'))
 assert len(seq)==5 and all(o.matrix_world.translation.y<196.94 and abs(o.rotation_euler.z)<.01 for o in seq)
 assert abs(rim.dimensions.z-rim.dimensions.x)<.005
 zs=[(seq[-1].matrix_world @ v.co).z for v in seq[-1].data.vertices]
 assert .7<max(zs)-min(zs)<.9, (max(zs),min(zs))
for phrase in ('发展体育运动','增强人民体质'):
 seq=sorted([o for o in s.objects if o.name.startswith('S03 看台题字 '+phrase)],key=lambda o:o.matrix_world.translation.y)
 assert ''.join(o.name[-1] for o in seq)==phrase
 print(phrase,'OK')
assert sum(o.name.startswith('S03 西门') for o in s.objects)==4
from mathutils import Vector
deps=b.context.evaluated_depsgraph_get()
for y in [178.4,180,181.6]:
 for z in [.47,1.8,2.66]:
  hit,_,_,_,obj,_=s.ray_cast(deps,Vector((152,y,z)),Vector((1,0,0)),distance=49)
  assert hit and obj.name.startswith('S03'), obj.name if obj else 'door'
for x,h in [(80.1,.082),(117,.082),(154,.082),(164,.127),(195,.167)]:
 hit,p,_,_,obj,_=s.ray_cast(deps,Vector((x,112,5)),Vector((0,0,-1)),distance=6)
 assert hit and abs(p.z-h)<.024,(p.z,h)
print('Closed doors, level road, signs verified')

def surface(x,y,top,expected):
    hit,p,_,_,obj,_=s.ray_cast(deps,Vector((x,y,top)),Vector((0,0,-1)),distance=top+.2)
    assert hit and abs(p.z-expected)<.033,(x,y,p.z,expected,obj.name if obj else 'void')

for i in range(81):
    t=i/80
    for v in (-.52,0,.52):
        x=-19.9+10.9*t
        y=59.56+3.49*max(0,(x+13.43)/4.43)+v
        h=.098+1.472*t
        surface(x,y,h+1.79,h)
for i in range(10):
    surface(0,62.15-(9.5-i)*.398,3.5,.22+.15*i)
for x,y,sign in [(118,174,-1),(85.75,117,1),(144.75,117,1)]:
    base=.09
    for i in range(6):
        surface(x,y+sign*(i+.5)*.4,4.7,base+.159*(i+1))
surface(118,145.5,3,1.576)
surface(98,145.5,3,1.043)
print('Ramp, front steps, raised garden and all three stair flights verified')

assert len([o for o in s.objects if o.name.startswith('S05 篮球场')])==10
assert len([o for o in s.objects if o.name.startswith('S06 羽毛球场')])==6
assert not any('Bike' in m.name or m.name=='wheel' for m in b.data.materials)
for side in (-1,1):
 for y in (80.58,85.46,90.34):
  hit,_,_,_,obj,_=s.ray_cast(deps,Vector((66*side,y,1.68)),Vector((-side,0,0)),distance=45)
  assert not hit, obj.name if obj else y
 for x in (21,34,45,54):
  for y in (70.9,100.06):surface(side*x,y,2.55,.145)
for i in range(7):surface(-4.3,10.65+i*.42,2,.962-.146*i)
for x in (194.4,195.2,196.49,196.51,198.9,199.1,202,204,229,254,279,296,301):
 count=12 if x<196.5 else 6
 for i in range(count):surface(x,81.52-(i+.5)*5.52/count,3,.175+1.98/count*(i+1))
print('Empty arcades, six entries, 16 courts and stair treads verified')

for y in range(24,90):surface(84.91,y,3,.85)
for i in range(8):surface(80.28+.51*i,83.67,3,.16+.1*i)
for i in range(5):surface(153.62+.64*i,55.05,3,.7-.15*i)
for x in (80.3,81.9,83.77):
 u=(x-80.16)/3.74
 import math
 surface(x,52,3,.228+.797*u+.078*math.sin(u*math.pi))
surface(181.5,78.76,7,5.866)
surface(181,97,3,.16)
surface(181,86,3,.16)
for y in (21,67,90,106,108,111.85,116.5,117):
 hit,_,_,_,obj,_=s.ray_cast(deps,Vector((167,y,4.63 if y<76 else 2.045)),Vector((1,0,0)),distance=2.6)
 assert (not hit if 107.39<=y<=116.55 else hit and obj.name.startswith('S09')),(y,obj)
assert len([o for o in s.objects if o.name.startswith('F08 显示屏')])==1
for direction in (-1,1):
 for x in (-2.4,-2.28,0,2.28,2.4):
  hit,p,_,face,obj,_=s.ray_cast(deps,Vector((x,9.16+direction,3.13)),Vector((0,-direction,0)),distance=1.25)
  assert hit
  assert obj.data.materials[obj.data.polygons[face].material_index].name==('displayWhite' if direction==1 or abs(x)>2.335 else 'displayBlack')
assert not s.ray_cast(deps,Vector((-47,97,30)),Vector((0,0,-1)),distance=8.5)[0]
print('West roof, one-sided display, garden walk, grass bank, WC and pedestrian opening verified')

for y in range(1,281):
 for x in (157.1,160,162.9):surface(x,y,.9,.127)
for x in range(82,304):
 for y in (-1,2,6):surface(x+.1,y,.9,.127 if 156<=x<164 else .084)
for x in range(-66,72):
 for y in (2.1,4.4,6.5):
  surface(x,y,1.65,1.104-1.026*min(1,max(0,(abs(x)-34.5)/26)))
for x in (169,197.2):
 assert not s.ray_cast(deps,Vector((x-1,111.85,1)),Vector((1,0,0)),distance=2)[0]
print('Avenue, court road and west/east approaches continuous, both gate openings clear')


# Test the upper surface of each step across the whole flight, independent of
# the mesh's vertices, and check finishes beneath the six openings.
def material_at(x,y):
 hit,p,_,idx,obj,_=s.ray_cast(deps,Vector((x,y,2.45)),Vector((0,0,-1)),distance=3)
 assert hit,(x,y)
 return obj.data.materials[obj.data.polygons[idx].material_index].name
for a,b_,color in [(194,204,'seatBlue'),(204,229,'seatSand'),(229,254,'seatBlue'),(254,279,'pool'),(279,296,'seatSand'),(296,302,'pool')]:
 for x in (a+.09,(a+b_)/2+.02,b_-.09):
  for i in range(12):assert material_at(x,81.29-i*.46)==color,(x,i)
print('South stand paint continuous. 12 treads in west quarter of blue section only.')
for d in (-1,1):
 for i,t in enumerate((1.8,5.27,8.47,11.39,14.03,16.1)):
  for f in (.12,.5,.88):
   v=f*(7.45-.12*t)
   surface(d*(43.1-1.24*t+v),7.42+t+1.24*v,1.62,.76463-i*.134326)
 for y in (80.58,85.46,90.34):
  for x in (55.7,58,60.8):assert material_at(d*x,y)=='concrete'
  for x in (61.46,61.97,63.1,65.1,67.7):assert material_at(d*x,y)=='road',(x,y)
 assert material_at(26*d,84) in ('paleTile','walkTile')
for x in (-17.1,-15.1,-12.3,-11,-9.5):
 y=60.49 if x< -13.43 else 66.14-.027*x*x
 assert material_at(x,y-.204)=='rampDeck'
 assert material_at(x,56.15)!='rampDeck'
bad=[o for o in s.objects if o.name.startswith('S06 羽毛球场')]
assert {(o.location.x,o.location.y) for o in bad}=={(x,y) for x in (184,196,208) for y in (26.5,58.5)}
assert all(20<o.dimensions.y<28 and 9.15<o.dimensions.x<15 for o in bad)
ts=[o for o in s.objects if o.name.startswith('G_乔木') and 169<o.location.x<180 and 9<o.location.y<76]
assert len(ts)==6 and all(abs(o.location.z-2.182)<.01 for o in ts)
surface(184,73.18,7,5.376)
print('V26 ten drops, concrete/asphalt, wall ramp, six courts, six trees and blue hut verified')

# Cast against the landscaping meshes to avoid the canopies over the beds.
plaza=next(o for o in s.objects if o.name.startswith('R02 '))
soil=next(o for o in s.objects if o.name.startswith('S06a '))
def ground(obj,x,y):
 hit,p,_,idx=obj.ray_cast(Vector((x,y,3)),Vector((0,0,-1)))
 assert hit,(x,y)
 return obj.data.materials[obj.data.polygons[idx].material_index].name
for d in (-1,1):
 for i in range(159):
  t=.18+.1*i
  for v,dx in [(0,-.56),(7.45-.12*t,.56)]:
   x=d*(43.1-1.24*t+v+dx);y=7.42+t+1.24*v
   assert ground(plaza,x,y) in ('park','lawn','edge','hedge','wine'),(x,y,ground(plaza,x,y))
for y in range(11,75):
 for x in (170,173,177.8):
  assert ground(soil,x,y)=='sandSoil'
for x in (180.1,187.9):surface(x,73.18,7,5.376)
print('V26 landscaped stair edges, continuous sandy soil, long roof and enlarged pitches verified')

assert not any(o.name.startswith('S08 卫生间标识') for o in s.objects)
for face in (-1,1):
 for direction in (-1,1):
  for i in range(10):
   expected='mahogany' if face==1 and i==1 else 'glass'
   point=Vector((180+13*face,180+direction*(13.75+4.42*i)+.32,2.04))
   hit,_,_,idx,obj,_=s.ray_cast(deps,point,Vector((-face,0,0)),distance=1.5)
   assert hit and obj.data.materials[obj.data.polygons[idx].material_index].name==expected,(point,expected,obj.name if obj else None)
print('Road: 20 windows, 0 red doors. Track: 18 windows, 2 red doors.')
for j in range(101):
 y=107.4+9.14*j/100
 for x in (169,197.2):
  assert not s.ray_cast(deps,Vector((x-.6,y,1.2)),Vector((1,0,0)),distance=1.2)[0]
assert not s.ray_cast(deps,Vector((194.18,81.8,1.15)),Vector((1,0,0)),distance=2.88)[0]
for y in (84,93,95,96,97,104,118,121,123.95):
 assert s.ray_cast(deps,Vector((196.5,y,1.21)),Vector((1,0,0)),distance=1.)[0],y
assert s.ray_cast(deps,Vector((221,82.3,1.17)),Vector((0,1,0)),distance=1.)[0]
assert not s.ray_cast(deps,Vector((195,82.32,.9)),Vector((1,0,0)),distance=101)[0]
for x in (194.08,195.7,196.97,197.14):
 for y in (81.75,82.8,83.4,86,89.8,90.49,96,106,117,122):
  hit,p,_,f,obj,_=s.ray_cast(deps,Vector((x,y,.31)),Vector((0,0,-1)),distance=.3)
  assert hit and obj.data.materials[obj.data.polygons[f].material_index].name=='road',(x,y,obj.name,p.z)
print('Asphalt verified to the fence at 44 points')
print('Track-facing windows and doors, unmarked WC, wide west/east openings and NE setback OK')

# Sample the continuous upper rail of the north enclosure, including both returns.
rail=next(o for o in s.objects if o.name.startswith('S11 '))
assert abs(rail.dimensions.z-3.634)<.002
for start,end,fixed,across in [(197.26,301.20,270.60,True),(236.96,270.60,197.26,False),(245.06,270.60,301.20,False)]:
 for i in range(151):
  u=start+(end-start)*i/150
  origin,axis=((u,fixed-.3,3.55),(0,1,0)) if across else ((fixed-.3,u,3.55),(1,0,0))
  assert rail.ray_cast(Vector(origin),Vector(axis),distance=.6)[0],(origin,axis)
# Check every removed stripe at its former location, even where the two sets overlap.
samples=[(x,-1.08+j*.8) for x in (156.85,163.15,170.5,300.5) for j in range(10)]
samples+=[(156.58+.76*j,y) for y in (9,104,119,172,188) for j in range(10)]
samples+=[(d*(9+j*.98),-28) for d in (-1,1) for j in range(7)]
samples+=[(d*(22+j*3.22),64) for d in (-1,1) for j in range(13)]
samples+=[(d*(12+j*3.3),113.65) for d in (-1,1) for j in range(14)]
samples+=[(x,112.8) for x in range(-59,65,3) if abs(x)>=10]
samples+=[(87.39+j*3.15,108.5) for j in range(21)]
samples.extend([(33.45,115.46),(-33.45,115.46),(109,109.7)])
for x,y in samples:
 hit,_,_,face,obj,_=s.ray_cast(deps,Vector((x,y,.29)),Vector((0,0,-1)),distance=.46)
 assert hit and obj.data.materials[obj.data.polygons[face].material_index].name not in ('white','chalk'),(x,y)
print('North rail checked at 453 points. Cleared paint checked at',len(samples),'points')

# Test the actual visible surface rather than the surface underneath an overlay.
for y in (51,53,110.4,111,112):
 for i in range(256):
  x=-62+i*.51
  assert material_at(x,y)=='road',(x,y,material_at(x,y))
for x in (-57,-42,-25,0,25,43,57):assert material_at(x,4.23)=='road'
for x in (73,76,79.63,91,104,122,138,153):
 for y in (7.29,8.28,9.4):assert material_at(x,y)=='road',(x,y)
for i in range(104):
 y=23+.51*i
 assert material_at(79.63,y)=='road',(79.63,y)
for x in (71.97,72.03,75.99,79.97,80.03):
 for y in (-3.21,-2.11,1.1,6.99):surface(x,y,.4,.084)
for y in (48.15,116.55):
 assert material_at(-61.3,y)=='slate'
print('V26 clear roads, gate, office junction, verges and relocated lights checked')

for side in (-1,1):
 for y in (83.02,87.9):
  for column in (55.86,60.74):
   for direction in (-1,1):
    hit,p,_,_,obj,_=s.ray_cast(deps,Vector((side*(column+direction*1.3),y,1.67)),Vector((-side*direction,0,0)),distance=1.4)
    assert hit and abs(abs(p.x)-(column+direction*.27))<.001,(side,y,p)
 for x in (56.6,58.3,59.95):
  for z in (.21,1.68,2.35):
   assert not s.ray_cast(deps,Vector((side*x,80.58,z)),Vector((0,1,0)),distance=9.76)[0],(x,z)
for i in range(1,27):
 y=9+67*i/27
 hit,p,_,_,obj,_=s.ray_cast(deps,Vector((168.99,y,5.3)),Vector((0,0,-1)),distance=1.)
 assert hit and obj.name.startswith('S09') and abs(p.z-2.182-2.70)<.001,(y,p)
print('8 square piers, clear cross passages, 2.70 m above badminton court soil verified')
