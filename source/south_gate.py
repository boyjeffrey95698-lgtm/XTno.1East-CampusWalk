"""South approach, facing north. Horizontal gate sill at z=1.104."""
for key,color in dict(gatePaving='b5b3ae',gateRock='8f776b',gateRock2='ab9484',gateIron='252a2f',gateGold='ecb739',gateRoof='9d3b31',gateTile='763535',gateIvory='dfd5c3',gatePrint='677786').items():mat(key,color)
o=Model('F02a 南门 · 两侧岗亭和石柱',sign);B=o.box
def booth(x):
 y=-1.61
 B(x,y,.026,6.42,4.53,1.2,'grey')
 B(x,y,1.21,6.22,4.39,2.72,'gateIvory')
 for d in (-1,1):
  B(x,y+2.209*d,1.93,6.18,.105,1.62,'glass')
  for i in range(-4,5):B(x+i*.735,y+2.28*d,1.91,.076,.105,1.68,'chalk')
  B(x+3.12*d,y,1.94,.095,4.34,1.62,'glass')
  for i in range(-3,4):B(x+3.19*d,y+i*.66,1.93,.09,.075,1.65,'chalk')
  for z,h in [(1.86,.105),(3.23,.052),(3.54,.115)]:
   B(x,y+2.28*d,z,6.4,.14,h,'chalk')
   B(x+3.17*d,y,z,.14,4.59,h,'chalk')
  for e in (-1,1):B(x+d*3.067,y+e*2.159,1.21,.21,.23,2.61,'limestone')
 # Narrow inset door facing the security lane.
 inner=x-math.copysign(3.26,x)
 B(inner,y+.74,1.12,.093,1.24,2.45,'gateIron')
 B(inner-math.copysign(.059,x),y+.74,1.27,.046,1.04,2.15,'aqua')
 B(x,y,3.79,7.07,5.14,.15,'chalk')
 B(x,y,3.929,7.24,5.28,.106,'gateTile')
 def hip(z,w,h):
  return [(x+w*i,y+h*j,z) for i,j in [(-1,-1),(1,-1),(1,1),(-1,1)]]
 foot=hip(4.029,3.6,2.61)
 ridge=hip(4.93,1.49,.46)
 o.add(foot+ridge,[(i,(i+1)%4,(i+1)%4+4,i+4) for i in range(4)]+[(4,5,6,7)],'gateRoof')
 for i in range(4):
  beam(o,foot[i],ridge[i],.058,'gateTile')
  beam(o,ridge[i],ridge[(i+1)%4],.058,'gateTile')
 for i in range(1,8):
  t=i/8
  q=hip(4.029+.901*t,3.6-2.11*t,2.61-2.15*t)
  for j in range(4):beam(o,q[j],q[(j+1)%4],.016,'gateTile')
for d in (-1,1):
 booth(d*19.12)
 for x in [d*15.05,d*10.96]:
  B(x,-3.64,.02,1.23,1.32,1.23,'gateRock')
  for i in range(5):
   B(x,-3.64,1.25+i*.39,1.05,1.1,.39,'gateRock')
   B(x,-3.64,1.25+i*.39,1.155,1.21,.342,'gateRock2' if i%2 else 'gateRock')
  B(x,-3.64,3.2,1.23,1.3,.13,'gateIvory')
  B(x,-3.64,3.33,.85,.91,.087,'gateIron')
  globe(o,x,-3.64,3.74,.342)
 x=d*22.91
 o.cyl(x,-3.54,.02,.142,10.56,'steel',12)
 for j in range(4):
  a=j*pi/2
  beam(o,(x,-3.54,9.58),(x+cos(a)*.92,-3.54+sin(a)*.92,9.9),.055,'steel')
  B(x+.88*cos(a),-3.54+.88*sin(a),9.8,.52,.31,.39,'frame',a)
  B(x+1.05*cos(a),-3.54+1.05*sin(a),9.86,.042,.5,.28,'lamp',a)
 for x in row(25,61,7):
  B(d*x,-3.95,.81,4.57,.3,1.11,'frame')
  for sgn in (-1,1):B(d*x+sgn*1.85,-3.95,.02,.096,.098,1,'frame')
  B(d*x,-4.15,.91,4.32,.13,.92,'chalk')
  tree(d*x,-7.93,.73,plant=False)  # preserve the planting seed beyond the entrance
