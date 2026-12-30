"""V28. Distances in metres. Pitch centre 249,180; north +Y."""
for key,color in dict(throwField='667740',throwRim='bda280',shotIron='75726b',runClay='bf5b4d',
                      pitSand='e6ba74',pitEdge='dece9d',flagPlinth='763338',flagStone='985049',
                      bleacherMint='bde2ba',bleacherIce='7cdced',bleacherGold='edbb55').items():mat(key,color)
def throwing():
 for side in (-1,1):
  o=Model('S12 铅球扇区 '+('西' if side==-1 else '东'),sport)
  x,y=249+26.2*side,123.82
  def point(radius,t):
   a=.6095*t
   return x-side*radius*cos(a),y-radius*sin(a)
  # Keep a red corridor between the arcs and leave both inner lane lines clear.
  rim=[point(1.14,0)]+[point(24.25,i/48) for i in range(49)]+[point(1.14,1)]
  o.extr(rim,.221,.012,'throwField')
  for j,(a,d) in enumerate(zip(rim,rim[1:])):
   o.line(*a,*d,.231,.084,'throwRim',.009)
  o.cyl(x,y,.221,1.109,.019,'shotIron',48)
  o.cyl(x,y,.24,1.064,.01,'concrete',48)
  o.arc(x,y,.25,1.018,.113,'chalk',-.84 if side<0 else pi-.23,.23 if side<0 else pi+.84,24,.084)
  o.finish()
def east_stand():
 o=Model('S07 东看台 · 九段彩阶',sport);B=o.box
 for j in range(9):
  y=109+j*16
  paint=['bleacherIce','bleacherGold','bleacherMint'][j%3]
  for k in range(5):
   B(304.55+k*.90,y,.11,.90,16,.07+.322*(k+1),paint)
   B(304.126+k*.90,y,.18+.322*(k+1)-.043,.052,16,.043,paint)
  for z in (.41,1.16):B(303.8,y,z,.06,16,.061,'chalk')
  for yy in row(y-8,y+8,50):B(303.8,yy,.17,.04,.04,1,'chalk')
  for yy in row(y-8,y+8,6):B(308.52,yy,1.78,.079,.079,1.64,'steel')
  for z in (2.01,3.42):B(308.52,y,z,.07,16,.063,'steel')
  for k in range(1,9):B(308.52,y,2.01+k*.156,.019,16,.015,'grey')
  for yy in row(y-8,y+8,35):B(308.52,yy,2.01,.017,.017,1.41,'grey')
  if j%2==1:
   o.cyl(308.29,y,1.79,.087,9.2,'chalk',10)
   B(308.22,y,10.88,.31,1.43,.21,'frame')
   B(308.045,y,10.84,.061,1.27,.17,'entryLamp')
 o.finish()
 # West practice runway is kept clear of the oval and the judge's steps.
 o=Model('S07a 西侧助跑道',sport)
 o.box(199.64,181,.18,1.32,64.74,.015,'runClay')
 for d in (-1,1):o.box(199.64+.64*d,181,.195,.045,64.74,.006,'lane')
 o.box(199.64,217.62,.18,3.52,8.47,.02,'pitEdge')
 o.box(199.64,217.62,.20,3.31,8.25,.01,'pitSand')
 o.finish()
 for index,(x,lo,hi) in enumerate(((297.39,144,215),(301.17,137,222)),1):
  o=Model('S13 双向跳远 '+str(index),sport)
  B=o.box
  B(x,(lo+hi)/2,.18,1.32,hi-lo,.013,'runClay')
  for d in (-1,1):
   B(x+.64*d,(lo+hi)/2,.193,.043,hi-lo,.006,'lane')
   y=lo if d<0 else hi
   B(x,y-d*1.82,.193,1.24,.2,.008,'white')
   B(x,y-d*1.67,.193,1.24,.095,.008,'flagPlinth')
   B(x,y+d*3.85,.18,3.16,7.7,.04,'pitEdge')
   B(x,y+d*3.85,.219,2.94,7.5,.009,'pitSand')
  o.finish()
def field_poles():
 # Diagonal plinth in the SE corner faces the pitch. The reference shows bare poles.
 o=Model('S14 东南角升旗台 · 三杆',sport,299.1,89.8)
 for k in range(3):
  o.box(0,0,.18+.138*k,8.12-.54*k,3.24-.54*k,.138,'flagStone' if k==2 else 'flagPlinth')
 for x in (-2.42,0,2.42):
  h=14.4 if not x else 12.8
  o.cyl(x,0,.594,.32,.127,'sill',16)
  o.cyl(x,0,.721,.138,.24,'steel',16)
  o.cyl(x,0,.961,.076,h,'grey',16)
  o.cyl(x,0,.961+h,.102,.146,'golden',12)
  o.cyl(x,.119,1.78,.009,h-.89,'frame',6)
  o.box(x,.086,1.81,.09,.16,.16,'silver')
 o.finish().rotation_euler.z=pi/4
throwing()
east_stand()
field_poles()
