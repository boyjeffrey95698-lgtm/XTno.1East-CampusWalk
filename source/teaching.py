"""Main school. South = -Y, north = +Y. See entranceFloor() for walking surfaces."""
for m,c in dict(porcelainTile='dfe5ed',pinkGranite='d6b9b1',rampDeck='bc414e',brightRail='c5c5c2',
                smoke='384454',recess='242533',eave='939fab',ice='accbd5',panel='ede6d7',
                signInk='aa1027',silver='c3cbd4',granite='a09996',emerald='045c50').items():mat(m,c)
def panelWindow(o,x,y,z,w,h,side):
 B=o.box
 B(x,y,z,w,.17,h,'smoke')
 for t in (-.33,0,.33):B(x+w*t,y+.106*side,z,.048,.067,h,'frame')
 B(x,y+.107*side,z+.67*h,w,.07,.067,'frame')
 B(x,y+.104*side,z-.08,w+.16,.29,.079,'stone')

def classroom():
 o=Model('B01 主教学楼 · 双院与东西两翼',arch);B=o.box
 # The five continuous classroom bands wrap both sides of the open colonnade.
 for side in (-1,1):
  x=side*39
  for face,y in [(-1,65.8),(1,105.15)]:
   B(x,y-face*5.32,3.14,44,10.12,17.44,'cream')
   B(x,y-face*5.32,20.58,44.35,10.63,.23,'roof')
   B(x,y-face*5.34,3.04,44,10.4,.1,'soffit')
   B(x,y-face*2.37,.018,44,5.22,.082,'soffit')
   B(x,y-face*2.26,3.07,44,5.12,.13,'frame')
   for i in range(10):
    u=x-21.56+4.79*i
    B(u,y-.56*face,.08,.52,.6,3.05,'limestone')
    B(u,y-.56*face,.09,.57,.65,.31,'grey')

   for j in range(5):
    z=3.13+j*3.38
    B(x,y,z,44.08,.72,1.36,'porcelainTile')
    B(x,y+.04*face,z-.044,44.1,.71,.066,'eave')
    B(x,y+.03*face,z+1.346,44.11,.73,.075,'silver')
    for i,u in enumerate(row(x-22,x+22,36)):
     B(u,y-.058*face,z+1.4,1.218,.2,1.995,['smoke','glass','ink','smoke','slate','smoke','smoke'][(i+6*j+int(side))%7])
     B(u-.594,y+.114*face,z+1.401,.055 if i%3 else .099,.126,1.98,'frame')
     if (i*7+j*13)%11<3:B(u+.41,y+.055*face,z+1.41,.29,.024,1.37,'soffit')
    B(x,y+.12*face,z+2.795,44,.149,.069,'frame')
    for end in (-1,1):
     B(x+end*21.96,y-.35*face,z+1.4,.13,.98,1.98,'smoke')
   B(x,y,20.02,44.09,.74,1.26,'porcelainTile')
   B(x,y,21.28,44.18,.82,.104,'silver')
   # Inside each courtyard.
   for k in range(5):
    for u in row(x-20,x+20,9):panelWindow(o,u,y-10.41*face,4.12+k*3.38,3.14,1.96,-face)
   for t in [16,59.1]:
    B(t*side,y-6*face,0,4.9,11.1,21.44,'cream')
    B(t*side,y-6*face,21.44,5.06,11.24,.23,'grey')
   for j in range(6):
    for v in (3.7,7.64):
     B(61.61*side,y-face*v,.87+j*3.39,.15,1.31,1.81,'glass')
     B(61.71*side,y-face*v,.87+j*3.39,.065,.065,1.81,'frame')
    panelWindow(o,15.44*side,y-.39*face,.94+j*3.39,2.06,1.76,face)
   if face<0:
    for u in row(x-22,x+22,88):B(u,65.51,.12,.036,.048,.98,'frame')
    for z in [.32,1.08]:B(x,65.51,z,44,.063,.076,'silver')
    B(x,62.7,.055,43.86,2.47,.28,'granite')
    B(x,62.7,.33,43.66,2.32,.8,'hedge')
    for i in range(21):B(x-20+i*2,62.6,1.13,1.98,1.64,.12,'olive' if i%3 else 'edge')
    for j,c in enumerate('团结勤奋' if side<0 else '求实进取'):
     txt('B01 正面题字 '+c,c,x-13.5+9*j,65.32,17.33,1.14,1.05,'signInk')
  B(16*side,85,.04,5,19.21,20.67,'cream')
  B(16*side,85,20.71,5.1,19.31,.18,'roof')
 B(0,85.6,0,28.48,32.76,22.56,'cream')
 B(0,85.6,22.56,28.7,33,.23,'roof')
 vault(o,0,85.6,22.86,14.5,38.86,3.84,'sea')
 for i in range(15):
  y=67.5+2.64*i
  for k in range(24):
   def rib(j):return (7.32*cos(j*pi/24),y,22.88+3.87*sin(j*pi/24))
   beam(o,rib(k),rib(k+1),.066,'frame')
 o.finish()

