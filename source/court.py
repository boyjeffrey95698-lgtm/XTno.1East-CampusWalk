"""Garden east of the T junction. No driving surface or centreline under the path."""
def east_court():
 o=Model('G04 楼间小花园与办公楼前庭',green)
 B=o.box
 # Level at the head of both sets of office steps. The street stays low.
 B(118.65,52.15,.025,69.3,32.7,.761,'park')
 B(154.9,44.545,.025,3.2,17.49,.761,'park')
 B(154.9,62.66,.025,3.2,11.68,.761,'park')
 B(118.5,53.65,.786,63,28,.024,'lawn')
 B(128,32.64,.018,56,6.54,.767,'park')
 B(121,67.14,.786,57,2.81,.19,'hedge')
 B(85.47,34.28,.02,2.94,12.99,.76,'grey')
 B(89.28,72.32,.02,10.56,7.7,.76,'grey')
 # Eastern footpath returns to the east drive over five shallow treads.
 for j in range(5):
  B(153.62+.64*j,55.055,.02,.64,3.53,.68-.15*j,'pave')
  B(153.905+.64*j,55.055,.7-.15*j,.056,3.53,.009,'sill')
 # Turf bank and low retaining walls, closed all along the west side.
 B(80.086,51.985,.053,.172,48.33,.166,'grey')
 B(83.961,51.985,.04,.142,48.33,.989,'sill')
 def turf(u):return .228+.797*u+.078*sin(u*pi)
 for a,b_,m in [(27.82,36.94,'carpet'),(36.94,42.21,'wine'),(42.21,76.15,'carpet')]:
  skin(o,lambda u,v:(80.16+3.74*u,a+(b_-a)*v,turf(u)),12,1,m)
 for y in (27.82,76.15):
  skin(o,lambda u,v:(80.16+3.74*u,y,.071+(turf(u)-.071)*(v if y<30 else 1-v)),12,1,'grey')
 for i in range(8):
  for j in range(11):
   u=(i+.54+.136*cos(5*i+j*13))/8
   bush(o,80.16+3.74*u,37.18+.474*j+.067*sin(4*j+i),turf(u)-.089,.31+.035*sin(i*8+j),.234+.082*cos(i*j+3*i),'wine' if j<6+.85*cos(i) else 'grain')
 B(82.02,98.91,.02,4,14.39,.191,'edge')

 B(82,97.86,.18,3.83,11.28,.39,'hedge')

 # Forecourt, paving joints and steps
 B(99.59,16.25,.018,39.14,13.42,.12,'plaza')
 B(96.42,25.34,.019,32.72,5.02,.119,'plaza')
 for i in range(11):
  x=80+3.89*i;d=18.16 if x<111 else 13.34
  B(x,9.59+d/2,.138,.14,d,.012,'joint')
 for i in range(6):
  y=9.62+3.33*i;w=39.16 if i<=4 else 26.05
  B(80+w/2,y,.14,w,.14,.017,'joint')
 B(90.585,26.87,.133,7.03,1.35,.417,'hedge')
 # Turf runs from the last forecourt tile to the east sidewalk.
 B(136.3725,15.43,.012,34.425,11.79,.151,'park')
 # Continue the turf around both outer corners, stopping at the footway.
 B(151.2925,25.3475,.012,4.585,8.045,.151,'park')
 B(150.2925,70.25,.012,6.585,3.5,.151,'park')
 court_detail(o)
 for x in row(120.2,148.9,9):bush(o,x,19.97,.163,1.09,1.29,'hedge')
 # Garden surface and the return around the research building.
 B(85.46,51.97,.765,2.84,48.36,.083,'pave')
 # L-shaped landing leaves an unbroken planting bed at the southwest tree.
 B(90.71,72.115,.761,7.66,8.07,.079,'pave')
 B(87.885,65.975,.761,2.01,4.21,.079,'pave')
 B(91.715,65.975,.785,5.65,4.21,.067,'park')
 B(88.92,65.975,.84,.06,4.21,.029,'sill')
 B(91.715,68.05,.84,5.65,.06,.029,'sill')
 B(120.09,55.05,.778,66.42,3.26,.072,'pave')
 for y in (53.35,56.75):B(120.09,y,.798,66.42,.14,.081,'grey')
 for x in range(88,154,2):B(x,55.05,.85,.018,3.25,.006,'grey')
 for y in range(26,76,2):B(85.46,y,.848,2.83,.018,.006,'grey')
 for x in range(92,151,4):
  for i in range(5):B(x-.4+.2*i,55.05,.856,.112,1.66,.009,'grey')
 gardenStart=len(o.v)
 treeStart=len(green.objects)
 for x in (106,127):
  B(x,47.6,.165,1.99,11.43,.035,'pave')
 def garden_curve(u,v):
  return 106+42*u,45.62+1.42*sin(2.65*pi*u)+1.84*(v-.5),.865-.65
 skin(o,garden_curve,72,1,'pave')
 for x in range(94,150,4):
  tree(x,42.08 if x<=102 else 37.63,1);green.objects[-1].scale=(.76,.76,1.75)
 for i in range(2):
  for j in range(10):
   x=97.4+j*5.36+rr(-.28,.28);y=59.21+i*4.5+rr(-.41,.41)
   o.cyl(x,y,.164,.86,.016,'mulch',14)
   tree(x,y,rr(.34,.52))
 for j in range(11):
  x=90.87+j*5.72
  tree(x,51.42,rr(.33,.45))
  if j%2==0:tree(x+1.41,42.31 if x<105 else 40.78,rr(.54,.76))
 for x,y,r in [(88.2,58.5,.69),(90.8,65.8,.74),(94.1,47,.72),(134,57.35,.87),(143,47,1.21),(152,58.2,1.11)]:
  tree(x,y,r)
 for x,y in [(93,65.5),(99,43),(110,49.7),(135,36.94),(143,64.4),(145,41),(92,59.35),(128,59.6)]:
  for j in range(10):
   bush(o,x+rr(-2.2,2.2),y+rr(-1.15,1.15),.16,rr(.42,1),rr(.44,1.17),['edge','olive','hedge'][j%3])
 for j in range(7):
  bush(o,125+1.02*j,50+sin(j)*.6,.16,1.2,1.53,'rosebush')
 for x in [150.7]:
  for y in row(26,72,13):
   if abs(y-55.05)<3.6:continue
   tree(x,y,1,3)
   t=green.objects[-1];t.scale=(.68,.68,rr(1.72,2.23))
 for x in range(96,145,2):
  bush(o,x,66.94,.2,1.23,1.09,'hedge')
 # Small garden border and a break along the path to the office plaza.
 for x in (87.42,147.7):
  for y in (44.78,60.07):
   end=63.87 if x<88 and y>55 else y+5
   B(x,(y-5+end)/2,.158,.18,end-y+5,.047,'sill')
 o.v[gardenStart:]=[(x,y,z+.65) for x,y,z in o.v[gardenStart:]]
 for t in list(green.objects)[treeStart:]:
  x,y,_=t.location
  if abs(x-90.8)<.01 and abs(y-65.8)<.01:t.location.z=.844
  elif abs(x-150.7)<.01 and (y<29.37 or y>68.5):t.location.z=.155
  elif 35.8<=y<=68.5 or 100<=x<=156 and 29.37<=y<35.8:t.location.z=.77
 o.finish(note='科研楼楼梯平台右转进入，西侧为连续斜草坛')
east_court()
