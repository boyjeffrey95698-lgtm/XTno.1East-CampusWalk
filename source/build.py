import bpy as b, bmesh, math, random, os
from math import sin,cos,pi,hypot,radians
from mathutils import Vector
from pathlib import Path
out_dir = Path(__file__).resolve().parents[1] / 'generated'
out_dir.mkdir(exist_ok=True)
fontdir = Path(os.environ.get('WINDIR', 'C:/Windows')) / 'Fonts'
fontpath = next(fontdir / f for f in ('Noto Sans SC Bold (TrueType).otf', 'msyhbd.ttc', 'simhei.ttf') if (fontdir / f).is_file())
b.ops.wm.read_factory_settings(use_empty=True)
s=b.context.scene
s.unit_settings.system='METRIC'
s.unit_settings.length_unit='METERS'
s.name='新泰一中 · 东校区  |  v1.3  航拍校准'
random.seed(789)
rr=random.uniform
def col(name,parent=None):
 c=b.data.collections.new(name);(parent or s.collection).children.link(c);return c
base=col('01  地形与基座  Site')
arch=col('02  建筑  Buildings')
road=col('03  道路与广场  Routes')
sport=col('04  运动场  Sports')
green=col('05  绿化  Landscape')
sign=col('06  入口与设施  Features')
studio=col('90  展示与照明  Studio')
mats={}
def mat(k,hexcode,rough=.78):
 m=b.data.materials.new(k)
 m.use_nodes=True
 q=tuple((int(hexcode[i:i+2],16)/255)**2.2 for i in [0,2,4])+(1,)
 m.diffuse_color=q
 nd=m.node_tree.nodes.get('Principled BSDF')
 nd.inputs['Base Color'].default_value=q;nd.inputs['Roughness'].default_value=rough
 mats[k]=m
for k,h in [('white','fcf8ed'),('stone','ded9cb'),('grey','c2c6c4'),('trim','f6eedc'),('roof','464454'),('slate','698394'),('road','454956'),('walk','d5d2c5'),('pave','ece4d6'),('sand','dbc7ac'),('glass','22303c'),('aqua','6599a8'),('ink','294552'),('lawn','809d53'),('park','687f37'),('grass','629772'),('grass2','6da07a'),('sage','b7ce96'),('jade','508666'),('leaf','73a26d'),('lime','91b56b'),('pine','3f7364'),('gold','dfb266'),('red','b21425'),('bark','786350'),('tartan','c6614f'),('lane','f5d9b6'),('court','528a96'),('clay','e88e69'),('blue','497ea6'),('base','f9f4e6'),('bg','d1dbdc')]:mat(k,h,.38 if k in ('aqua','glass') else .76)
class Model:
 def __init__(self,name,collection,x=0,y=0,z=0):
  self.name=name;self.c=collection;self.loc=(x,y,z);self.v=[];self.f=[];self.m=[];self.ids=[]
 def add(self,verts,faces,m):
  if m not in self.m:self.m.append(m)
  n=len(self.v);self.v.extend(verts);self.f.extend([tuple(n+j for j in a) for a in faces]);self.ids.extend([self.m.index(m)]*len(faces))
 def extr(self,points,z,h,m):
  n=len(points)
  if sum(x*b-y*a for (x,y),(a,b) in zip(points,points[1:]+points[:1]))<0:points=points[::-1]
  self.add([(x,y,t) for t in [z,z+h] for x,y in points],[tuple(reversed(range(n))),tuple(range(n,2*n))]+[(i,(i+1)%n,(i+1)%n+n,i+n) for i in range(n)],m)
 def box(self,x,y,z,w,d,h,m='white',angle=0):
  self.extr([(x+u*cos(angle)-v*sin(angle),y+u*sin(angle)+v*cos(angle)) for u,v in [(-w/2,-d/2),(w/2,-d/2),(w/2,d/2),(-w/2,d/2)]],z,h,m)
 def cyl(self,x,y,z,r,h,m,n=24):
  self.extr([(x+cos(i*2*pi/n)*r,y+sin(i*2*pi/n)*r)for i in range(n)],z,h,m)
 def line(self,x,y,a,d,z,w,m,h=.025):
  self.box((x+a)/2,(y+d)/2,z,hypot(x-a,y-d),w,h,m,math.atan2(d-y,a-x))
 def arc(self,x,y,z,r,w,m,a=0,d=2*pi,n=64,h=.022):
  self.add([(x+u*cos(a+(d-a)*i/n),y+u*sin(a+(d-a)*i/n),z+h)for i in range(n+1) for u in (r-w/2,r+w/2)],[(2*i,2*i+1,2*i+3,2*i+2) for i in range(n)],m)
 def finish(self,bevel=0,note='图面估位，尺寸及细部待核对'):
  mesh=b.data.meshes.new(self.name);mesh.from_pydata(self.v,[],self.f)
  for k in self.m:mesh.materials.append(mats[k])
  mesh.polygons.foreach_set('material_index',self.ids);mesh.update()
  ob=b.data.objects.new(self.name,mesh);self.c.objects.link(ob);ob.location=self.loc
  if bevel:
   mod=ob.modifiers.new('边缘微倒角','BEVEL');mod.width=bevel;mod.segments=2;mod.limit_method='ANGLE';mod.harden_normals=True
  ob['校核状态']=note
  return ob
