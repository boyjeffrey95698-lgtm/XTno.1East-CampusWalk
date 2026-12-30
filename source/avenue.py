"""East campus avenue. The two walk-throughs align with the sports gates."""
mat('vergePink','d04489')
mat('phlox','f578bd')
mat('rosePath','ba6554')
mat('avenueLine','dfded0')
mat('hedgeGold','987739')
mat('bronzePost','384345')
def east_drive():
 o=Model('R04 操场东路 · 校园东环',road);B=o.box
 def strip(x0,x1,a,b,top,key,bottom=.011):
  B((x0+x1)/2,(a+b)/2,bottom,x1-x0,b-a,top-bottom,key)
 strip(322,334,-2.15,281.5,.084,'road')
 for x,key in [(325,'avenueLine'),(328,'golden'),(331,'avenueLine')]:
  for a,b in [(8,90),(102,235),(245,273)]:
   strip(x-.058,x+.058,a,b,.093,key,.084)
  for y in [91,94,97,100,236,239,242]:
   strip(x-.058,x+.058,y,y+1.28,.093,key,.084)
 for y in (93.4,98.6,236.4,243.6):
  B(332.41,y,.084,3.18,.113,.009,'avenueLine')
 # Kerbs, lawn, tree wells, shade trees and a smaller second line of evergreens.
 for a,b in [(7.25,93.5),(98.5,236.5),(243.5,274.5)]:
  strip(308.61,322,a,b,.154,'park')
  strip(321.83,322,a,b,.18,'sill')
 for a,b in [(7.25,81.52),(81.52,93.5),(98.5,101),(245,270.66),(270.66,274.5)]:
  # Continue the verge past either end of the bleachers.
  strip(302 if a<81 else 303.86 if b<=271 else 301,308.61,a,b,.154,'park')
 strip(303.86,308.61,236.5,243.5,.15,'park')
 strip(308.61,322,236.5,243.5,.154,'park')
 strip(303.86,322,93.5,98.5,.147,'walk')
 for j,paint in enumerate(('blue','seatSand','tileRed','bleacherIce','pool')):
  strip(304.2+3.48*j,307.68+3.48*j,93.6,98.4,.155,paint,.147)
 for a,b in [(0,93.5),(98.5,236.5),(243.5,284.9)]:
  strip(334,336.65,a,b,.154,'park')
  strip(334,334.15,a,b,.18,'sill')
 for a,b in [(0,236.5),(243.5,284.9)]:
  strip(336.65,338.65,a,b,.163,'rosePath')
  for x in (336.68,338.62):B(x,(a+b)/2,.163,.063,b-a,.012,'ivory')
 strip(334,336.65,93.5,98.5,.133,'walk')
 strip(334,344.99,236.5,243.5,.084,'road')
 # A gentle rising cross street through the bank, with flush lateral transitions.
 # Plant between lamp stations, with clear breaks at each pedestrian crossing.
 lights=[16,38,60,82,108,130,152,174,196,218,250,268]
 for a,b in [(7.25,93.5),(98.5,236.5),(243.5,274.5)]:
  stations=[a]+[y for y in lights if a<y<b]+[b]
  for left,right in zip(stations,stations[1:]):
   for y in row(left,right,max(1,int((right-left)/7))):
    for x in (320.33,335.29):
     tree(x,y,.68)
     t=green.objects[-1];t.location.z=.154;t.scale=(.46,.46,.66+.06*cos(.63*y))
     o.cyl(x,y,.155,.56,.012,'mulch',12)
 for a,b in [(7.25,93.5),(98.5,274.5)]:
  for y in row(a,b,round((b-a)/7.45)):
   tree(310.62,y,.81,3)
   t=green.objects[-1];t.location.z=.154;t.scale=(.68,.68,1.02+.13*sin(y))
 for y in lights:
  for x in (321.45,334.55):
   o.cyl(x,y,.154,.235,.31,'bronzePost',8)
   o.cyl(x,y,.46,.109,4.81,'bronzePost',8)
   o.cyl(x,y,2.42,.114,2.7,'lamp',8)
   for j in range(4):o.cyl(x,y,2.53+.18*j,.128,.06,'bronzePost',8)
   o.cyl(x,y,5.27,.318,.112,'frame',10)
   o.cyl(x,y,5.38,.354,.067,'blueStripe',10)
 for y in row(10,77,11):
  tree(305.62,y,.88);green.objects[-1].location.z=.15
 o.finish()
