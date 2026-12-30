"""Connected lanes. Heights in metres, +Y is north. See floorAt and the atlas."""
o=Model('R01 校园环路与林荫道',road);B=o.box
def pavement(a,b_,lo,hi,h,m='road'):
 B((a+b_)/2,(lo+hi)/2,.005,b_-a,hi-lo,h-.005,m)
# Continuous routes along the western boundary, between dorms and at the east end.
for x,a,d,w in [(-65.25,0,270,6),(76,0,270,8),(15,180,267,6)]:
 pavement(x-w/2,x+w/2,9.54 if x==76 else a,d,.073)
 for y in range(int(a)+8,int(d)-2,6):
  if any(abs(y-v)<6 for v in (4,53,111,180,239,267)) or x==76 and y<226:continue
  B(x,y,.075,.099,3.55,.007,'golden')
for y,a,d,w in [(53,-65.25,76,7),(111,-65.25,80,8),(180,-65.25,81,8),(267,-65.25,160,6),(278,160,322,7),(239,15,160,4.6)]:
 pavement(a,d,y-w/2,y+w/2,.078)
 if y>=239:
  for x in range(int(a)+5,int(d)-2,6):B(x,y,.08,3.34,.095,.008,'golden')
# South office drive includes the full T mouth right up to the forecourt.
# The west bank starts at x=80, exactly on the east edge of the northbound road.
pavement(72,156,-3.32,9.54,.084)
pavement(156,322,-2.15,7.25,.084)
for x in range(87,303,6):
 if abs(x-160)>7:B(x,2.55 if x>=160 else 3.34,.085,3.12,.104,.011,'golden')
for y in (-1.91,7.01):B(235.42,y,.085,132.81,.098,.011,'chalk')
for y in (-2.85,8.06):
 pavement(168.5,302.2,y-.66,y+.66,.119,'park')
 B(235.35,y+(.67 if y<0 else -.67),.06,133.7,.15,.091,'grey')
 for x in row(169,302,22):
  tree(x,y,.89);green.objects[-1].location.z=.116
# North-south avenue. Footways have openings at every junction.
pavement(156,164,-2.15,281.5,.127)
for a,b_ in ((7.25,106),(117,174),(186,236.7),(241.3,264),(270,274.5)):
 for d in (-1,1):
  x=160+5.21*d
  # Round the west return into the office drive; no paving in the junction.
  start=a
  if d<0 and a==7.25:
   start=11.22
   def corner(t,r):return (154.32+r*sin(t*pi/2),11.22-r*cos(t*pi/2))
   pavement(153.585,156,9.54,start,.091,'road')
   o.extr([(153.585,9.54)]+[corner(j/18,1.68) for j in range(19)]+[(153.585,start)],.005,.146,'pave')
   for j in range(18):
    o.extr([corner(j/18,1.68),corner((j+1)/18,1.68),corner((j+1)/18,1.525),corner(j/18,1.525)],.151,.021,'sill')
   B(153.9525,9.6175,.151,.735,.155,.021,'sill')
  pavement(x-1.205,x+1.205,start,b_,.151,'pave')
  B(160+4.08*d,(start+b_)/2,.076,.155,b_-start,.096,'sill')
  B(160+3.75*d,(start+b_)/2,.129,.086,b_-start,.006,'chalk')
 for y in row(a,b_,max(1,round((b_-a)/6))):B(160,y,.129,.107,min(b_-a,3.63),.008,'golden')
# No planting across a crossing, an entrance or a path out of either garden.
for y in (12,19,26,33,40,47,62,69,76,83,90,97,103,121,128,135,142,149,156,163,170,190,197,204,211,218,225,232,245,252,259):
 for x in (154.81,165.19):
  # The southernmost verge trees sit in the lawn itself.
  if x<156 and y in (12,19):
   B(154.135,y,.15,1.1,1.68,.028,'park')
   tree(154.07,y,.81)
   t=green.objects[-1];t.location.z=.17
   # Leave walking clearance beneath the lower canopy.
   low=min((t.data.vertices[k].co.z for face in t.data.polygons
            if t.data.materials[face.material_index].name.startswith('leaf')
            for k in face.vertices),default=3)
   if low>0:t.scale.z=max(t.scale.z,2.22/low)
   continue
  B(x,y,.151,1.32,1.32,.039,'grey')
  B(x,y,.19,1.09,1.09,.017,'bark')
  tree(x,y,.81);green.objects[-1].location.z=.201
for y in (15.5,43.5,72.5,100.5,131.5,159.5,193.5,221.5,255.5):
 for d in (-1,1):
  x=160+5.16*d
  o.cyl(x,y,.144,.092,5.36,'steel',9)
  B(x-.56*d,y,5.42,1.32,.17,.13,'frame')
  B(x-1.05*d,y,5.32,.7,.27,.13,'lamp')
  B(160+3.51*d,y,.129,.36,.89,.008,'frame')
  for j in range(6):B(160+3.51*d,y-.34+.136*j,.137,.327,.052,.006,'steel')
# Continuous shoulders around the east of the ring garden.
pavement(151.02,153.604,117,174,.112,'pave')
pavement(166.397,167.6,123,237,.104,'walk')
pavement(164,169,107.39,116.55,.123)
pavement(194,197.4,107.39,116.55,.167)

o.finish()