def atria():
 o=Model('B01a 南门 · 绿玻璃与校名',arch);B=o.box
 for d in (-1,1):
  B(d*10.52,67.94,7.4,7.98,3.86,14.89,'cream')
  for u in (8.09,12.42):
   B(d*u,65.97,8.62,2.18,.32,11.74,'emerald')
   for e in (-1,1):B(d*u+e*1.167,65.82,8.5,.174,.42,11.99,'trim')
   for j in range(1,9):B(d*u,65.777,8.65+j*1.29,2.18,.056,.022,'greenGlass')
  for k in (7.92,9.4):B(k*d,65.962,21.04,1.06,.17,.58,'smoke')
  B(d*6.64,67.42,8.56,.76,3.57,13.97,'limestone')
  o.cyl(d*3.42,66.67,8.27,.213,12.62,'silver')
 B(0,68.75,7.36,13.32,1.23,15.6,'emerald')
 for i in range(-5,6):B(1.166*i,68.089,8.37,.044,.079,14.57,'greenGlass')
 for i in range(12):B(0,68.09,8.54+i*1.18,13.3,.074,.034,'greenGlass')
 band(o,(0,73.5),8.36,1.33,20.68,1.48,1.337*pi,1.663*pi,'silver')
 for i in range(31):
  a=pi*(1.337+i*.326/30)
  B(9.045*cos(a),73.5+9.045*sin(a),20.68,.034,.057,1.49,'eave')
 # Individual white louvers and an open rear support frame.
 for i in range(117):B(-11.6+i*.2,66.28,22.64,.154,.241,3.82,'limestone')
 for z in (22.73,24.5,26.36):B(0,66.49,z,23.51,.16,.138,'steel')
 for x in range(-11,12,2):
  B(x,66.57,22.62,.124,.118,3.79,'steel')
  beam(o,(x,66.58,26.34),(x,70.81,22.7),.067,'steel')
 include('script_sign')
 o.finish()
 o=Model('B01b 北立面 · 拱形玻璃与门廊',arch);B=o.box
 for d in (-1,1):
  B(d*10.37,103.03,.05,7.86,2.28,22.7,'panel')
  for u in (7.33,10.52,13.71):
   B(d*u,104.34,0,.6,.76,22.64,'cream')
  for k in range(5):
   for u in (8.89,12.12):panelWindow(o,d*u,104.19,4.14+k*3.44,1.81,1.98,1)
 B(0,103.66,3.95,13.9,2.84,18.97,'greenGlass')
 vault(o,0,104.6,22.86,14.51,1.04,3.83,'greenGlass')
 for i in range(-5,6):
  x=i*1.24
  B(x,105.15,4.26,.066,.104,18.58+3.78*math.sqrt(1-(x/7.26)**2),'black')
 for j in range(1,12):B(0,105.16,4.27+1.62*j,13.71,.14,.058,'black')
 for j in range(24):
  def top(k):return (7.27*cos(pi*k/24),105.21,22.87+3.84*sin(pi*k/24))
  beam(o,top(j),top(j+1),.121,'frame')
 B(0,103.02,0,14.2,1.31,4.22,'recess')
 B(0,105.48,4.11,16.69,5.15,1.06,'silver')
 B(0,105.48,5.17,16.84,5.27,.13,'frame')
 B(0,105.47,.058,17,5.44,.36,'granite')
 for j in range(3):B(0,108.4-j*.36,.048,17.28,.39,.124*(j+1),'grey')
 for x in (-7,-4.85,4.85,7):o.cyl(x,106.91,.36,.32,3.8,'mahogany')
 for i,c in enumerate('教学楼'):
  ob=txt('B01 北门名称 '+c,c,(1-i)*3.23,108.16,4.65,.862,.81,'signInk');ob.rotation_euler.z=pi
 for j in range(12):
  u=(j-5.5)*1.14
  B(u,103.81,.43,1.1,.17,3.66,'foyer')
  B(u+.554,103.92,.41,.062,.055,3.68,'steel')
  B(u,103.92,3.23,1.16,.06,.09,'silver')
  B(u+.39,103.94,1.31,.054,.086,.51,'steel')
 # Bulletin cases facing the avenue and north square.
 for x in (-17,17):
  for i in (-1,0,1):
   t=x+i*3.25
   B(t,116.25,.9,3.24,.17,1.58,'silver')
   for e in (-1,1):
    B(t+e*1.59,116.25,.078,.077,.15,2.51,'frame')
    B(t,116.35+e*.135,2.3,3.21,.055,.24,'mahogany')
    for j in range(-2,3):
     B(t+j*.594,116.25+e*.109,1.08,.51,.03,.99,['ice','pave','silver','stone'][(i+j)%4])
  B(x,116.25,2.57,9.93,1.04,.13,'silver')
 o.finish()