o.finish()
o=Model('F02b 南门 · 伸缩门与行人通道',sign);B=o.box
# Wheels, alternating diagonal linkages and arched stainless top rails.
for j in range(25):
 x=-10.21+.8*j
 for d in (-1,1):
  beam(o,(x,-3.71+.044*d,1.31 if d==1 else 2.47),(x+.8,-3.71+.044*d,2.47 if d==1 else 1.31),.042,'gateIron')
 o.cyl(x,-3.71,1.105,.092,.15,'gateIron',8)
 B(x,-3.71,1.24,.046,.151,1.4,'gateIron')
 for i in range(6):
  def gate_arch(k):return (x+.4-.4*cos(k*pi/6),-3.71,2.64+.31*sin(k*pi/6))
  beam(o,gate_arch(i),gate_arch(i+1),.033,'gateIron')
 B(x+.4,-3.794,1.84,.099,.048,.092,'steel')
for x in (-10.26,9.98):
 B(x,-3.71,1.11,.74,.76,1.77,'gateIron')
 B(x,-4.1,1.51,.54,.034,.93,'silver')
 B(x,-4.14,2.05,.37,.046,.15,'red')
# Notice boards sit just behind the gate. Keep both side lanes free.
for d in [-1,1]:
 for j in range(4):
  x=d*(6.09+1.1*j)
  for side in (-1,1):B(x+side*.394,-2.86,1.1,.052,.12,1.43,'frame')
  B(x,-2.87,1.47,1.044,.09,1.27,'chalk')
  B(x,-2.93,1.54,.95,.04,1.13,['blue','tileRed','gateGold','aqua'][j])
  for n in range(6):B(x,-2.961,2.49-.142*n,.72 if n else .52,.018,.043,'chalk')
# West shade canopy, open below.
for x in (-10.1,-8.16):
 for y in (-5.75,-7.22):o.cyl(x,y,.53,.034,2.56,'steel',8)
B(-9.13,-6.49,3.08,2.35,1.88,.125,'gateRoof')
B(-9.13,-6.49,3.204,1.8,1.39,.145,'tileRed')
B(-9.13,-6.62,.53,1.99,.9,1.48,'gateRock')
B(-9.13,-7.1,1.02,1.94,.08,.79,'chalk')
o.finish()
o=Model('F02c 校外广场 · 移动护栏与安全桩',sign);B=o.box
# Preserve the campus asphalt without crossings. Only the external street has a zebra crossing.
for a,bound in [(-490,-4.5),(4.5,710)]:B((a+bound)*.5,-26,.079,bound-a,.19,.014,'golden')
for y in (-30,-22):
 for x in range(-490,710,7):
  if abs(x)>6:B(x,y,.079,3.72,.125,.012,'chalk')
for j in range(15):B(0,-18.5-j*1.04,.096,8.65,.49,.008,'chalk')
for d in [-1,1]:
 for j in range(3):
  x=d*(3.04+4.41*j)
  for z in (.19,1.306):B(x,-14.73,z,3.69,.11,.085,'gateGold')
  for i in range(6):
   u=x-1.8+.60*i
   for e in [-1,1]:
    beam(o,(u,-14.73+e*.04,.22 if e==1 else 1.31),(u+.6,-14.73+e*.04,1.31 if e==1 else .22),.031,'gateIron')
  for e in [-1,1]:
   u=x+e*1.76
   B(u,-14.73,.186,.09,.134,1.2,'gateGold')
   for z in (.46,.96):B(u,-14.73,z,.101,.14,.165,'gateIron')
   B(u,-14.73,.105,.19,.61,.09,'gateIron')
  if j==1 or j==0 and d<0:
   B(x,-14.87,.341,3.25,.082,.962,'gatePrint')
   B(x,-14.92,.391,3.15,.04,.862,'gateIvory')
   for k in range(3):
    for n in range(7):B(x+(k-1)*1.01,-14.952,1.153-.096*n,.83 if n else .63,.015,.024 if n else .056,'gatePrint' if n else 'tileRed')
 for j in range(7):
  u=d*(1.2+j*2.28)
  o.cyl(u,-17.52,.063,.149,.865,'gateGold',12)
  for z in (.24,.51):o.cyl(u,-17.52,z,.155,.172,'gateIron',12)
 # Broad unobstructed grey paving, no bicycle models or stall markings.
 B(d*42.5,-9.85,.006,47,10.28,.069,'gatePaving')
 for i in range(9):
  x=d*(22.5+7.5*i)
  tree(x,-16,rr(.78,1),plant=i<6)
  if i>=6:continue
  t=green.objects[-1];t.location.z=.09;t.scale=(.59,.59,.76+.045*cos(i*2.85))
  B(x,-16,.062,1.6,1.6,.048,'sill')
  B(x,-16,.11,1.42,1.42,.01,'mulch')
o.finish()