def rect(name,group,x,y,w,d,z,h,m,bev=0):
 o=Model(name,group,x,y,z);o.box(0,0,0,w,d,h,m);return o.finish(bev)
def row(a,d,n):
 return [a+(d-a)*(i+.5)/n for i in range(n)]
def front(o,x,y,w,levels,h=3.75,mode=0,z=0,side=-1):
 B=o.box; n=max(1,round((w-2)/4.6));p=(w-2)/n
 for i in range(levels):
  f=z+i*h
  if mode==1:
   B(x,y+.075*side,f+.85,w-1.4,.16,h-1.25,'slate')
   for u in row(x-w/2+1,x+w/2-1,n):
    B(u,y+.18*side,f+1.06,p-.45,.1,h-1.77,'glass')
    B(u,y+.25*side,f+1.06,.092,.09,h-1.77,'grey')
    B(u+p/2,y+.22*side,f+.81,.32,.34,h-.81)
   B(x,y+.34*side,f+.15,w,.75,.76,'trim')
  else:
   for u in row(x-w/2+1,x+w/2-1,n):
    B(u,y+.082*side,f+.91,p*.76,.18,h-1.65,'glass' if (i%3 or mode==0) else 'aqua')
    B(u,y+.18*side,f+.9,.114,.095,h-1.62,'grey')
    if mode!=2:B(u,y+.17*side,f+.76,p*.81,.38,.16,'trim')
def wing(o,x,y,w,d,levels,mode=0,ht=3.75,ends=True):
 B=o.box;H=levels*ht
 B(x,y,0,w,d,H,'white');B(x,y,0,w+.2,d+.2,.61,'stone')
 B(x,y,H,w+.58,d+.58,.47,'rose');B(x,y,H+.46,w-.92,d-.92,.11,'roof')
 for side in [-1,1]:
  front(o,x,y+side*d/2,w,levels,ht,mode,side=side)
  if ends:
   for i in range(levels):
    for v in row(-d/2+1.9,d/2-1.9,max(1,round(d/5))):B(x+side*(w/2+.07),y+v,ht*i+1,.16,1.65,ht-1.74,'glass')
def block(id,x,y,w,d,n,mode=0):
 o=Model(id,arch,x,y);B=o.box;wing(o,0,0,w,d,n,mode)
 for u in [-w*.35,w*.35]:
  B(u,0,.02,5.8,d+1.6,n*3.75+1.9,'trim');B(u,-d/2-.86,.52,3.2,.16,n*3.75,'aqua')
  for i in range(n):B(u,-d/2-.97,3.75*i,3.45,.23,.37)
 B(0,-d/2-.34,0,6,.75,3.1,'ink');B(0,-d/2-1.6,3.1,8.2,3.9,.4,'trim')
 return o.finish(.052)
