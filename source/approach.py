# South court, grass islands and campus entry. Positive Y faces the school.
def bush(o,x,y,z,r,h,col):
 rings=9
 points=[(x+cos(i*2*pi/rings)*r*s,y+sin(i*2*pi/rings)*r*s,z+hh*h) for hh,s in [(0,.71),(.48,1),(.83,.76),(1,.36)] for i in range(rings)]
 faces=[(j*rings+i,j*rings+(i+1)%rings,(j+1)*rings+(i+1)%rings,(j+1)*rings+i) for j in range(3) for i in range(rings)]+[tuple(range(3*rings,4*rings))]
 o.add(points,faces,col)
def globe(o,x,y,z,r,material='lamp'):
 bm=bmesh.new();bmesh.ops.create_icosphere(bm,subdivisions=2,radius=r);bm.verts.index_update()
 o.add([(x+v.co.x,y+v.co.y,z+v.co.z) for v in bm.verts],[tuple(v.index for v in f.verts)for f in bm.faces],material)
 bm.free()
def chandelier(o,x,y):
 for z,r,h in [(.07,.36,.24),(.31,.245,.5),(.81,.12,3.4),(3.76,.21,.18),(4.16,.15,.62)]:o.cyl(x,y,z,r,h,'bronze',12)
 for i in range(6):
  a=i*pi/3
  X=x+.61*cos(a);Y=y+.61*sin(a)
  o.line(x,y,X,Y,3.81,.083,'bronze',.09)
  o.cyl(X,Y,3.86,.071,.38,'bronze',10)
  globe(o,X,Y,4.31,.19)
 globe(o,x,y,4.89,.244)
def boards(o,x,y):
 B=o.box
 for d in (-1,1):
  B(x+d*7.51,y,.26,.29,.42,3.11,'red')
  B(x+d*3.61,y,.4,.18,.26,2.82,'mahogany')
 B(x,y,1.08,15.42,.38,2.04,'mahogany')
 for j in (-1,0,1):
  u=x+j*4.94
  for side in (-1,1):
   B(u,y+side*.204,1.29,4.58,.055,1.58,'chalk')
   B(u,y+side*.25,2.63,4.54,.052,.23,'red')
   for a in range(5):
    B(u-1.71+a*.842,y+side*.247,2.03,.71,.034,.48,['slate','aqua','rose','blue','olive'][(j+a)%5])
    for k in range(4):B(u-1.71+a*.842,y+side*.25,1.53+.093*k,.68,.048,.031,'steel')
 for i in range(32):
  t=i*.5-8
  h=3.09+.146*cos(t*.72)
  B(x+t,y,h,.53,1,.18,'red')
  B(x+t,y,h-.065,.53,.88,.074,'golden')
# The plaza has a straight northern chord and a sweeping southern arc.
o=Model('R02 红旗广场 · 弧形铺地与双侧五级阔阶',road);B=o.box
B(5,28.46,.011,134,42.08,.055,'terrace')
arc=[(35.8*cos(pi+i*pi/112),49.5+29.5*sin(pi+i*pi/112)) for i in range(113)]
o.extr(arc,.067,.044,'plaza')
for x in range(-35,36,5):
 h=29.5*math.sqrt(1-(x/35.8)**2)
 B(x,49.5-h/2,.112,.158,h,.011,'joint')
for y in range(24,50,5):
 w=71.6*math.sqrt(1-((y-49.5)/29.5)**2)
 B(0,y,.113,w,.158,.011,'joint')
for a,c in zip(arc,arc[1:]):o.line(*a,*c,.084,.32,'joint',.041)
B(0,17.12,.068,14.4,7.6,.016,'plaza')
for y in (15.25,18.7):
 B(0,y,.084,4.06,2.67,.15,'limestone')
 B(0,y,.234,3.84,2.46,.12,'lawn')
