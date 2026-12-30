"""Ground-level landscape references. No photo textures or network assets."""
for k,c in dict(peony='d53a71',lilac='c477b5',pollen='ffbaba',flowerWhite='fff5df',sprig='779c37',leafDark='365524',moss='58803a',ringRose='ebc6b8',ringInset='c38276',porcelain='eee5da',blueWater='62becb',pot='503c31',arenaType='bc7795',letterEdge='632835',patina='919395').items():
 mat(k,c)
def cycad(o,x,y,r):
 o.cyl(x,y,.15,.37*r,.55*r,'pot',16)
 o.cyl(x,y,.15+.48*r,.41*r,.088*r,'bronze',16)
 o.cyl(x,y,.15+.53*r,.345*r,.05*r,'mulch',16)
 o.cyl(x,y,.15+.58*r,.16*r,.49*r,'bark',12)
 for j in range(18):
  a=2.4*j;L=r*(.88 if j<10 else .63);h=r*(.52 if j<10 else .89)
  def point(t,v):
   return (x+cos(a)*t*L-sin(a)*v,y+sin(a)*t*L+cos(a)*v,.15+1.02*r+h*(2*t-1.73*t*t)-abs(v)*.4)
  beam(o,point(0,0),point(.56,0),.017,'leafDark')
  for k in range(8):
   t=k/8;w=sin(pi*(t+.055))*.15*r
   for side in (-1,1):
    o.add([point(t,0),point(t+.126,0),point(t+.17,w*side*.87),point(t+.069,w*side)],[(0,1,2,3)],'leafDark' if (j+k)%3 else 'moss')

def court_detail(o):
 B=o.box
 for j in range(2):
  y=12.23+j*2.45
  B(85.42,y,.14,2.02,2.44,.18,'grey')
  B(85.42,y,.31,1.81,2.19,.058,'blueWater')
  for d in (-1,1):
   B(85.42+d*.962,y,.32,.16,2.45,.18,'rose')
   B(85.42,y+1.14*d,.32,1.95,.16,.18,'rose')
 for j in range(4):cycad(o,85.39,16.66+1.29*j,.92)
 for j in range(4):cycad(o,87.6+1.29*j,10.54,.9)
 B(82.08,16.74,.14,3.9,14.24,.42,'hedge')
 for j in range(8):
  x=80.28+j*.498
  B(x,25.92,.14,.501,3.6,.016+.084*j,'grey')
  B(x-.206,25.92,.16+.084*j,.055,3.62,.023,'sill')
 B(85.45,25.92,.13,3.13,3.68,.623,'terrace')
 for j in range(8):
  B(87.29+.53*j,25.93,.14,.533,3.69,.61-.078*j,'terrace')
 # One continuous ribbon, squared off at both paving joints. The east end
 # lines up with the gap south of the first tree on the north-south drive.
 def path_edge(i,side):
  t=i/96
  blend=max(0,min(1,(t-.82)/.18))
  blend=blend*blend*(3-2*blend)
  y=(14.89+1.46*sin(3*pi*t)*sin(pi*t))*(1-blend)+15.3*blend
  z=.192-.022*max(0,1-t*18,(t-1)*18+1)
  return (119.16+34.425*t,y+.78*side,z)
 for i in range(96):
  l,r=path_edge(i,-1),path_edge(i,1)
  ll,rright=path_edge(i+1,-1),path_edge(i+1,1)
  o.add([l,ll,rright,r],[(0,1,2,3)],'terrace')
  for a,b_ in [(l,ll),(rright,r)]:
   o.add([a,b_,(*b_[:2],.124),(*a[:2],.124)],[(3,2,1,0)],'terrace')

 # Two small paved clearings, stone tables and stools beside the path.
 for x,y,d in [(131.6,17.14,1),(144.1,13.45,-1)]:
  o.cyl(x,y,.162,2.12,.021,'grey',36)
  o.cyl(x,y,.183,2.04,.004,'bluestone',36)
  o.cyl(x,y,.187,.19,.62,'granite',12)
  o.cyl(x,y,.807,.63,.104,'sill',24)
  for j in range(3):
   u=x+1.28*cos(j*pi/2);v=y+d*1.28*sin(j*pi/2)
   o.cyl(u,v,.187,.19,.345,'grey',10)
   o.cyl(u,v,.532,.288,.094,'sill',16)
 o.box(136.35,9.615,.011,34.35,.15,.184,'sill')
 # Leave through circulation along the paving and the access to each table.
 for x,y in [(121.35,10.86),(125.53,11.18),(129.82,10.76),(134.14,11.31),(138.39,10.72),(143,10.74),(148.72,11.13),(151.9,10.69),(125.5,17.86),(138.55,17.62),(150.78,18.98)]:
  tree(x,y,.76)
  t=green.objects[-1];t.location.z=.162;t.scale=(.54,.54,.62+.075*sin(x) if y<12 else .84)
  o.cyl(x,y,.163,.57,.017,'mulch',12)
 for i in range(29):
  bush(o,119.95+1.15*i,10.24+.11*sin(i),.163,.69,.49+.13*sin(i*2.61),'boxwood' if i%4 else 'olive')
 for y in (10.8,12.4,14,15.6,17.2,18.8,20.4,22):
  bush(o,82.11,y,.55,1.08,.53,'boxwood')