def courtyard(id,x,y,w,d,n):
 o=Model(id,arch,x,y);B=o.box
 for a in [-1,1]:
  wing(o,0,a*(d/2-5.25),w,10.5,n,0)
  B(a*(w/2-3.8),0,0,7.6,d-20.95,n*3.75-.35,'stone')
  B(a*(w/2-3.8),0,n*3.75-.35,8,d-20.55,.45,'roof')
  for j in range(n):
   B(a*(w/2+.04),0,j*3.75+.95,.12,d-22,1.95,'aqua')
  for v in [-1,1]:
   B(a*(w/2-3.5),v*(d/2-5.2),0,6,d*.31,n*3.75+2)
   B(a*(w/2-3.5),v*(d/2-5.2),n*3.75+2,5.45,d*.31-.6,.14,'roof')
 B(0,0,.02,w-15.25,d-21,.135,'pave')
 o.finish(.05)
# Vegetation uses linked meshes. Each tree remains movable.
trees=[]
for i,clr in enumerate(['jade','leaf','pine','lime','leaf','gold']):
 o=Model('G_Tree_%02d'%i,green);o.cyl(0,0,0,.216,1.16,'white',8)
 # Taper the leader through the crown so it is not a cut pole in winter.
 n=8
 rings=[(0.,.213,0.,0.),(2.84,.151,.016,.023),(5.15,.059,-.035,.04),(7.13,.009,.074,-.056)]
 verts=[(x+r*cos(2*pi*j/n),y+r*sin(2*pi*j/n),z) for z,r,x,y in rings for j in range(n)]
 sides=[(m+j,m+(j+1)%n,m+n+(j+1)%n,m+n+j) for m in range(0,3*n,n) for j in range(n)]
 o.add(verts,sides,'bark')
 for j in range(24):
  bm=bmesh.new();bmesh.ops.create_icosphere(bm,subdivisions=2 if j<8 else 1,radius=1.0);bm.verts.index_update()
  a=2*pi*j/3+i;r=1.98 if j!=3 else 2.45
  dx,dy,dz=(cos(a)*1.16,sin(a)*1.16,4.4+rr(-.35,.35)) if j!=3 else (0,0,6)
  if j>=4:
   a=j*2.4;r=rr(.61,1.46);dx=rr(1.73,2.48)*cos(a);dy=rr(1.66,2.44)*sin(a);dz=rr(3.95,6.63)
  o.add([(dx+v.co.x*r*rr(.91,1.09),dy+v.co.y*r*rr(.9,1.12),dz+v.co.z*r*1.14*rr(.9,1.1)) for v in bm.verts],[tuple(v.index for v in f.verts)for f in bm.faces],clr if j<5 else random.choice([clr,clr,"leaf","jade","lime"]));bm.free()
 ob=o.finish();trees.append(ob.data);b.data.objects.remove(ob,do_unlink=True)
def tree(x,y,size=1,which=None,*,plant=True):
 # Sample the whole planting plan before clipping so later plantings stay fixed.
 mesh=trees[which if which!=None else random.choices(range(6),weights=[25,25,22,20,13,3])[0]]
 r=size*rr(.87,1.13);height=r*rr(.95,1.34);angle=rr(0,2*pi)
 if not plant:return
 t=b.data.objects.new('G_乔木',mesh)
 green.objects.link(t);t.location=(x,y,.12);t.scale=(r,r,height);t.rotation_euler.z=angle
def lineTrees(x,y,a,d,num,size=1):
 for u in row(0,1,num):tree(x+u*(a-x)+rr(-.35,.35),y+u*(d-y)+rr(-.35,.35),size)
