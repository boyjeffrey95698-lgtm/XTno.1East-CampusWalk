"""Garden looking east, with the dormitory avenue to the north."""
# Shared with terrainHeight() in the offline walk.
def grade(x,y):
 return 0.0
def skin(o,fn,nu,nv,m):
 pts=[fn(i/nu,j/nv) for i in range(nu+1) for j in range(nv+1)]
 o.add(pts,[(k,k+nv+1,k+nv+2,k+1) for i in range(nu) for j in range(nv) for k in [i*(nv+1)+j]],m)
def graded(o,x0,x1,y0,y1,z,m):
 for l,r in [(80,154),(154,164),(164,196)]:
  a=max(l,x0);d=min(r,x1)
  if a>=d:continue
  def sample(u,v):
   x=a+(d-a)*u;y=y0+v*(y1-y0)
   return x,y,z+grade(x,y)
  skin(o,sample,math.ceil((d-a)/2),3,m)
def avenue():
 o=Model('R05 东侧平路与公寓林荫道',road);B=o.box
 for y0,y1,z,c in [(103,106,.079,'boxwood'),(106,117,.082,'road'),(117,126,.079,'park')]:
  graded(o,80,196,y0,y1,z,c)
 for y,c,w in [(106,'grey',.4),(106.4,'pinkKerb',.82),(107.26,'grey',.13),(116.55,'pinkKerb',.45)]:
  graded(o,80,196,y,y+w,.098,c)
 B(118.4,111.85,.084,73.8,.097,.012,'golden')
 for j in range(22):
  y=106.9+j*.42;graded(o,91.7,92.04,y,y+.417,.142,'basalt' if j%3 else 'golden')
 for x in range(83,151,3):
  bush(o,x,104.66,.14+grade(x,104.66),1.04,.96,'boxwood')
 # Dormitory avenue and its rose-coloured margins, aligned to the two entrances
 B(124.2,180,.019,87.6,12.1,.071,'road')
 for y in (174.7,185.3):
  B(124.2,y,.09,87.6,1.45,.021,'pinkKerb')
  B(124.2,y-math.copysign(.8,y-180),.092,87.6,.13,.039,'grey')
 B(121.36,191.03,.011,69,9.05,.15,'park')
 for j in range(12):
  x=89.7+j*5.48
  tree(x,190.3,.51 if j<2 else 1.21)
  if j%2:tree(x+1.21,193.6,.86)
  for u in (-1,1):bush(o,x+u*1.1,187.75,.16,1.61,1.37,'fir')
 for x in (88,102,117,135,148):
  B(x,185.98,.1,.16,.16,4.1,'steel');B(x,185.54,4.14,.41,1.02,.15,'limestone')
  B(x,185.33,4.07,.35,.54,.08,'lamp')
 for x in range(85,155,6):B(x,180,.092,5.86,.102,.011,'golden')
 for i in range(12):
  x=91.4+i*5.1
  tree(x,192.51,.61 if i<2 else .94)
 # Transition strip from the crossroad to the raised turf.
 for lo,hi in [(117,126),(126,173.98)]:graded(o,80,83.5,lo,hi,.089,'concrete')
 o.finish(note='办公区与环园之间恢复平路')
avenue()

