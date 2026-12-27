"""East side of the teaching square. World coordinates in metres, north = +Y."""
mat('apricot','da9790')
mat('cinnabar','a20c1c')
mat('darkTile','514f52')
mat('jadePane','10515a')
mat('charcoal','3c3b44')
mat('reveal','837b76')
mat('warmGlass','5e5650')
mat('mulch','7c6246')
mat('sill','e1d5c7')
def return_sign(name,word,x,y,top,step,size,west=True):
 for i,c in enumerate(word):
  ob=txt(name+' '+word+' '+str(i+1)+c,c,x,y,top-i*step,size*(.92 if name.startswith('B03 西') else 1),size*(.95 if name.startswith('B02 西廊') else 1.15),'cinnabar')
  if west:ob.rotation_euler.z=-pi/2

def cornice(o,x,y,w,d,h,colour='rose'):
 B=o.box
 B(x,y,h,w+.42,d+.4,.26,colour)
 B(x,y,h+.26,w+.59,d+.58,.12,'limestone')
 B(x,y,h+.38,w,d,.06,'charcoal')
 for sign_ in [-1,1]:
  B(x,y+sign_*(d/2-.095),h+.42,w,.19,.37,'charcoal')
  B(x+sign_*(w/2-.095),y,h+.44,.19,d-.38,.35,'charcoal')
  B(x,y+sign_*d/2,h+.79,w+.18,.28,.074,'sill')
  B(x+sign_*w/2,y,h+.79,.28,d-.29,.074,'sill')

def bay(o,x,y,z,w,h=2.05,side=-1,ac=False):
 B=o.box
 B(x,y+side*.045,z-.07,w+.22,.128,h+.16,'reveal')
 B(x,y+side*.115,z,w,.054,h,'glass')
 B(x,y+side*.16,z-.12,w+.35,.46,.106,'sill')
 for a in [-.5,0,.5]:
  B(x+a*w,y+side*.16,z,.062,.064,h,'steel')
 B(x,y+side*.166,z+h*.75,w,.07,.055,'steel')
 if ac:
  B(x+.4,y+side*.4,z-.65,.91,.46,.57,'ac')
  B(x+.24,y+side*.638,z-.582,.423,.027,.428,'vent')
  for j in range(5):B(x+.66,y+side*.639,z-.54+.078*j,.25,.036,.023,'steel')
  for u in [.08,.72]:B(x+u,y+side*.37,z-.706,.058,.59,.067,'frame')