def field(x,y,r=36.5,k=42.2,lanes=8):
 o=Model('S01_田径场 · 跑道',sport,x,y)
 B=o.box;L=o.line;A=o.arc;R=r+lanes*1.22
 west=197.2-x  # Align field finish with the inside of the west rail.
 B((west+R+6)/2,0,.04,R+6-west,2*(k+R)+5,.14,'trackEdge')
 for j,(size,m) in enumerate([(R,'tartan'),(r,'tartan')]):
  o.extr([(size*cos(i*pi/64),k+size*sin(i*pi/64))for i in range(65)]+[(size*cos(pi+i*pi/64),-k+size*sin(pi+i*pi/64))for i in range(65)],.18+j*.02,.02,m)
 for u in [-1,1]:
  o.extr([(1.7*u,57),(29*u,57),(1.7*u,76)],.221,.019,'park')
 for i in range(lanes+1):
  a=r+i*1.22
  for d in [-1,1]:
   L(d*a,-k,d*a,k,.224,.108,'lane')
   A(0,k*d,.224,a,.108,'lane',0 if d==1 else pi,pi if d==1 else 2*pi)
 for v in [-1,1]:
  L(r,v*k,R,v*k,.228,.18,'white')
  L(-R,v*k,-r,v*k,.228,.18,'white')
  for j in range(lanes):L(r+1.22*j,k-j*.46,r+1.22*(j+1),k-j*.46,.228,.12,'white')
 o.finish()
 if r<34:return
 o=Model('S02_球场 · 草坪与标线',sport,x,y);B=o.box;L=o.line;A=o.arc
 for i in range(14):B(0,-48.75+7.5*i,.22,68,7.5,.025,'grass2' if i%2 else 'grass')
 def chalk(x,y,a,d):L(x,y,a,d,.251,.19,'white')
 chalk(-34,0,34,0);A(0,0,.251,9.15,.19,'white');o.cyl(0,0,.25,.29,.02,'white')
 for d in [-1,1]:
  chalk(d*34,-52.5,d*34,52.5);chalk(-34,d*52.5,34,d*52.5)
  for u,v in [(20.16,36),(9.16,47)]:
   chalk(-u,d*v,u,d*v)
   for z in [-1,1]:chalk(u*z,d*v,u*z,d*52.5)
  o.cyl(0,41.5*d,.25,.22,.025,'white')
  A(0,41.5*d,.251,9.15,.19,'white',-pi*.795 if d==1 else .205*pi,-pi*.205 if d==1 else .795*pi,30)
  for z in [-1,1]:
   B(3.66*z,52.5*d,.24,.17,.17,2.44);B(3.66*z,53.5*d,.24,.11,2,.13);B(3.66*z,54.5*d,.24,.1,.1,2.44)
   B(3.66*z,53.5*d,2.61,.1,2,.11)
  B(0,52.5*d,2.61,7.48,.17,.17);B(0,54.5*d,2.61,7.48,.11,.12)
 o.finish()
def court(name,x,y,rot=0):
 o=Model(name,sport,x,y);B=o.box;L=o.line;A=o.arc
 B(0,0,.15,17.5,30.6,.054,'brick');B(0,0,.203,15,28,.018,'mint')
 A(0,0,.23,1.8,.115,'white')
 L(-7.5,0,7.5,0,.224,.115,'white')
 for d in [-1,1]:
  L(-7.5,14*d,7.5,14*d,.224,.115,'white');L(d*7.5,-14,d*7.5,14,.224,.115,'white')
  B(0,d*11.1,.22,4.9,5.8,.02,'brick')
  A(0,d*8.2,.239,1.8,.115,'white')
  L(-2.45,d*8.2,2.45,d*8.2,.238,.115,'white')
  for i in [-1,1]:
   L(i*2.45,8.2*d,i*2.45,14*d,.24,.11,'white')
   L(i*6.6,11.02*d,i*6.6,14*d,.23,.11,'white')
  A(0,d*12.45,.228,6.75,.115,'white',-pi*.932 if d==1 else .068*pi,-pi*.068 if d==1 else .932*pi)
  B(0,14.6*d,.21,.22,.22,3.56,'grey');B(0,13.7*d,3.57,.14,1.87,.14,'ink');B(0,12.8*d,3.1,1.88,.09,1.1,'hoop');A(0,12.43*d,3.23,.28,.09,'red')
 o.finish().rotation_euler.z=rot
