"""One sports building, west lobby and track-facing grandstand."""
for k,c in dict(maroon='b25921',redRoof='a4c8da',rib='b1cddf',honey='f4b833',pool='9fe29f',skySeat='77dbee',fern='58824d',metalRail='494e52',terracotta='975a4c',plaster='f3eee4',hallTile='bdb7ab',blueStripe='5279a9',shade='514845').items():mat(k,c)
def centre():
 Y=180
 o=Model('S03 体育中心 · 双面闭门',sport);B=o.box
 B(180,Y,.17,23.93,6.64,3.94,'plaster')
 B(180,Y,.033,24.2,113.92,.141,'hallTile')
 for d in [-1,1]:
  B(180,Y+30.15*d,.174,23.92,53.7,3.94,'plaster')
  B(180,Y+30.15*d,.18,24,53.72,.26,'basalt')
  B(169.7,Y+35.5*d,4.03,3.36,43,3.94,'cream')
  B(169.7,Y+35.5*d,7.91,3.82,43.18,.29,'terracotta')
  B(169.7,Y+35.5*d,8.2,3.91,43.2,.12,'sill')
  B(169.7,Y+35.5*d,8.32,3.5,43.07,.24,'charcoal')
 B(180,Y,4.04,24.25,114.06,.4,'limestone')
 B(169.3,Y,4.25,4.94,29.12,4.45,'cream')
 B(169.3,Y,8.63,5.41,29.36,.35,'sill')
 B(169.3,Y,8.96,5.56,29.42,.14,'terracotta')
 # Four central banks of glass doors.
 for side in (-1,1):
  face=180+12*side
  for d in (-1,1):
   for j in range(2):
    y=Y+d*(5.39+j*4.41)
    B(face+side*.028,y,.17,.21,4.2,3.64,'foyer')
    for k in range(5):
     B(face+side*.155,y+(k-2)*.99,.19,.134,.094,3.59,'frame')
    for z in (.26,1.59,2.92,3.74):
     B(face+side*.175,y,z,.1,4.05,.095,'steel' if z!=1.59 else 'blueStripe')
    for k in (-1,1):B(face+side*.25,y+.17*k,1.11,.1,.05,.78,'steel')
   for k in range(3):B(face+side*.19,Y+d*(3.22+k*4.44),.15,.59,.37,3.89,'sill')
   for i in range(10):
    y=Y+(13.75+i*4.42)*d
    # Only the track (+X) facade has red doors flanking the central entrance.
    if side==1 and i==1:
     B(face+side*.061,y,.19,.19,2.17,2.83,'mahogany')
     B(face+side*.18,y,.2,.067,.064,2.81,'frame')
     B(face+side*.22,y,2.97,.48,2.54,.113,'grey')
    else:
     B(face+side*.064,y,1.04,.2,3.15,1.99,'glass')
     for j in range(5):B(face+side*.191,y+j*.72-1.44,1.02,.085,.065,2.04,'steel')
     B(face+side*.2,y,2.39,.076,3.27,.07,'steel')
     B(face+side*.199,y,.96,.33,3.42,.119,'sill')
    if side<0:
     B(167.94,y,4.79,.18,2.54,2.24,'ink')
     for j in (-1,0,1):B(167.79,y+j*.81,4.8,.17,.08,2.24,'steel')
     B(167.78,y,6.38,.16,2.58,.09,'steel')
     B(167.76,y,4.6,.48,2.8,.16,'sill')
  B(face+side*.09,Y,3.74,.45,23.94,.34,'frame')
  B(face+side*.25,Y,3.12,.22,5.96,.3,'steel')
  for j in range(-2,3):B(face+side*.22,Y+j*1.11,3.23,.13,.076,.53,'frame')
  B(face+side*.15,Y,3.22,.11,5.94,.51,'ink')
  for k in range(6):
   y=Y+(k-2.5)*1.01
   B(face+side*.083,y,.17,.167,.99,2.95,'foyer')
   B(face+side*.209,y,.18,.097,1.01,.49,'metalRail')
   B(face+side*.207,y+.493,.18,.094,.077,2.97,'steel')
   B(face+side*.209,y,1.64,.051,.96,.123,'blueStripe')
   B(face+side*.279,y+(.38 if not k%2 else -.38),1.18,.057,.044,.62,'sill')
 # Facing west from the track, +Y is on the viewer's right.
 for d,phrase in [(-1,'发展体育运动'),(1,'增强人民体质')]:
  B(192.32,Y+35.47*d,3.27,.97,43.06,1.55,'chalk')
  B(192.33,Y+35.47*d,4.82,1.03,43.09,.084,'sill')
  for i,c in enumerate(phrase):
   y=Y+(-48.5 if d<0 else 18.5)+6*i
   for suffix,x,z,m in [('底托',192.89,4.011,'letterEdge'),('题字',192.991,4.058,'arenaType')]:
    ob=txt('S03 看台'+suffix+' '+phrase+' '+str(i+1)+c,c,x,y,z,1.14,1.13,m)
    ob.rotation_euler.z=pi/2
  for i in range(10):
   y=Y+(13.75+i*4.42)*d
   if i==1:continue
   B(192.27,y,.24,.18,3.39,1.31,'limestone')
   for j in range(12):B(192.33,y-1.43+.26*j,1.49,.058,.044,1.55,'metalRail')
 # West entrance sign, exterior apron and clerestory
 B(167.22,Y,.085,1.74,24,.083,'silverPath')
 B(167.09,Y,3.97,1.13,26.36,.305,'plaster')
 for i,c in enumerate('体育中心'):
  return_sign('S03 西门',c,166.73,Y+5.34-i*3.56,5.26,1,1.18)
 for j in range(-6,7):
  y=Y+j*2.11
  B(166.765,y,6.41,.16,1.53,1.67,'ink')
  for v in (-.38,.38):B(166.64,y+v,6.4,.058,.064,1.68,'steel')
  B(166.63,y,7.58,.068,1.59,.059,'steel')
 B(194.7,Y,.025,5.43,114,.12,'concrete')
 for d in (-1,1):
  for j in (0,1):
   y=Y+d*(26.68+20.54*j)
   B(194.82,y,.15,3.36,18.86,.27,'sill')
   B(194.82,y,.42,3.13,18.65,.19,'boxwood')
   for k in range(32):
    bush(o,194.1+(k%2)*1.41,y-8.46+(k//2)*1.11,.57,.89,rr(.41,.69),'fern' if k%2 else 'chartreuse')
  B(197.32,Y+d*28,.11,.17,56,.12,'grey')
 # Judge's steps and sand pit at the south end of the straight.
 B(199.64,144,.186,4.38,9.6,.069,'sill')
 B(199.64,144,.255,4.02,9.28,.036,'sand')
 for j in range(7):
  x=197.73+.64*j;z=.43+j*.41
  B(x,137.21,z,.66,1.86,.089,'sill')
  for y in (136.35,138.07):
   B(x,y,.184,.042,.054,z+.99,'frame')
   if j<6:beam(o,(x,y,z+1.11),(x+.64,y,z+1.52),.044,'steel')
   beam(o,(x,y,.22),(201.57,y,2.84),.035,'frame')
 o.finish(note='东西两面玻璃门关闭。')

def stands():
 Y=180
 o=Model('S03b 彩色阶梯、主席台与护栏',sport);B=o.box
 def rail(x,a,b,z):
  for y in row(a,b,max(1,round((b-a)/1.56))):B(x,y,z,.061,.07,.96,'metalRail')
  for h in (.47,.94):B(x,(a+b)/2,z+h,.074,b-a,.069,'metalRail')
 for d in [-1,1]:
  for lo,hi,c in [(14,16,'limestone'),(16,22,'pool'),(22,24.4,'pool'),(24.4,31,'pool'),(31,33,'limestone'),(33,43,'honey'),(43,45,'limestone'),(45,57,'skySeat')]:
   n=24 if c=='limestone' else 12
   for j in range(n):
    step=20.48/n;x=192-step*(j+.5);h=(j+1)*5.28/n
    if lo in (22,43) and j<(7 if lo==22 else 14):continue
    B(x,Y+(lo+hi)*.5*d,4.43,step+.002,hi-lo,h,c)
    B(x+step*.49,Y+(lo+hi)*.5*d,4.43+h-.051,.05,hi-lo,.052,'sill')
   if c!='limestone':rail(192.02,Y+lo if d>0 else Y-hi,Y+hi if d>0 else Y-lo,4.86)
  # Recessed aisles cut through the green seating.
  B(185.95,Y+d*23.2,4.44,12,2.4,.082,'mahogany')
  B(180.02,Y+d*23.2,4.53,.15,2.34,2.89,'foyer')
  for y in (Y+22*d,Y+24.4*d):
   for j in range(7):B(191.15-1.708*j,y,4.45,1.712,.16,.9+j*.45,'sill')
   beam(o,(192,y,5.49),(180.08,y,8.64),.053,'frame')
  B(186.03,Y+d*44,4.44,11.96,1.98,.083,'shade')
  B(180.04,Y+d*44,4.52,.19,1.98,2.63,'mahogany')
  for y in (Y+43*d,Y+45*d):
   for j in range(7):B(191.15-1.708*j,y,4.45,1.71,.14,.91+j*.45,'sill')
  for a in (14.48,31.52,43.52,56.77):
   y=Y+d*a
   beam(o,(191.91,y,5.63),(171.54,y,10.55),.066,'metalRail')
   for j in range(11):B(191.86-2.02*j,y,4.62+j*.494,.056,.068,1,'metalRail')
  for j in range(12):
   x=191.15-j*1.706
   B(x,Y+56.85*d,4.41,1.72,.32,.59+j*.44,'plaster')
  B(171.22,Y+d*35.5,9.63,.37,43,1.05,'limestone')
  rail(171.21,Y+14 if d>0 else Y-57,Y+57 if d>0 else Y-14,10.58)
 B(181.71,Y,4.44,20.68,27.99,.21,'terracotta')
 for j in range(4):
  B(183.6-j*3.39,Y,4.62,3.4,27.98,2.04+j*.88,'maroon')
  B(185.28-j*3.39,Y,6.58+j*.88,.047,27.98,.087,'honey')
 B(171.48,Y,9.25,.51,26.19,1.56,'plaster')
 for d in [-1,1]:
  B(175.86,Y+19.4*d,8.16,1.04,1.11,6.6,'grey')
  B(176.46,Y+19.4*d,11.7,.31,.45,.22,'lamp')
 B(185.32,Y,4.65,.26,28,1.94,'limestone')
 B(192.05,Y,4.05,.46,28,.55,'sill')
 rail(192.23,Y-14,Y+14,4.65)
 for y in (Y-13.85,Y+13.85):beam(o,(192,y,5.47),(185.31,y,5.47),.057,'metalRail')
 o.finish()

def canopy():
 Y=180
 o=Model('S03c 体育中心 · 弧顶雨棚和钢桁架',sport);B=o.box
 def high(x):return 16.19-.0084*(x-178.5)**2
 for d in [-1,1]:
  y=Y+19.4*d
  o.cyl(176.84,y,8.06,.54,8.53,'sill')
  o.cyl(176.84,y,16.13,.36,2.27,'golden')
  o.cyl(176.84,y,18.4,.43,.19,'ivory')
  for dy in [-3.7,3.7]:beam(o,(176.84,y,11.83),(176.84,y+dy,14.46),.134,'sill')
 for i in range(26):
  x=165.5+i
  for y in range(7):
   c='sill' if y==3 and i in range(4,17) else 'redRoof'
   p=[(u,Y+v,high(u)) for u,v in [(x,y*8-28),(x+1,y*8-28),(x+1,y*8-20),(x,y*8-20)]]
   o.add(p,[(0,1,2,3)],c)
  for d in [-28,28]:beam(o,(x,Y+d,high(x)),(x+1,Y+d,high(x+1)),.133,'sill')
  for j in range(113):
   y=Y-28+.5*j
   beam(o,(x,y,high(x)),(x+1,y,high(x+1)),.032,'rib' if i<4 or i>=17 or abs(j-56)>8 else 'white')
 for i in range(10):
  x=165.5+i*26/9
  for j in range(20):
   y=Y-28+j*2.8;z=high(x)-.086
   beam(o,(x,y,z),(x,y+2.8,z),.078,'sill')
   beam(o,(x,y,z-1.88),(x,y+2.8,z-1.88),.074,'steel')
   beam(o,(x,y,z),(x,y+1.4,z-1.88),.058,'sill')
   beam(o,(x,y+1.4,z-1.88),(x,y+2.8,z),.058,'sill')
   if i<9:
    nx=x+26/9
    beam(o,(x,y,z),(nx,y,high(nx)-.086),.066,'steel')
    beam(o,(x,y,z-1.88),(nx,y,high(nx)-.086),.057,'steel')
    beam(o,(x,y,z-1.88),(nx,y,high(nx)-1.966),.043,'sill')
    beam(o,(x,y,z),(nx,y+2.8,high(nx)-1.966),.046,'sill')
 # Keep the canopy behind the front row to reveal the VIP tiers.
 o.v=[(176.7+(x-178.5)*.735,y,z) for x,y,z in o.v]
 o.finish()
centre()
stands()
canopy()