def research():
 o=Model('B02 科研楼',arch)
 B=o.box
 for north in (False,True):
  a,b,y=(85.6,144,90.9) if north else (94.5,146,68.7)
  w=b-a;x=(a+b)/2;d=11.3
  B(x,y+d/2,.03,w,d,18.75,'cream')
  cornice(o,x,y+d/2,w,d,18.75)
  B(x,y+d/2,.05,w+.24,d+.23,.44,'grey')
  for face,side in [(y,-1),(y+d,1)]:
   lo=a+6.9 if not north and side==-1 else a+1
   n=10 if lo>a+2 else 12
   if north and side==1:
    for k in range(5):B(x,face+.145,k*3.75+.56,w-.94,.22,.19,'apricot')
   for i,u in enumerate(row(lo,b-.5,n)):
    for k in range(5):
     z=k*3.75
     if k==4:
      for j in [-1,1]:bay(o,u+j*.85,face,z+1,1.08,1.95,side)
     else:bay(o,u,face,z+.88,2.52,2.14,side,side==-1 and (i*7+k*2)%6 in [0,1,3])
    B(u-(b-.5-lo)/n/2,face+.19*side,.07,.59,.55,18.56,'limestone')
   B(x,face+side*.19,18.42,w,.44,.26,'apricot')
  for k in range(5):
   for v in (y+2,y+5.8):
    B(b+.058,v,k*3.75+1,.145,1.71,2.04,'glass')
   if north:
    B(a-.048,100.38,k*3.75+.96,.15,1.66,2.25,'glass')
   else:
    B(97.76,68.58,.88+k*3.75,2.73,.29,2.97,'ink')
    B(97.76,68.4,1.02+k*3.75,.056,.105,2.81,'frame')
    for v in (71.12,74.4):B(a-.07,v,k*3.75+.94,.18,1.72,2.08,'glass')
  for u in (a+.62,b-.53):
   B(u,y-.216,0,.63,.48,18.67,'limestone')
  for j in range(1,10):B(x,y+j,19.19,w-.49,.045,.02,'frame')
 B(139.3,85.45,0,8.6,11,15.4,'cream')
 for k in range(4):
  B(143.625,85.45,k*3.75+.91,.14,10.88,1.73,'glass')
  for j in range(8):B(143.72,81+j*1.28,k*3.75+.91,.082,.09,1.73,'grey')
 cornice(o,139.3,85.45,8.6,10.96,15.4,'cream')
 # West-facing stair tower and the recessed entrance.
 for x in [101.5,119.51,137.46,145.7]:
  o.cyl(x,68.12,.3,.075,18,'sill',9)
  for j in range(5):o.cyl(x,68.12,.7+j*3.75,.091,.13,'steel',9)
 for x in (117.4,131.6):
  o.cyl(x,75,19.15,.24,.42,'frame')
  o.cyl(x,75,19.57,.38,.16,'steel')
 B(85.55,94.4,.06,.45,7.22,18.7,'cream')
 B(85.23,94.4,17.48,.24,7.45,.22,'apricot')
 B(85.18,94.4,.02,.42,7.46,.35,'grey')
 return_sign('B02 西墙','科研楼',85.245,95.72,15.04,2.25,1.28)
 for j in range(5):
  z=.94+3.75*j
  B(85.4,99.93,z,.49,2.69,2.86,'jadePane')
  B(85.125,99.93,z+1.41,.08,2.73,.064,'frame')
  B(85.125,99.93,z,.08,.069,2.86,'frame')
  B(85.16,99.93,z-.126,.49,2.82,.126,'sill')
 B(91.01,83.39,.05,9.92,15.05,15.78,'cream')
 B(86.01,84.72,.68,.21,10.68,3.09,'foyer')
 for v in (79.41,82.31,86.52,89.93):
  B(85.76,v,.78,.58,.41,3.03,'limestone')
  B(85.433,v,2.26,.09,.31,.27,'blue')
 B(85.72,84.41,1.93,.055,3.79,.119,'jadePane')
 # Flat inscription return in front of the curved corner.
 B(86.57,77.35,.84,1.58,3.73,2.95,'limestone')
 B(85.94,77.35,3.725,.61,3.89,.097,'sill')
 for j,(title,body) in enumerate([
  ('校  训','团结勤奋  求是进取'),
  ('校  风','尊师爱生  文明礼貌  严细实恒  艰苦奋进'),
  ('教  风','严谨治学  诲人不倦  教学相长  求实创新'),
  ('学  风','好学深思  勤奋踏实  恒心向上  全面发展')]):
  for k,msg in enumerate([title,body]):
   ob=txt('B02 门右铭文 '+str(j)+str(k),msg,85.745,77.22,3.39-j*.621-k*.294,.85 if not k else (1.53 if not j else 3.21),.189 if not k else .173,'cinnabar')
   ob.rotation_euler.z=-pi/2
 B(85.73,79.027,1.37,.063,.191,1.19,'blue')
 for i in range(11):B(85.865,79.81+i, .7,.106,.081,3.11,'steel')
 for z in (.81,2.97,3.72):B(85.83,84.63,z,.081,10.61,.085,'steel')
 B(85.14,83.67,.06,2.18,15.04,.79,'terrace')
 for i in range(8):B(80.28+i*.51,83.67,.06,.516,15.03,.1*(i+1),'terrace')
 for i in range(8):B(80.04+i*.51,83.67,.14+.1*i,.049,15.07,.029,'sill')
 # Continuous rounded southwest corner and three horizontal slit windows.
 def slab(w,z,h,m):
  p=[(95.1,91),(86.45-w,91)]+[(86.45+w*cos(pi+j*pi/32),77.25+w*sin(pi+j*pi/32)) for j in range(17)]+[(95.1,77.25-w)]
  o.extr(p,z,h,m)
 for z,h,w,m in [(.1,3.65,2.07,'cream'),(3.75,.33,2.46,'sill'),(4.08,11.49,2.06,'ink'),(15.57,.46,2.42,'cream'),(16.03,.11,2.15,'charcoal')]:
  if z<1:B(90.64,76.42,.03,9.59,1.9,3.82,'cream')
  else:slab(w,z,h,m)
 for j in range(3):
  z=4.1+j*3.82
  slab(2.28,z,1.33,'limestone')
  slab(2.23,z+1.33,.66,'ink')
  for v in range(6):B(84.17,79.02+2.22*v,z+1.32,.19,.23,.74,'cream')
  B(84.339,85.74,z+2.06,.19,10.5,1.15,'jadePane')
  slab(2.62,z+1.95,.195,'steel')
  slab(2.39,z+3.27,.54,'cream')
  for k in range(10):B(84.32,77.56+1.4*k,z+2.06,.145,.099,1.25,'steel')
 for x in (87.58,90.12,92.75):
  B(x,75.02,.08,.86,.82,15.49,'cream')
 for z in (1.32,5.15,8.98,12.81):
  for x in (88.85,91.47):B(x,74.68,z,1.53,.26,2.65,'ink')
 for i,c in enumerate('严细实恒'):
  return_sign('B02 西廊横额',c,84.065,88.61-i*3.38,8.57,1,.95)
 for j in range(9):B(85.9+j,83.45,16.14,.037,14.4,.017,'frame')
 o.finish()