def label(name,words,x,y,z,w,height,colour='red'):
 data=b.data.curves.new(name,'FONT');data.body=words;data.align_x='CENTER';data.align_y='CENTER';data.size=1;data.extrude=.036;data.resolution_u=3;data.space_character=1.13
 data.font=b.data.fonts.load(str(fontdir/'simkai.ttf' if ('校名' in name or name.startswith(('B01 ','B03 西墙','B03 南门','B02 西墙','B02 西廊'))) and (fontdir/'simkai.ttf').exists() else fontpath),check_existing=True)
 if name.startswith(('B01 ','B03 西墙','B03 南门','B02 西墙','B02 西廊')):
  data.resolution_u=6;data.offset=.009;data.extrude=.047
 # Lettering printed on vinyl has no extrusion or side walls.
 if name.startswith('B01 内院横幅'):
  data.resolution_u=3;data.extrude=0;data.offset=.003
 if name.startswith('S03 看台'):
  data.resolution_u=5;data.extrude=.068
 data.materials.append(mats[colour]);ob=b.data.objects.new(name,data);sign.objects.link(ob);ob.location=(x,y,z);ob.rotation_euler.x=pi/2
 b.context.view_layer.update()
 ob.scale.x=w/ob.dimensions.x;ob.scale.y=height/ob.dimensions.y
 if name.startswith(('B01 ','B03 西墙','B03 南门','B02 西墙','B02 西廊','B04 公寓','B05 公寓','S03 看台')):
  # Centre the visible strokes rather than the font's em square.
  mid=(min(p[1] for p in ob.bound_box)+max(p[1] for p in ob.bound_box))*.5
  ob.location.z-=mid*ob.scale.y
 b.context.view_layer.objects.active=ob;ob.select_set(True);b.ops.object.convert(target='MESH');ob.select_set(False)
 return ob
def site(x1,x2,y2):
 cx=(x1+x2)/2;cy=(y2-5)/2;w=x2-x1
 rect('00_模型底托 · 展示用',base,cx,cy,w+4,y2+9,-6,5.85,'base',1.5)
 rect('T01_场地 · 高差待核',base,cx,cy,w,y2+5,-.2,.21,'walk')
 o=Model('F01_校园边线 · 近似',sign)
 for x in [x1+1,x2-1]:
  o.box(x,cy,0,.4,y2+3,1.4,'trim')
  for y in row(-4,y2,45):o.box(x,y,0,.78,.79,2,'white')
 for a,d,z in [(x1,x2,y2-.5),(x1,-15,-3.7),(15,x2,-3.7)]:
  o.box((a+d)/2,z,0,d-a,.46,1.42,'stone')
  for x in row(a,d,round((d-a)/6)):o.box(x,z,0,.78,.79,2)
 o.finish()
 return cx,cy,w
cx,cy,W=site(-70,316,286)
for k,h in [('rose','ba8d7f'),('cream','eee4d1'),('black','23343c'),('greenGlass','07433e'),('sea','91bdb6'),('steel','9ca6a9'),('mahogany','732233'),('flag','da2421'),('plaza','bbbfc5'),('terrace','c8b4b0'),('edge','495729'),('olive','709443'),('chalk','e6e7e4'),('golden','e7aa40'),('rosebush','883d38')]:mat(k,h)
for key,hexval in dict(limestone='eeeae3',frame='555d64',soffit='838991',grout='bfc1c3',ac='cecbc1',vent='686f73',foyer='132536',bronze='685042',lamp='fff5cc',tileRed='b55540',hedge='436125',joint='465267',hoop='92c6ca',mint='71ac91',brick='c25650',sunseat='f09627').items():mat(key,hexval)
def include(filename):
 p=Path(__file__).with_name(filename+'.py')
 exec(compile(p.read_text(encoding='utf8'),str(p),'exec'),globals())
def txt(name,words,x,y,z,w,h,c='red'):
 return label(name,words,x,y,z,w,h,c)
def band(o,xy,r,wd,z,height,a,d,m,n=48):
 x,y=xy
 def pts(R):return [(x+R*cos(a+(d-a)*i/n),y+R*sin(a+(d-a)*i/n))for i in range(n+1)]
 o.extr(pts(r+wd/2)+pts(r-wd/2)[::-1],z,height,m)
