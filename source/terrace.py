"""Raised multi-sport deck south of the oval. All coordinates in metres."""
mat('courtFaded','c5b6a2')
mat('courtClaret','aa5751')
mat('netting','5c615e')
mat('seatBlue','68b1d3')
mat('seatSand','e1c681')
def upperGround():
 o=Model('S04 球场高台与看台式踏步',sport);B=o.box
 B(235.5,42.5,.009,133,67,2.147,'courtClaret')
 # Field apron. The rail openings remain, but each colour runs to the next.
 B((197.2+302)/2,86,.025,302-197.2,9,.15,'trackEdge')
 gaps=[204,229,254,279,296]
 # West to east, split only the western quarter of the blue bay by the WC.
 for left,right,count,paint in [(194,196.5,12,'seatBlue'),(196.5,204,6,'seatBlue'),
   (204,229,6,'seatSand'),(229,254,6,'seatBlue'),(254,279,6,'pool'),
   (279,296,6,'seatSand'),(296,302,6,'pool')]:
  tread=5.52/count
  for i in range(count):
   top=.175+(i+1)*1.98/count
   B((left+right)/2,81.52-(i+.5)*tread,.028,right-left,tread,top-.028,paint)
 for i in range(len(gaps)):
  a=([197.2]+gaps)[i]+(2 if i else 0);d=gaps[i]-2
  for z in (.33,1.15):B((a+d)/2,83.12,z,d-a,.074,.067,'chalk')
  for x in row(a,d,round((d-a)*4)):B(x,83.12,.175,.039,.052,1,'chalk')
 for x in row(169,302,36):
  if x<195 or min(abs(x-p) for p in gaps)<2.16:continue
  tree(x,75.26,1)
  t=green.objects[-1];t.location.z=2.18;t.scale=(.78,.78,1.42)
 for u in (175,207,242,274,299):
  for y in (10.1,74.86):
   o.cyl(u,y,2.16,.107,8.4,'steel',10)
   B(u,y,10.46,1.82,.21,.48,'frame')
   B(u,y,10.4,1.66,.315,.31,'entryLamp')
 for a,b in [(169,302)]:
  for x in row(a,b,46):B(x,9.08,2.15,.064,.097,3.33,'frame')
  for j in range(11):B(235.5,9.09,2.4+j*.3,133,.04,.024,'netting')
 for x in (301.92,):
  for y0,y1 in [(9,76)]:
   if x>300 and y0>9:y0-=4.6
   for y in row(y0,y1,round((y1-y0)/2.8)):B(x,y,2.14,.081,.07,1.27,'frame')
   for h in [2.64,3.34]:B(x,(y0+y1)/2,h,.08,y1-y0,.07,'frame')
 o.finish()
 for i in range(5):
  for j in range(2):
   x=224.2+i*17.18;y=26.5+32*j
   court('S05 篮球场 %02d'%(2*i+j+1),x,y)
   ob=sport.objects[-1];ob.location.z=2.01
   if i>=2 or not j:ob.data.materials[ob.data.materials.find('mint')]=mats['courtFaded' if j else 'courtClaret']
   o=Model('S05a 篮架 '+str(i)+str(j),sport,x,y,2.01);B=o.box
   for d in [-1,1]:
    B(0,14.82*d,.21,1.22,.94,.42,'frame')
    for sign_ in [-1,1]:
     beam(o,(sign_*.46,14.84*d,.52),(0,14.6*d,3.48),.055,'steel')
     beam(o,(0,14.6*d,3.74),(sign_*.88,12.8*d,4.16),.042,'steel')
     B(sign_*.91,12.8*d,3.11,.058,.11,1.09,'frame')
    for z in [3.11,4.2]:B(0,12.8*d,z,1.88,.102,.052,'frame')
    for k in range(10):
     a=k*pi/5
     beam(o,(.254*cos(a),12.43*d+.254*sin(a),3.246),(.145*cos(a+.52),12.43*d+.145*sin(a+.52),2.883),.014,'white')
   o.finish()
 # South row then north row. Long sides run north/south.
 for j,y in enumerate((26.5,58.5)):
  for i,x in enumerate((184,196,208)):
   o=Model('S06 羽毛球场 %02d'%(3*j+i+1),sport,x,y,2.158);B=o.box
   # Enlarge the ground markings only. The net height stays unchanged.
   scale=1.5
   w=3.05*scale;length=6.7*scale;post=w+.16
   B(0,0,0,2*w,2*length,.029,'tileRed')
   for d in (-1,1):
    for v in (w,2.59*scale):B(d*v,0,.032,.064,2*length+.064,.008,'sill')
    for u in (length,5.94*scale,1.98*scale):B(0,u*d,.032,2*w+.01,.064,.008,'sill')
    B(0,4.34*scale*d,.034,.064,4.72*scale,.008,'sill')
    B(d*post,0,.01,.41,.38,.16,'hedge')
    o.cyl(d*post,0,.12,.042,1.44,'frame',8)
   for k in range(10):B(0,0,.83+k*.076,2*post,.014,.012,'netting')
   for k in range(-52,53):B(k*.09,0,.83,.011,.013,.72,'netting')
   B(0,0,1.536,2*post+.02,.038,.043,'sill')
   o.finish()
 # A continuous band of sandy earth runs from the west fence to the courts.
 mat('sandSoil','bd996b')
 o=Model('S06a 西侧六株行道树与沙土带',sport);B=o.box
 B(173.5,42.5,2.156,9,66.8,.026,'sandSoil')
 for i,y in enumerate((16,26,36,46,56,66)):
  tree(174,y,1.04,[1,3,0,2,1,3][i])
  green.objects[-1].location.z=2.182
 o.finish()
 # Blue sheet-metal hut immediately south of the WC, facing the NW court.
 mat('hutBlue','2078b8')
 mat('hutTrim','5bb6e1')
 o=Model('S10 羽毛球场蓝色小屋',sport,184,73.18,2.156);B=o.box
 B(0,0,0,8.92,3.94,.124,'grey')
 B(0,0,.12,8.68,3.7,2.45,'hutBlue')
 for d in (-1,1):
  for j in range(19):B(d*4.353,(j-9)*.198,.14,.026,.036,2.42,'hutTrim')
  for j in (-1,1):B(d*4.33,j*1.85,.11,.082,.089,2.48,'silver')
  o.add([(d*4.34,-1.85,2.57),(d*4.34,1.85,2.57),(d*4.34,0,3.07)],
   [(0,1,2) if d>0 else (2,1,0)],'chalk')
  r=math.atan(.5/1.85)
  def roofPoint(v,z):return (v*cos(r),3.07-abs(v)*sin(r)+z)
  def roofSheet(x,w,z,h,m):
   p=[(x+e*w/2,*roofPoint(v*d,b_)) for b_ in (z,z+h) for e,v in [(-1,0),(1,0),(1,2.19),(-1,2.19)]]
   faces=[(0,3,2,1),(4,5,6,7),(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7)]
   o.add(p,faces if d>0 else [f[::-1] for f in faces],m)
  roofSheet(0,9.13,0,.087,'tileRed')
  for k in range(-22,23):roofSheet(.2*k,.036,.087,.03,'terracotta')
 B(0,0,3.15,9.16,.13,.07,'silver')
 B(-2.92,-1.88,.12,1.23,.095,2.16,'chalk')
 B(-2.92,-1.94,.13,1.11,.04,2.08,'blue')
 B(-2.54,-1.975,1.06,.066,.04,.175,'steel')
 for x in (-.28,2.63):
  B(x,-1.88,1.12,1.62,.106,1.08,'chalk')
  B(x,-1.94,1.18,1.49,.056,.96,'glass')
  B(x,-1.98,1.18,.061,.034,.96,'silver')
  B(x,-1.98,1.69,1.54,.034,.053,'silver')
 for x in (-1.74,1.18):B(x,-1.862,.12,.043,.045,2.45,'hutTrim')
 o.finish()
