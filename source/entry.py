def schoolEntry():
 o=Model('B01c 教学楼 · 弧形门厅',arch);B=o.box
 # Curved two-storey wall. No signboard rectangles on the stone returns.
 for d in (-1,1):
  B(d*15.54,64.03,.04,4.22,7.08,9.11,'pinkGranite')
  B(d*15.54,64.03,9.15,4.26,7.12,.13,'silver')
  B(d*15.54,60.17,.032,4.61,1.41,.054,'rose')
  for u in (4.58,7.31):
   o.cyl(d*u,62.94,1.52,.353,3.88,'mahogany')
   for z in (1.575,5.13):o.cyl(d*u,62.94,z,.392,.123,'bronze')
 def face(x):return 66.14-.027*x*x
 for i in range(48):
  l=-13.55+i*27.1/48;r=l+27.1/48
  for z,h,m in [(.05,1.77,'pinkGranite'),(1.82,2.52,'greenGlass'),(4.34,1.51,'pinkGranite'),(5.85,1.65,'greenGlass'),(7.5,1.67,'pinkGranite'),(9.17,.119,'silver')]:
   if abs((l+r)*.5)<7.71 and z<5.8:continue
   o.extr([(l,face(l)),(r,face(r)),(r,face(r)+1.5),(l,face(l)+1.5)],z,h,m)
  if i%2==0:
   B(l,face(l)-.042,5.85,.067,.129,1.65,'silver')
   if abs(l)>7.6:B(l,face(l)-.044,1.82,.078,.15,2.52,'silver')
  if abs((l+r)*.5)>7.71:o.line(l,face(l),r,face(r),3.61,.13,'steel',.055)
 for j,c in enumerate('教学楼'):
  u=6*(j-1)
  ob=txt('B01 门厅 '+c,c,u,face(u)-.133,8.31,1.14,1.16,'signInk')
  ob.rotation_euler.z=-math.atan(.054*u)
 B(0,66.12,1.47,15.84,.74,4.42,'granite')
 for k in [-1,1]:
  a=k*2.08
  for i in range(4):
   u=a+(i-1.5)*.835
   B(u,65.682,1.57,.834,.151,3.57,'glass')
   for e in (-1,1):B(u+.393*e,65.573,1.59,.054,.069,3.55,'silver')
   for z in (1.59,2.41,4.41,5.079):B(u,65.569,z,.837,.081,.078,'silver')
   B(u+.297*(-1)**i,65.491,2.48,.043,.118,.63,'bronze')
  B(5.31*k,65.696,2.5,.65,.11,1.27,'mahogany' if k<0 else 'blue')
 def canopy(scale):
  return [(x,62.6+d*(3.44-.029*x*x)*scale) for d in (-1,1) for x in [(-10.76+j*.43)*-d for j in range(51)]]
 o.extr(canopy(1),5.13,.93,'silver')
 o.extr(canopy(.94),6.067,.062,'sea')
 for u in row(-10.4,10.4,28):
  w=3.44-.029*u*u
  B(u,62.6,6.124,.063,1.89*w,.061,'silver')
  B(u,62.6-w,5.15,.023,.054,.89,'eave')
 for v in row(-3.2,3.2,8):B(0,62.6+v,6.129,2*math.sqrt((3.32-abs(v))/.029),.055,.069,'steel')
 # Landing and stair fan meet the ramp at its east end.
 B(1.32,64.48,.06,20.64,4.67,1.51,'granite')
 for j in range(10):
  z=.07+.15*j;depth=.398*(10-j)
  pts=[((9 if i<36 else 10.64)*cos(pi+i*pi/72),62.15+depth*sin(pi+i*pi/72)) for i in range(73)]
  o.extr(pts,z,.15,'granite')
  lip=[(x,y,z+.153) for x,y in pts]+[(x,y+.048,z+.153) for x,y in pts]
  o.add(lip,[(i,i+1,i+74,i+73) for i in range(72)],'sill')
 o.finish()
 # The inner edge follows the west return, wraps its corner, then
 # follows the bowed glazing. The rail is on the open edge only.
 o=Model('B01d 西侧贴墙无障碍坡道',arch);B=o.box
 def ramp(x,outer,z=0,straight=False):
  t=max(0,(x+13.43)/4.43)
  y=58.66+3.49*t if outer else 60.485 if straight else face(x)-.012
  return (x,y,.098+1.472*(x+19.9)/10.9+z)
 for straight,start,end,n in [(True,-19.9,-13.43,18),(False,-13.43,-9,14)]:
  for i in range(n):
   a=start+(end-start)*i/n;c=start+(end-start)*(i+1)/n
   def point(x,e,z=0):return ramp(x,e,z,straight)
   slab=[point(x,e,z) for z in (-.16,0) for x,e in [(a,True),(c,True),(c,False),(a,False)]]
   o.add(slab,[(0,3,2,1),(4,5,6,7),(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7)],'rampDeck')
   beam(o,point(a,True,-.09),point(c,True,-.09),.096,'rampDeck')
   for z in (.51,.89):beam(o,point(a,True,z),point(c,True,z),.031,'brightRail')
   for j in range(2):
    x=a+j*(c-a)/2
    _,y,z=point(x,True)
    o.cyl(x,y,z,.021,.89,'brightRail',8)
   if i%4==0:
    _,y,z=point(a,True)
    if z>.2:o.cyl(a,y,.037,.071,z-.04,'frame',8)
   beam(o,point(a,True,.007),point(a,False,.007),.009,'rose')
 o.cyl(-9,62.15,1.57,.026,.89,'brightRail',8)
 B(-20.59,59.57,.023,1.38,1.82,.074,'rampDeck')
 o.finish(note='沿西端石墙转入弧形窗下，与门厅平台齐平。')
classroom()
atria()
schoolEntry()