def topiary(o,x,y,h,r):
 o.cyl(x,y,.16,.06,h*.62,'grain',9)
 for j in range(5):
  a=j*2.4
  bush(o,x+.35*r*cos(a),y+.35*r*sin(a),.18+h*.34,r*.71,h*.58,'moss' if j%2 else 'leafDark')
 bush(o,x,y,.18+h*.55,r*.73,h*.45,'sprig')

mat('summerLeaf','41662a')
mat('summerBud','577636')
def bloom(o,x,y,z,r,palette):
 # Layered clusters on the branch tips.
 for i in range(11):
  a=i*2.4;d=r*rr(.11,.84)
  xx=x+cos(a)*d;yy=y+sin(a)*d;zz=z+rr(-.13,.21)
  bush(o,xx,yy,zz,.23*r,.29*r,'summerLeaf' if i%2 else 'summerBud')
  beam(o,(x,y,z-.06),(xx,yy,zz+.06),.023*r,'grain')
  for k in range(5):
   ox=xx+r*rr(-.21,.21);oy=yy+r*rr(-.21,.21)
   rad=rr(.058,.13)*r
   o.cyl(ox,oy,zz+.19*r+rr(0,.07),rad,rad*1.32,palette if k!=0 else 'pollen',6)
def myrtle(o,x,y,h,palette):
 for i in range(6):
  a=i*2.4;r=rr(.51,1.14)
  p=(x+.21*cos(a),y+.21*sin(a),.93)
  q=(x+r*cos(a),y+r*sin(a),h+rr(-.51,.21))
  beam(o,(x,y,.165),p,.085,'grain')
  beam(o,p,q,.053,'grain')
  bloom(o,*q,.84,palette)
def plant_ring(o):
 for x,y,h,r in [(122,136,1.4,1.48),(125,137.5,1.68,1.55),(126.8,140,1.35,1.37),(127,134.5,1.51,1.4),(120,138,1.26,1.23)]:
  topiary(o,x,y,h,r)
 for x,y,h,pal in [(103,162.49,2.28,'peony'),(95.28,151.38,2.94,'lilac'),(107,168.12,1.89,'flowerWhite'),(90.7,139.2,2.02,'peony'),(100.5,129.5,1.7,'lilac')]:
  myrtle(o,x,y,h,pal)
 for x,y in [(104,138),(110,147),(116,139)]:
  tree(x,y,.72)
  t=green.objects[-1];t.scale=(.51,.51,1.37)
  for i in range(4):
   a=pi/4+i*pi/2
   beam(o,(x+cos(a)*1.97,y+sin(a)*1.97,.163),(x,y,3.84),.048,'grain')
  for z in [3.33,3.71]:o.cyl(x,y,z,.19,.135,'frame',10)
 # Picket fence and two upright stones on the outer lawn, clear of the ring.
 for p,q in [((91,134),(95,136)),((95,136),(95,144)),((95,144),(92,146))]:
  x,y=p;dx=q[0]-x;dy=q[1]-y;ang=math.atan2(dy,dx)
  n=round(hypot(dx,dy)/.265)
  for k in range(n):
   u=x+dx*k/n;v=y+dy*k/n
   o.box(u,v,.17,.139,.071,.92,'chalk',ang)
   o.add([(u+.069*cos(ang)*i,v+.069*sin(ang)*i,1.09) for i in [-1,1]]+[(u,v,1.21)],[(0,1,2)],'chalk')
  for z in (.43,.88):o.line(*p,*q,z,.09,'chalk',.096)
 for x,y in [(92.4,140.8),(93.1,137.9)]:
  o.box(x,y,.18,1.41,.72,.32,'grey')
  o.extr([(x-.57,y-.3),(x+.54,y-.24),(x+.38,y+.29),(x-.31,y+.25)],.5,1.31,'sill')
  o.box(x,y+.29,1.09,.81,.08,.48,'patina')
 for i in range(8):bush(o,92.52+i*.16,136+i*.99,.18,.64,.53,'chartreuse')