for d in [-1,1]:
 # Coordinates along and across the splayed flights. The last landing
 # runs under the curved edge of the square. Each riser is a solid face.
 def polygon(pts,z,h,m):o.extr([(d*x,y) for x,y in pts],z,h,m)
 def tread(t,f):
  v=f*(7.45-.12*t)
  return (43.1-1.24*t+v,7.42+t+1.24*v)
 def landing(p):
  if d<0:p=p[::-1]
  o.add([(d*x,y,z) for lev in (0,1) for x,y,h in p for z in [h if lev else .028]],
   [(0,1,4,3),(1,2,5,4),(2,0,3,5),(3,4,5),(2,1,0) ],'pave')
 # The kerb meets the full crossfall of the gate road.
 high=1.104-1.026*8.6/26
 A=(*tread(0,0),high);C=(60.5,7.42,.078);P=(*tread(0,1),high)
 landing([A,C,P])
 D=(60.5,P[1],.078)
 landing([P,C,D])
 limits=[0,3.6,6.94,10,12.78,15.28,18.45]
 for i,(a,b1) in enumerate(zip(limits,limits[1:])):
  z=high-(high-.093)*i/5
  polygon([tread(a,0),tread(a,1),tread(b1,1),tread(b1,0)],.027,z-.027,'pave')
  if i==5:continue
  # Solid cut stone nosing and an inset darker riser face.
  polygon([tread(b1-.11,0),tread(b1-.11,1),tread(b1+.008,1),tread(b1+.008,0)],z-.042,.046,'limestone')
  polygon([tread(b1-.02,0),tread(b1-.02,1),tread(b1+.002,1),tread(b1+.002,0)],z-.135,.094,'bluestone')
  for f in (0,1):
   x0,y0=tread(a,f);x1,y1=tread(b1,f)
   o.line(x0*d,y0,x1*d,y1,z-.021,.18,'grey',.056)
 # Paired lawns and exhibition cases. The southern bank meets the upper street.
 def zbank(y):return .265+.91*max(0,min(1,(14-y)/6.58))
 def border(x,y,X,Y,w,h,m):
  n=math.ceil(hypot(X-x,Y-y)/.56)
  for j in range(n):
   u=(j+.5)/n;v=y+(Y-y)*u
   B(d*(x+(X-x)*u),v,zbank(v)-.062,hypot(X-x,Y-y)/n+.022,w,h+.065,m,d*math.atan2(Y-y,X-x))
 for a,b1 in [(7.42,14),(14,19.75)]:
  def end(y):return 43.1-(y-7.42)*1.24
  p=[(7.3,a),(end(a),a),(end(b1),b1),(7.3,b1)]
  if d<0:p=p[::-1]
  o.add([(x*d,y,z) for lev in (0,1) for x,y in p for z in [zbank(y) if lev else .052]],
   [(4,5,6,7),(3,2,1,0)]+[(j,(j+1)%4,(j+1)%4+4,j+4) for j in range(4)],'park')
  border(7.32,a,7.32,b1,.29,.16,'edge')
 polygon([(7.3,19.75),(end(19.75),19.75),(end(25.42),25.42),(16,22.7),(7.3,20.23)],.067,.198,'park')
 border(end(25.42),25.42,7.3,20.23,.31,.16,'edge')
 # Both lawns meet the actual edges of the stair fan. At the outer edge
 # the turf rolls down to the old stone-bordered beds and the curved plaza.
 def rim(t):
  return .093+.209+(high-.093)*max(0,1-t/15.28)
 def bank(t,outer):
  if outer:
   x,y=tread(t,1) if t>=0 else (50.55-1.36*t,16.658)
   far=49.5-29.5*math.sqrt(1-(x/35.8)**2) if x<31.9 else max(16.74,60.92-.77*x)
   h=rim(t) if t>=0 else high+.209-(high-.078)*(x-50.55)/9.95
   return ((x,y,h),(x,max(y+.06,far),.185 if x>=31.9 else .238))
  x,y=tread(t,0)
  return ((x,y,max(rim(t),zbank(y)+.04)),(x-1.83,y,zbank(y)-.008))
 def turf(outer,a,b1):
  n=math.ceil((b1-a)*2)
  for i in range(n):
   ta=a+(b1-a)*i/n;tb=a+(b1-a)*(i+1)/n
   p,q=bank(ta,outer);r,s1=bank(tb,outer)
   verts=[p,r,s1,q]
   if (d>0)==outer:verts=verts[::-1]
   o.add([(x*d,y,z if k else .025) for k in (0,1) for x,y,z in verts],
    [(4,5,6),(4,6,7),(3,2,1,0)]+[(j,(j+1)%4,(j+1)%4+4,j+4) for j in range(4)],'park' if not outer else 'lawn')
   if ta>=0:
    x,y,h=p;X,Y,H=r
    # Low, continuous clipped hedge immediately outside the stone edging.
    k=.188 if outer else -.188
    o.line(d*(x+k),y,d*(X+k),Y,min(h,H)-.084,.34,'edge',.205+abs(h-H)*.5)
 for a,b1 in [((50.55-60.32)/1.36,0),(0,(50.55-31.9)/1.36),((50.55-31.9)/1.36,16.71)]:
  turf(True,a,b1)
 turf(False,0,18)
 for j in range(59):
  x=9.3+j*.527;y=9.84+.52*sin(j*.375)
  bush(o,d*x,y,zbank(y)-.119,.36,.31,'hedge')
 for x in range(12,36,4):
  bush(o,d*x,12.4,zbank(12.4)-.1,.67,.39,'edge')
 for j in range(34):
  bush(o,d*(10+j*.52),18+.38*cos(j*.31),.23,.53,.47,'wine' if 8<j<26 else 'hedge')
 boards(o,d*20.55,16.16)
 # Continuous turf under the clipped corners, up to the existing bed borders.
 polygon([(31.8,35.8),(31.8,33.54),(54.1,16.7),(60.32,16.7),(60.32,21),(40.3,36.3)],.064,.113,'park')
 # Three nested pale stone borders with clipped corners, and triangular lawns.
 polygon([(31.9,34.7),(38.1,30.1),(45,48.46),(36.21,48.46),(34.93,41)],.067,.175,'park')
 for a,b1 in zip([(31.9,34.7),(38.1,30.1),(45,48.46),(36.21,48.46),(34.93,41)],[(38.1,30.1),(45,48.46),(36.21,48.46),(34.93,41),(31.9,34.7)]):
  o.line(d*a[0],a[1],d*b1[0],b1[1],.197,.36,'hedge',.29)
 for i in range(3):
  left=38.8+7.11*i;bottom=30.32-5.48*i;top=48.45-i*3.85
  right=60.32-7.11*(2-i);rise=5.78 if i==0 else 0
  pts=[(left,bottom),(right-1.32,max(16.74,bottom-4.28)),(right,max(16.83,bottom-3.78)),(right,top),(left+rise,top)]
  polygon(pts,.067,.126,'limestone')
  c=sum(a for a,b1 in pts)/5;v=sum(b1 for a,b1 in pts)/5
  polygon([(c+(a-c)*.946,v+(b1-v)*.979) for a,b1 in pts],.193,.045,'lawn' if i!=1 else 'carpet')
  for j in range(3):
   bush(o,d*(right-1.95),bottom-.9+5.18*j,.21,.96-.1*i,.64,'hedge')
 for j in range(2):
  left=46.07+7.11*j;top=48.45-j*3.85
  B(d*(left+60.33)/2,top-1.88,.068,60.33-left,3.73,.125,'limestone')
  B(d*(left+60.33)/2,top-1.88,.193,60-left,3.45,.078,'park')
 for x,y,r in [(10.38,12.5,.93),(23.6,21.2,.71),(37.2,11.2,.56),(50.4,32,.63),(58.76,45.63,.57)]:
  tree(x*d,y,r);green.objects[-1].location.z=zbank(y)-.05 if x<40 else .08 if x<44 else .216