def office():
 o=Model('B03 办公楼',arch);B=o.box
 # Skewed entrance connects two offset wings. The west wall faces the main drive.
 outline=[(87,25),(101.5,25),(110.9,18.6),(149,18.6),(149,31.6),(111,31.6),(101.5,38),(87,38)]
 o.extr(outline,.03,15.61,'limestone')
 o.extr(outline,15.64,.14,'charcoal')
 for p,q in zip(outline,outline[1:]+outline[:1]):
  o.line(*p,*q,15.78,.19,'charcoal',.49)
  o.line(*p,*q,16.27,.26,'sill',.065)
  o.line(*p,*q,.06,.22,'grey',.44)
 for i in range(4):
  z=3.85*i
  for lo,hi,y,n in [(88.06,99.46,25,3),(115,149,18.6,9)]:
   for j,x in enumerate(row(lo,hi,n)):
    B(x,y-.058,z+.15,2.63,.16,3.88,'apricot' if i<3 else 'cream')
    if i==3:
     for u in (-.59,.59):bay(o,x+u,y-.125,z+.81,.74,2.19)
    else:bay(o,x,y-.13,z+.9,2.23,2,ac=x>115 and (j+i)%3!=0)
    B(x-(hi-lo)/n/2,y-.185,.06 if i==0 else z,.46,.48,3.93,'cream')
  for x1,x2,y,n in [(87,101.5,38,4),(111,149,31.6,10)]:
   for x in row(x1,x2,n):bay(o,x,y,z+.86,2.25,2.1,1)
  for y in (21,25,29):B(149.052,y,z+.91,.14,1.72,2.04,'glass')
  # Recesses are cut into the outer leaf of the gable.
  B(86.98,34.65,z+.65,.08,2.86,2.98,'reveal')
  B(86.65,34.65,z+.03,.89,2.81,.65,'limestone')
  B(86.65,34.65,z+3.51,.89,2.81,.361,'limestone')
  B(86.61,34.65,z+.64,.96,2.8,.088,'grey')
 B(86.65,29.095,0,.89,8.22,16.85,'limestone')
 B(86.65,37.025,0,.89,1.99,16.85,'limestone')
 B(86.65,34.65,15.1,.89,2.91,1.75,'limestone')
 B(87.42,24.89,0,.83,.32,15.28,'darkTile')
 for j in range(4):B(87.42,24.74,3.25+j*3.85,.92,.39,.44,'apricot')
 B(86.65,31.5,16.85,1.04,13.22,.105,'sill')
 for y,word in [(30.45,'育民族英才'),(27.64,'创中华名校')]:
  return_sign('B03 西墙',word,86.122,y,14.19,1.71,1.18)
 return_sign('B03 南门','办公楼',100.49,24.807,13.92,1.95,1.005,False)
 # Glazed diagonal stairwell, horizontal limestone fins.
 a=math.atan2(-6.4,9.4);ca=cos(a);sa=sin(a)
 def pt(u,d):return 101.5+ca*u+sa*d,25+sa*u-ca*d
 def panel(u,d,z,w,th,h,m):B(*pt(u,d),z,w,th,h,m,a)
 panel(3.91,.08,.51,7.81,.24,14.84,'ink')
 for u in (0,2.87,7.78):panel(u,.23,.49,.27,.43,14.96,'grey')
 for j in range(4):
  panel(5.62,.29,3.73+j*3.81,11.31,.7,.58,'cream')
  for u in (1.38,5.35):panel(u,.207,3.07+j*3.81,2.79 if u<2 else 5.14,.084,.068,'steel')
 for i in range(6):panel(4.51,1.62+i*.35,.06,8.76+.7*i,3.33+.7*i,.73-.117*i,'terrace')
 for u in range(1,8):panel(u,.27,.79,.076,.14,2.86,'steel')
 panel(4.05,.28,3.01,7.71,.11,.103,'steel')
 for j in range(16):
  B(97.84+j*.24,23.83,.145,.244,1.49,.094+.036*j,'tileRed')
 for d in [23.11,24.54]:
  beam(o,(97.78,d,1.04),(101.64,d,1.61),.063,'steel')
  for j in range(5):B(97.78+j*.946,d,.19,.056,.06,.84+j*.14,'steel')
 # Suspended bronze glass canopy with tie rods
 panel(4.85,2.64,4.08,9.54,4.95,.19,'warmGlass')
 panel(4.85,5.14,4.01,9.78,.14,.31,'sill')
 for i in range(7):
  u=.06+1.59*i
  panel(u,2.66,4.24,.062,5.11,.063,'steel')
  if i%2==0:beam(o,(*pt(u,.37),7.51),(*pt(u,4.71),4.29),.047,'steel')
 # Forward pier with rooftop pavilion and mast.
 B(112.53,18.33,.05,4.32,1.26,15.93,'cream')
 B(111.13,17.63,.81,.88,.22,13.8,'glass')
 for j in range(4):B(113.42,17.58,j*3.81+.92,1.65,.26,1.84,'ink')
 B(112.44,21.56,15.79,5.52,6.88,1.68,'cream')
 B(112.44,21.56,17.47,4.09,5.56,.7,'frame')
 for dx in (-2.37,2.37):
  for dy in (-2.74,2.74):B(112.44+dx,21.56+dy,17.47,.21,.21,.8,'frame')
 B(112.44,21.56,18.17,7.3,7.3,.27,'steel')
 B(112.44,21.56,18.44,7.01,7.01,.14,'sill')
 for j in (-1,1):
  B(112.44+j*2.62,21.56,17.61,.21,6.64,.59,'frame')
  B(112.44,21.56+j*2.56,17.61,6.64,.21,.59,'frame')
 o.cyl(112.44,21.56,18.54,.087,2.43,'steel')
 for x in [118.91,130.25,141.64]:
  o.cyl(x,18.07,.02,.069,15.42,'grey',9)
 for j in range(4):
  for x in [111.13,113.42]:
   B(x,17.404,j*3.81+2.18,1.64 if x>112 else .9,.18,.058,'frame')
   B(x,17.41,j*3.81+.93,.063,.18,1.87,'frame')
 for i in range(6):panel(4.51,3.26+i*.7,.795-.117*i,8.76+1.4*i,.069,.029,'sill')
 for u in (1.56,2.52,4.56,5.54):panel(u,.47,1.51,.05,.097,.76,'steel')
 panel(4.05,.47,1.89,7.65,.097,.085,'steel')
 o.finish()
 # Leave room behind the office for the second lawn.
 for part in [*arch.objects,*sign.objects]:
  if part.name.startswith('B03'):part.location.y-=2.2

research()
office()