def ring():
 cx=118;cy=145.5
 o=Model('G02 环形花园 · 石板路与曲线花带',green);B=o.box
 # Cut actual openings through the raised terrace for all three flights.
 treeCount=len(green.objects)
 def bank(x,y):
  t=max(0,min(1,(126-y)/6.6))
  return .83+grade(x,112)*t*t*(3-2*t)
 def mound(x,y):
  r=hypot(x-cx,y-cy)
  return .58*max(0,1-(r/18.6)**2)**2*min(1,max(0,(14.6-(x-cx+y-cy))/5))
 def turf(l,r,a,b):
  def point(u,v):
   x=l+(r-l)*u;y=a+(b-a)*v
   return x,y,.166+bank(x,y)+mound(x,y)
  skin(o,point,math.ceil((r-l)/1.25),math.ceil((b-a)/1.25),'carpet')
 turf(83.5,151,119.4,171.6)
 def curb(l,r,y,dy):
  turf(l,r,min(y,y+dy*2.4),max(y,y+dy*2.4))
  for k in range(math.ceil((r-l)/2)):
   w=(r-l)/math.ceil((r-l)/2);x=l+(k+.5)*w;h=bank(x,y)
   B(x,y+.13*dy,.033,w-.012,.26,h+.13,'bluestone')
   B(x,y+.14*dy,h+.16,w-.008,.36,.092,'sill')
 for l,r in [(83.5,83.95),(87.55,142.95),(146.55,151)]:curb(l,r,117,1)
 for l,r in [(83.5,116.2),(119.8,151)]:curb(l,r,174,-1)
 for x in (83.58,150.91):
  for i in range(57):
   y=117.5+i;h=bank(x,y)
   B(x,y,.03,.21,.999,h+.14,'bluestone')
   B(x,y,h+.17,.3,1,.081,'sill')
 for x,y,dy in [(85.75,117,1),(144.75,117,1),(118,174,-1)]:
  base=bank(x,y)-.83+.09
  for i in range(6):
   yc=y+dy*(i+.5)*.4
   top=base+.159*(i+1)
   B(x,yc,base-.055,3.61,.401,top-base+.055,'grey')
   B(x,yc-.167*dy,top,3.61,.061,.013,'sill')
   for side in (-1,1):
    B(x+side*1.79,yc,base-.09,.185,.401,top-base+.23,'bluestone')
 surface=len(o.v)
 def polar(r,a):return cx+cos(a)*r,cy+sin(a)*r
 # The gravel-coloured edge on the outside of the ring sits above the grass.
 def here(x,y,z):return (x,y,z+grade(x,y))
 def arcpoint(a,r,z):return here(*polar(r,a),z)
 def ribbon(r0,r1,z,m):
  skin(o,lambda u,v:arcpoint(2*pi*u,r1-(r1-r0)*v,z),192,4,m)
 ribbon(18.76,21.43,.197,'basalt')
 ribbon(18.85,21.34,.213,'ringRose')
 for i in range(52):
  a=2*pi*i/52
  skin(o,lambda u,v:arcpoint(a+.042*u,21.25-.54*v,.221),2,1,'ringInset')
 for i in range(104):
  a=i*2*pi/104
  skin(o,lambda u,v:arcpoint(a+.002*u,21.36-2.56*v,.224),1,3,'bluestone')
 # Paved crescent under the stone trellis, bounded by a diagonal chord.
 half=math.acos(10.6/19.36)
 a0=pi/4-half;a1=pi/4+half
 def fan(u,v):
  a=a0+u*(a1-a0);r=10.6/cos(a-pi/4)
  return arcpoint(a,19.36-(19.36-r)*v,.235)
 skin(o,fan,100,14,'silverPath')
 for t in range(11,20,2):
  s=math.sqrt(19.3**2-t*t)
  B(cx+t/2**.5,cy+t/2**.5,.236,.055,2*s,.012,'bluestone',pi/4)
 for t in range(-15,16,2):
  end=math.sqrt(19.32**2-t*t);x0=10.61
  if end>x0:
   p=(end+x0)/2
   B(cx+(p-t)/2**.5,cy+(p+t)/2**.5,.237,end-x0,.062,.013,'bluestone',pi/4)
 for t in [-7.8,-2.6,2.6,7.8]:
  x=cx+(8.2-t)/2**.5;y=cy+(8.2+t)/2**.5
  B(x,y,.163,4.57,1.69,.143,'sill',pi/4)
  B(x,y,.305,4.39,1.51,.26,'boxwood',pi/4)
  for j in range(5):bush(o,x+.62*(j-2),y+.62*(j-2),.49,.72,.28,'olive')
  bloom(o,x-1.31,y-1.31,.72,.73,'peony' if t<0 else 'flowerWhite')
  bloom(o,x-.53,y-.53,.73,.71,'flowerWhite' if t<0 else 'peony')
 exits=[(pi/2,118,171.6),(-.77,144.75,119.4),(-2.47,85.75,119.4)]
 for a,endX,endY in exits:
  def branch(u,v):
   x,y=polar(20.98,a);w=(v-.5)*2.79
   return here(x+(endX-x)*u-w*sin(a),y+(endY-y)*u+w*cos(a)*(1-u),.218)
  skin(o,branch,60,6,'pave')
  for i in (-1,1):
   skin(o,lambda u,v:branch(u,(.5+i*(.48+.035*v))),60,1,'bluestone')
 # Flowing burgundy / yellow-green borders, leaving gaps for the paths.
 def pathclear(x,y):
  return all(abs((x-cx)*sin(a)-(y-cy)*cos(a))>3.12 or (x-cx)*cos(a)+(y-cy)*sin(a)<17 for a,_,_ in exits)
 for j in range(238):
  a=j*2*pi/238
  r=(abs(cos(a)/30.8)**6+abs(sin(a)/25.3)**6)**(-1/6)+.94*sin(13*a)+.46*cos(23*a)
  x,y=polar(r,a)
  if not pathclear(x,y):continue
  bush(o,x,y,.146+grade(x,y),.93,.74+.16*sin(a*8),'wine')
  if sin(a*9)>.03:
   x,y=polar(r-1.39,a)
   if pathclear(x,y):bush(o,x,y,.16+grade(x,y),.77,.57,'chartreuse')
 for x,y in [(94,126),(139.7,167.6),(93,163.8)]:
  for j in range(39):
   a=j*.246;r=3.46-j*.076
   xx=x+cos(a)*r;yy=y+sin(a)*r
   if pathclear(xx,yy):bush(o,xx,yy,.162+grade(xx,yy),.58,.62,'wine' if j<26 else 'chartreuse')
 plant_ring(o)
 for x,y in [(146,153),(145,141),(142,149),(132,169),(142,157),(146,132),(129,131),(95,164)]:
  tree(x,y,rr(.69,1.04))
 for x,y in [(90,139),(93,149),(131,148),(105,156),(122,134),(111,137),(142,134)]:
  bush(o,x,y,.16,rr(.63,1.12),rr(.77,1.32),'boxwood')
 for j in range(14):
  x=88+j*3.9
  if abs(x-118)>3:bush(o,x,172.47,.17,.93,.65,'boxwood')
 for x,y in [(92.52,131.1),(94.22,135.23),(104.1,165.3),(139.91,150.5)]:
  for j in range(6):
   a=j*pi/3
   bush(o,x+.83*cos(a),y+.76*sin(a),.19,.63,rr(.59,.87),'vine')
 # The lawn crowns inside the loop. The tiled crescent stays level.
 for i in range(surface,len(o.v)):
  x,y,z=o.v[i]
  bump=mound(x,y) if z>.24 or z<.191 else 0
  o.v[i]=(x,y,z+bank(x,y)-grade(x,y)+bump)
 for t in list(green.objects)[treeCount:]:
  x,y,z=t.location
  if 83.5<x<151 and 117<y<174:t.location.z=z+bank(x,y)+mound(x,y)
 o.finish(note='环园抬高，两侧六级小台阶，草坪中央微凸。')
 # Pergola: twin ranks of tapered stone bases, lintels, cross slats and vines.
 o=Model('G02a 弧形石廊与花架',green);B=o.box
 low=-.088;high=pi/2+.088
 for r in [17.68,21.23]:
  band(o,(cx,cy),r,.39,3.69,.36,low-.047,high+.047,'pergola')
  band(o,(cx,cy),r,.58,4.03,.096,low-.047,high+.047,'sill')
 for i in range(11):
  a=low+(high-low)*i/10
  for r in (17.68,21.23):
   x,y=polar(r,a)
   for z,w,h,m in [(.18,.64,.21,'bluestone'),(.39,.49,.28,'sill'),(.67,.314,2.78,'pergola'),(3.45,.52,.24,'sill')]:
    B(x,y,z,w,w,h,m,a)
  if i<10 and i not in (2,7,9):
   mid=a+(high-low)/20;x,y=polar(21.06,mid)
   for d in (-.18,0,.18):B(*polar(21+d,mid),.69,.157,2.93,.113,'grain',mid)
   for d in (-.045,.045):B(*polar(21.06,mid+d),.21,.39,.124,.48,'frame',mid)
 for i in range(49):
  a=low-.034+(high-low+.068)*i/48
  B(*polar(19.46,a),4.126,4.95,.135,.206,'pergola',a)
  for j in range(4):
   if random.random()<.23:continue
   x,y=polar(17.71+j*1.14+rr(-.32,.32),a)
   bush(o,x,y,4.17,rr(.55,.97),rr(.29,.8),random.choice(['boxwood','vine','olive']))
  if i%3==0:
   x,y=polar(21.73,a);bush(o,x,y,3.59,.49,.91,'vine')
 o.loc=(0,0,.83)
 o.finish()
ring()