for y in range(14,49,6):B(76,y,.074,.108,3.68,.009,'golden')

# Flagstaff with faceted white stone steps
for i in range(4):
 B(0,45.9,.13+.119*i,4.1-i*.57,3.6-i*.54,.119,'limestone')
o.cyl(0,45.9,.52,.098,14.18,'steel')
globe(o,0,45.9,14.74,.122,'steel')
o.finish()
o=Model('F02 南门 · 警卫室、伸缩门及校外路口',sign);B=o.box
B(0,-15,-.18,169,21,.242,'walk');B(0,-2,.021,32,7.75,.051,'road')
B(110,-26,-.17,1200,16,.245,'road')
B(110,-15.12,-.18,1200,5.74,.239,'walk')
for left,right in [(-490,-16),(16,710)]:
 B((left+right)/2,-9.36,-.185,right-left,5.78,.245,'park')
 B((left+right)/2,-17.68,.06,right-left,.61,.086,'grey')
 B((left+right)/2,-11.98,.061,right-left,.36,.071,'sill')
for j in range(46):
 x=-82+j*9.11
 if abs(x)<65:continue
 tree(x,-8.79,.82);green.objects[-1].location.z=.06
B(0,-10,.063,31,14,.014,'walk')
upper=len(o.v)
for d in (-1,1):
 a=15.56*d
 B(a,-3.4,0,1.18,1.62,2.56,'limestone');B(a,-3.4,2.56,1.36,1.82,.18,'steel')
 x=20*d
 B(x,-1.5,.025,7.22,5.2,3.12,'cream')
 for k in (-1,1):
  B(x,-1.5+2.61*k,.89,6.96,.17,1.87,'glass')
  B(x,-1.5+2.73*k,.81,7.19,.28,.14,'chalk')
  for u in range(-3,4):B(x+u,-1.5+2.72*k,.91,.083,.14,1.93,'limestone')
  B(x+3.61*k,-1.5,.92,.16,4.9,1.83,'greenGlass')
  for v in (-2,-1,0,1,2):B(x+3.72*k,-1.5+v,.94,.15,.09,1.86,'chalk')
 B(x,-1.5,3.12,7.95,5.83,.24,'chalk')
 verts=[(x+i,-1.5+j,3.36) for i,j in [(-4,-3),(4,-3),(4,3),(-4,3)]]+[(x-2,-1.5,4.52),(x+2,-1.5,4.52)]
 o.add(verts,[(0,1,5,4),(1,2,5),(2,3,4,5),(3,0,4)],'tileRed')
 B(x,-1.5,4.49,4.38,.18,.17,'mahogany')
 for j in range(1,11):
  for k in (-1,1):B(x,-1.5+k*.275*j,4.51-j*.107,4+j*.36,.089,.065,'tileRed')
 o.cyl(d*14,-3.6,.1,.068,6,'steel')
 B(d*14,-3.15,6,.68,1.31,.12,'steel')
 for x in row(25,61,7):
  B(d*x,-3.95,.81,4.57,.3,1.11,'frame')
  for sgn in (-1,1):B(d*x+sgn*1.85,-3.95,-1.04,.096,.098,2,'frame')
  B(d*x,-4.15,.91,4.32,.13,.92,'chalk')
  tree(d*x,-7,.73)
 for u in range(8):
  xx=d*(6.28+u*.62)
  B(xx,-10.6,.081,.26,.28,.84,'golden')
  for z in (.28,.64):B(xx,-10.6,z,.27,.29,.117,'black')