def vault(o,x,y,z,w,d,h,glass='aqua'):
 for end in [-1,1]:
  pts=[(x+w*.5*cos(pi*j/24),y+end*d/2,z+h*sin(pi*j/24))for j in range(25)]
  o.add(pts,[tuple(range(25)) if end<0 else tuple(reversed(range(25)))],glass)
 for i in range(24):
  a=pi*i/24;e=a+pi/24
  p,q=w*.5*cos(a),h*sin(a);u,v=w*.5*cos(e),h*sin(e)
  o.add([(x+r,y+dy,z+t) for dy in [-d/2,d/2]for r,t in [(p,q),(u,v)]],[(0,2,3,1)],glass)
  if i%2==0:o.box(x+p,y,z+q-.06,.12,d,.16,'steel')
  for Y in row(-d/2,d/2,8):
   o.add([(x+r,y+Y+dy,z+t+.04)for dy in [-.078,.078] for r,t in [(p,q),(u,v)]],[(0,2,3,1)],'grey')
# north courtyard blocks
block('B07 北侧附属体量 · 待核',47,251,38,17,3,2)
def beam(o,p,q,r,m):
 a=Vector(p);b=Vector(q);n=(b-a).normalized()
 u=n.cross(Vector((0,0,1)))
 if u.length<.01:u=n.cross(Vector((1,0,0)))
 u.normalize();v=n.cross(u)
 pts=[tuple(p+(u*cos(j*pi/2)+v*sin(j*pi/2))*r)for p in (a,b)for j in range(4)]
 o.add(pts,[(i,(i+1)%4,4+(i+1)%4,4+i) for i in range(4)]+[(3,2,1,0),(4,5,6,7)],m)
include('faculty')
include('teaching')
include('entry')
include('planting')
include('residence')
o=Model('B06 学生餐厅',arch,-27,228);B=o.box
B(0,0,0,70,55,5,'slate')
B(0,0,4.92,74,59,16.73,'chalk')
B(0,0,21.65,72,57,.22,'grey')
B(0,0,21.87,58,55,1.27,'roof')
for x in row(-29,29,28):B(x,0,23.15,.17,55,.21,'steel')
for y in row(-21,21,3):B(0,y,23.16,34,1.8,.29,'aqua')
for side in [-1,1]:
 for x in row(-33,33,15):B(x,27.63*side,.37,3.93,.41,4.14,'glass')
 for y in row(-25,25,6):
  B(37.1*side,y,5,.41,7.6,14.58,'ink')
  for i in [-1,0,1]:B(37.37*side,y+i*2.5,5,.18,.16,14.58,'slate')
 B(0,side*28.76,4.2,75,2,.7,'chalk')
 for x in [-33,-31,-29,31,33,35]:B(x,29.62*side,6.7,.95,.27,13.68,'glass')
B(-2.3,-29.75,5.51,49,1.97,15.42,'glass')
for i,x in enumerate(row(-26.8,22.2,31)):
 for f in range(3):B(x,-30.84,5.69+5.06*f,1.55,.27,4.79,'slate' if (i+f*2)%7==0 else 'ink')
 B(x-.77,-31.18,5.46,.16,.77,15.61,'steel')
for f in range(4):B(-2.3,-31.02,5.55+5.04*f,49,.34,.13,'slate')
B(-2.3,-31.44,3.86,24.3,8,.57,'grey')
for x in [-13,8.4]:B(x,-34.6,.1,.45,.51,3.78,'stone')
for i,c in enumerate('学生餐厅'):txt('B06 名称',c,-.48,198.32,16.84-i*2.13,1.23,1.32)
o.finish(.064)
include('architecture')
# Road hierarchy and plaza
for k,c in dict(silverPath='d8d2c9',pinkKerb='b9897d',concrete='a49f98',terra='9e7166',carpet='6d9348',
 wine='632c3c',chartreuse='b2ba46',boxwood='305329',fir='245339',vine='558135',pergola='eee7d8',grain='885239',
 ivory='e8decc',bluestone='99968e',basalt='575052',shadowgap='777268',riser='c9baa4').items():mat(k,c)