upperGround()

def far_stands():
 o=Model('S07 东侧直道看台和跳远区',sport);B=o.box
 for j in range(9):
  y=109+j*16
  for k in range(5):
   B(297.31+k*.91,y,.11,.916,15.99,.32*(k+1),'seatSand' if j%3==1 else 'seatBlue' if j%3==0 else 'chalk')
  for z in (.45,1.15):B(296.56,y,z,.065,16,.065,'chalk')
  for i in range(50):B(296.56,y-8+i*.32,.13,.04,.041,1.04,'chalk')
 for i in range(3):
  x=198.92+i*1.26
  B(x,181,.192,1.19,64,.05,'tartan')
  B(294.33-i*1.29,180,.19,1.18,84,.045,'tartan')
 for y in (134,226):
  B(293.02,y,.194,4.04,7.44,.07,'sand')
 o.finish()
far_stands()


def west_corner():
 # The south stand terminates against the east gable. North is +Y.
 o=Model('S08 卫生间与北侧柏油地',sport);B=o.box
 B(181.5,102.095,.018,25,41.15,.142,'road')
 B(195.6,102.095,.018,3.2,41.15,.142,'road')
 B(181.5,78.76,.03,25,5.52,3.91,'plaster')
 B(181.5,78.76,3.93,25.12,5.65,.37,'terracotta')
 B(181.5,78.76,4.29,25.22,5.74,.14,'sill')
 B(181.5,78.76,4.43,24.94,5.51,.055,'charcoal')
 B(181.5,78.76,4.48,23.44,2.7,1.19,'cream')
 B(181.5,78.76,5.67,23.91,3.04,.142,'steel')
 B(181.5,78.76,5.812,23.92,3.05,.054,'charcoal')
 for d in (-1,1):
  for i in range(12):
   x=170.94+i*1.92
   for y,z,h in [(2.78,2.74,.93),(1.37,4.62,.91)]:
    B(x,78.76+d*y,z,1.68,.077,h,'smoke')
    B(x,78.76+d*(y+.047),z,.047,.058,h,'steel')
    B(x,78.76+d*(y+.047),z-.059,1.76,.13,.07,'sill')
  for x in [169.21,175.48,187.52,193.79]:B(x,78.76+d*2.79,.16,.25,.16,3.77,'cream')
 for x in (173,190):
  B(x,81.56,.16,1.48,.15,2.42,'slate')
  B(x,81.65,.19,1.33,.046,2.3,'steel')
  B(x+.48,81.693,1,.045,.052,.41,'sill')
  B(x,81.82,2.53,2.24,.65,.115,'sill')
 B(181.5,82.12,.15,24.98,1.2,.057,'grey')
 for x in (173,179,185,191):
  B(x,89.45,.161,1.18,.52,.017,'grey')
  for j in range(7):B(x-.49+j*.16,89.45,.178,.06,.4,.008,'frame')
 o.finish()
 o=Model('S09 球场西围栏与环园南路开口',sport);B=o.box
 # Uprights, two rails and narrow vertical pickets use the same profile on both grounds.
 def fence(fixed,a,end,z,h,across=False,shared_end=False):
  def part(u,v,w,depth,height):
   if across:B(u,fixed,v,w,depth,height,'chalk')
   else:B(fixed,u,v,depth,w,height,'chalk')
  n=math.ceil((end-a)/2.55)
  for i in range(n+1-int(shared_end)):part(a+i*(end-a)/n,z,.118,.118,h+.104)
  for k in (.21,h-.18):part((a+end)/2,z+k,end-a,.066,.074)
  for u in row(a,end,round((end-a)/.155)):part(u,z+.086,.035,.032,h-.086)
 # Set post tops from the raised soil. The outer pavement is 2.11 m lower.
 west_base=.07
 court_level=2.182
 west_top=court_level+2.70
 fence(168.99,9,76,west_base,west_top-west_base-.104)
 B(168.99,42.5,court_level+.21,.066,67,.074,'chalk')
 for a,b_,z,h in [(76,81.52,.07,2.13),(81.52,107.23,.1,2.1),(116.71,122.88,.1,2.1)]:
  fence(168.99,a,b_,z,h)
 for y in (107.23,116.71):
  B(168.99,y,.078,.26,.26,2.26,'cream')
  B(168.99,y,2.33,.316,.316,.104,'steel')
 # A single road-width opening. Turn the north end into the first planter.
 for z in [.38,1.18]:B(196.78,124.18,z,.92,.083,.07,'chalk')
 for x in row(196.35,197.2,4):B(x,124.18,.151,.046,.049,1.08,'chalk')
 for a,b_ in ((83.12,107.34),(116.6,124.18)):
  for y in (a,b_):B(197.2,y,.151,.086,.086,1.1,'chalk')
  for z in [.38,1.18]:B(197.2,(a+b_)/2,z,.083,b_-a,.07,'chalk')
  for y in row(a,b_,round((b_-a)*4)):B(197.2,y,.151,.046,.049,1.08,'chalk')
 o.finish()
 o=Model('S11 操场北缘高栅栏',sport);B=o.box
 # Inside the outer edge of the green apron by half a post. Share corner posts.
 fence(270.60,197.26,301.20,.18,3.53,across=True)
 for x,start in ((197.26,236.96),(301.20,245.06)):
  fence(x,start,270.60,.18,3.53,shared_end=True)
 o.finish()
west_corner()