B(110,-26,.079,1200,.19,.014,'golden')
for y in (-30,-22):
 for x in range(-490,710,7):B(x,y,.079,3.72,.125,.012,'chalk')
# Offset pedestrian wicket and folding steel lattice
for u in range(24):
 x=-5.5+.82*u
 for a in (0,.41):B(x+a,-3.57,.18,.084,.16,1.42,'frame')
 for t in (-1,1):
  o.add([(x+a,-3.72,z+e) for a,z in [(0,.8+.59*t),(.82,.8-.59*t)]for e in (-.05,.05)],[(0,2,3,1)],'steel')
 o.cyl(x,-3.63,.09,.107,.19,'black',8)
B(4.23,-3.57,1.56,19.94,.24,.09,'steel')
B(-5.8,-3.61,0,.82,.66,1.94,'black')
for x in [-14.3,-11.84,-8.73,-6.69]:
 B(x,-3.44,.08,.52,.71,1.2,'steel');B(x,-3.44,1.29,.57,.78,.17,'red')
B(11,-8.5,.08,4.37,3.55,2.67,'grey');B(11,-8.5,2.75,4.79,3.84,.25,'blue')
B(11,-10.35,1.06,3.89,.2,1.24,'glass')
for d in [-1,1]:
 for x in range(9):tree(d*(21+5*x),-16,rr(.78,1))
o.v[upper:]=[(x,y,z+(1.05 if y>-5 else 0)) for x,y,z in o.v[upper:]]
o.finish()