include('roads')
include('approach')
include('passage')
# North plaza, planting grid, central garden
include('north')
include('ring')
for x,y,w,d in [(119,250,64,16),(48,192,41,5),(0,278,130,7),(111,278,86,7),(311,135,4,256),(-68.53,136,.51,259)]:
 rect('G03_绿带',green,x,y,w,d,.074,.12,'lawn')
 if x< -68:continue
 if w>d:lineTrees(x-w/2,y,x+w/2,y,max(3,round(w/7)),.9)
 else:lineTrees(x,y-d/2,x,y+d/2,round(d/7),.95)
lineTrees(68,12,68,48,6,.86)
for yy in (63,68,73,97,102):tree(68,yy,.81)

include('court')

for x in (70,83):lineTrees(x,242,x,257,3,.81)
# End the avenue before the west verge. Reserve the remaining random samples.
for x in row(167,303,21):
 tree(x+rr(-.35,.35),261+rr(-.35,.35),.95,plant=x<192)
lineTrees(27,235,63,235,6,.65)
lineTrees(-61,263,4,263,9,.76)
# Sport
mat('trackEdge','539883')
field(249,180)
include('sports')
include('terrace')
lineTrees(303.4,92,303.4,266,27,.83)
for y0,y1 in [(239,263)]:lineTrees(195,y0,195,y1,4,.75)
# slim lamps for scale
o=Model('F05_步道灯 · 尺度示意',sign)
for x,y,z in [(-61,21,.066),(-61.3,48.15,.066),(-61.3,116.55,.079),(-61,181,.078),(-61,258,.01),(81,258,.01)]:
 o.cyl(x,y,z,.218, .24-z,'slate',10)
 o.cyl(x,y,.24,.115,5.16,'slate',10)
 o.cyl(x,y,5.4,.46,.27,'lamp',12)
 o.cyl(x,y,5.67,.5,.085,'ink',12)
o.finish()

include('square')
# Studio and review cameras
floor=rect('背景 · 仅供渲染',studio,cx,cy,6000,6000,-6.8,.76,'bg');floor.hide_set(True)
s.world=b.data.worlds.new('柔光天幕');s.world.use_nodes=True
sky=s.world.node_tree.nodes['Background'];sky.inputs[0].default_value=(.78,.875,1,1);sky.inputs[1].default_value=.64
sun=b.data.lights.new('午后','SUN');sun.energy=3.95;sun.angle=.115;sun.color=(1,.909,.775)
light=b.data.objects.new('斜阳',sun);studio.objects.link(light);light.location=(-180,-120,260);light.rotation_euler=Vector((.61,.77,-1.04)).to_track_quat('-Z','Y').to_euler()
def camera(name,pos,target,scale=None,lens=45):
 data=b.data.cameras.new(name);ob=b.data.objects.new(name,data);studio.objects.link(ob);ob.location=pos;ob.rotation_euler=(Vector(target)-Vector(pos)).to_track_quat('-Z','Y').to_euler()
 if scale:data.type='ORTHO';data.ortho_scale=scale
 data.lens=lens;data.clip_end=5000;data.clip_start=.1
 return ob