def east_bank():
 rng=random.Random(872)
 o=Model('G12 东路坡地 · 曲线花带',green);B=o.box
 def grade(x):return .17+(x-338.65)*.28
 def ribbon(y):
  return 341.63+.98*sin(.176*y)+.34*sin(.365*y),1.04+.43*sin(.31*y+1.2)+.19*sin(.73*y)+.115*sin(7.4*y)
 def flower_heads(a,b,surface,height,density):
  # Petals angled to catch the light, distributed over the low phlox carpet.
  for i in range(round((b-a)*density)):
   x,y,z=surface(rng.random(),rng.random())
   x+=rng.uniform(-.19,.19)
   r=rng.uniform(.052,.108)
   z=height(x)+rng.uniform(.042,.085)
   angle=rng.random()*2*pi
   def bud(a,f,h):
    dx=r*f*cos(a)
    return x+dx,y+r*f*sin(a),z+.28*dx+h
   pts=[(x,y,z)]
   for j in range(5):
    q=angle+2*pi*j/5
    pts.extend([bud(q-.51,.43,.008),bud(q-.24,1,.022),bud(q+.24,1,.022),bud(q+.51,.43,.008)])
   o.add(pts,[(0,k,k+1,k+2,k+3) for k in range(1,21,4)],rng.choice(('phlox','peony','phlox','lilac','vergePink')))
   o.add([bud(angle+j*pi*.5,.28,.01) for j in range(4)],[(0,1,2,3)],'pollen')
 # A separate flat phlox drift on the stadium side of the avenue.
 for a,b in ((8,93.5),(98.5,274)):
  def drift(u,v):
   y=a+.32+v*(b-a-.64)
   center=315.4+.81*sin(.19*y)+.44*sin(.438*y)
   width=(1.38+.38*sin(.337*y)+.14*sin(3.9*y)+.07*sin(7*y))*min(1,(y-a)*.46,(b-y)*.46)
   return center+(2*u-1)*width,y,.183
  skin(o,drift,2,round((b-a)*6),'vergePink')
  flower_heads(a,b,drift,lambda x:.154,5)
 for a,b in [(0,93.5),(98.5,236.5),(243.5,284.9)]:
  skin(o,lambda u,v:(338.65+6.35*u,a+(b-a)*v,grade(338.65+6.35*u)),1,1,'olive')
  for y in (a,b):
   skin(o,lambda u,v:(338.65+6.35*u,y,.01+(grade(338.65+6.35*u)-.01)*(v if y==a else 1-v)),1,1,'grey')
  B(344.55,(a+b)/2,grade(344.1),.85,b-a,.52,'boxwood')
  for y in row(a,b,round((b-a)/1.35)):
   bush(o,344.53,y,grade(344.25),.65,.67,'hedge')
  def edge(u,v):
   y=a+.18+(b-a-.36)*v
   center,width=ribbon(y)
   x=center+(2*u-1)*width*(.30+.70*min(1,(y-a)/2,(b-y)/2))
   x=max(338.83,min(344.19,x))
   return x,y,grade(x)+.038
  skin(o,edge,2,round(7*(b-a)),'vergePink')
  flower_heads(a,b,edge,grade,9)
 # Walk along the crest between the two crossings, without a drop behind the steps.
 B(346.24,142.45,.01,2.5,284.9,1.94,'pave')
 B(348.24,142.45,.01,1.5,284.9,2.01,'park')
 B(347.49,142.45,1.95,.13,284.9,.14,'sill')
 B(348.86,142.45,2.02,.18,284.9,.87,'hedge')
 for y in row(2,283,37):
  tree(348.23,y,.91,3)
  t=green.objects[-1];t.location.z=2.02;t.scale=(.79,.79,1.13)
 # Northern cross street and south gate steps to the crest.
 skin(o,lambda u,v:(338.65+6.34*u,236.5+7*v,.084+1.85*u),1,1,'road')
 for j in range(12):
  B(338.65+(j+.5)*(6.34/12),96,.013,6.34/12,5,.15+.148*(j+1),'pave')
 for y in (93.58,98.42):
  beam(o,(338.67,y,1.16),(344.92,y,2.84),.049,'steel')
  for j in range(6):B(338.91+j*1.055,y,.297+.296*j,.076,.076,.93,'steel')
 o.finish()
east_drive()
east_bank()