cam=camera('01 · 总览',(cx+245,cy-680,650),(cx,cy,1),516)
top=camera('02 · 总平面',(cx,cy,760),(cx,cy,0),420)
gate=camera('03 · 正门',(7,3,2),(0,64,10),None,25)
hall=camera('04 · 教学楼',(-57,-49,49),(3,91,9),None,35)
courtcam=camera('05 · 两楼与小花园',(48,3,44.6),(99.9,63.9,3.15),None,21)
garden5=camera('06 · 环园与体育中心',(-28,148,55),(118,145.5,5.8),None,31.3)
stand5=camera('07 · 看台与场侧门窗',(244,159,28),(180,180,4.7),None,25.5)
camera('08 · 公寓题字',(77,162,15),(77,197,11),None,30)
camera('09 · 环园近景',(102,172,9),(115,140,3),None,22)
camera('10 · 办公楼前庭',(66,1,11),(96,23,7),None,24)
camera('11 · 教学楼北面',(57,163,19),(0,104,10),None,27)
camera('12 · 正门坡道',(-20,49,3),(-9,62,3),None,22)
camera('13 · 羽毛球场南北两排',(192,42,69),(192,42.01,0),109)
camera('14 · 红旗广场东阶',(22.8,31.5,2.2),(43,15,.7),None,27)
s.camera=cam
s.render.engine='CYCLES';s.cycles.samples=24;s.cycles.use_fast_gi=True;s.cycles.ao_bounces=1;s.cycles.max_bounces=2;s.cycles.diffuse_bounces=2;s.cycles.use_denoising=False
s.render.resolution_x=1800;s.render.resolution_y=1260;s.render.resolution_percentage=100
s.view_settings.view_transform='AgX';s.view_settings.look='AgX - Medium High Contrast'
s.render.image_settings.color_mode='RGB'
for area in b.context.screen.areas:
 if area.type=='VIEW_3D':
  sp=area.spaces.active;sp.overlay.show_overlays=False;sp.clip_end=5000;sp.clip_start=.1;sp.shading.type='SOLID';sp.shading.color_type='MATERIAL';sp.shading.show_cavity=True;sp.shading.cavity_type='WORLD';sp.shading.show_shadows=True
  rv=sp.region_3d;rv.view_location=(cx,cy,4);rv.view_distance=415;rv.view_rotation=cam.rotation_euler.to_quaternion();rv.view_perspective='ORTHO'
s['参考状态']='按航拍与标注重建的外景。局部轴 +Y 向校北，单位米，尺寸估算。'
b.data.texts.new('模型说明').write("""新泰一中东校区 · 13 看台立面、环园南路与气象
B01 教学楼，B02 科研楼，B03 办公楼，B04 学生公寓①，B05 学生公寓②，S03 体育中心，B06 餐厅。B07 是北面可见的附属体块，用途待核。按要求未建 X 楼。
校内 +Y 从南门朝北，+X 指向大操场，+Z 向上。按米估测，非实测。体育中心两侧大门均已关闭。S08 卫生间在侧看台西端，S09 西围栏与环园南路等宽，东侧护栏转角向东留出约三米。科研楼台阶右转可进小花园。其他房间、内部楼梯、校外环境未还原。外墙、跑道、树木及窗格均有简化，校名按提供的手书描形。
参考：两张标注航拍；抖音 7679070813945455033 正面、北广场与运动区；7133038485350501640 正立面、环园及两翼。只用公开画面目视建模，不含原片。本版参考航拍 7679817573944654537 及楼间截图。此前参考作品 7549133943884254524、7544327000887610682 及用户南门航拍图。
F12 渲染；小键盘 7 顶视，0 相机。各楼独立，入口、校名字和教学楼同属一组父子对象。""")
b.ops.object.select_all(action='DESELECT')
b.context.view_layer.objects.active=None
b.context.view_layer.update()
for prefix in ['B01','B02','B03','B04','B05','B06','S03']:
 root=next(i for i in (sport if prefix=='S03' else arch).objects if i.name.startswith(prefix+' '))
 for ob in list(s.objects):
  if ob.name.startswith(prefix) and ob!=root:
   ob.parent=root;ob.matrix_parent_inverse=root.matrix_world.inverted()
b.context.view_layer.update()
b.context.preferences.filepaths.save_version=0
s.render.filepath='//East13_'
# Labels are already meshes. Remove unused font datablocks before saving.
for curve in list(b.data.curves):
 if curve.users == 0: b.data.curves.remove(curve)
for font in list(b.data.fonts):
 if font.filepath and font.filepath != '<builtin>': b.data.fonts.remove(font)
b.ops.wm.save_as_mainfile(filepath=str(out_dir / 'Xintai_East_v20.blend'),compress=True)
for ob in s.objects:
 if ob.type=='MESH' and studio not in ob.users_collection and not ob.name.startswith('00_'):ob.select_set(True)
for mesh in b.data.meshes:
 if mesh.users: assert not mesh.validate(),mesh.name
print('GLB start',flush=True)
b.ops.export_scene.gltf(filepath=str(out_dir / 'Xintai_East_v20.glb'),use_selection=True,export_format='GLB',export_materials='EXPORT',export_yup=True,export_cameras=False,export_lights=False,export_animations=False)
print('GLB saved')


