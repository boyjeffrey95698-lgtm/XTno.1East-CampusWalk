"""Dining hall. Coordinates shared with the walkable west stairs in game.js."""
mat('canopyGlass','94b5be')
mat('fin','515d70')
mat('eastReveal','484e59')
mat('eastTread','686e74')
mat('eastScreen','27313b')
mat('wallCap','bbbfc3')
for k,alpha in [('eastScreen',.19),('canopyGlass',.52)]:
 mats[k].node_tree.nodes.get('Principled BSDF').inputs['Alpha'].default_value=alpha
 mats[k].diffuse_color=(*mats[k].diffuse_color[:3],alpha)
o=Model('B06 学生餐厅',arch)
B=o.box
# Keep the stairwell open to the second floor, under the eastern window bay.
for z,h,m in [(.03,4.97,'slate'),(5,4.2,'chalk')]:
 B(-27,228,z,58,55,h,m)
 B(9.39,228,z,1.22,55,h,m)
 B(5.39,233.1,z,6.78,44.8,h,m)
B(-23,228,9.2,66,55,12.41,'chalk')
B(5.39,200.72,5,6.78,.44,4.2,'chalk')
B(5.39,205.74,9.04,6.78,10.48,.16,'grey')
for y in (202,206,209):B(5.39,y,8.98,2.3,.19,.065,'lamp')
B(-23,228,21.61,65,54,.18,'grey')
B(-24,228,21.79,52,54,.94,'roof')
for x in range(-49,2):B(x,228,22.73,.074,54,.09,'steel')
for y in (218,223,228,233,238):
 for x in range(-35,-11,4):B(x,y,22.82,3.8,2.2,.17,'aqua')
for x in row(-55,9,16):
 for f in range(4):B(x,255.57,.6+5.23*f,3.48,.24,3.9,'ink')
for side,x in [(-1,-56),(1,10)]:
 for y in row(201,255,14):
  sill=9.15 if side<0 and abs(y-214)<3.2 else 6
  B(x+.07*side,y,sill,.2,2.88 if side==1 else 1.19,20.1-sill,'ink')
  for z in (10,15):B(x+.19*side,y,z,.12,3,.26,'fin')
# South curtain wall, transoms, vertical sun fins and three windows beside the name.
for i,x in enumerate(row(-56,-7,28)):
 for j in range(3):
  z=5.79+4.99*j
  B(x,200.37,z,1.74,.32,4.92,'ink' if (i+j)%5 else 'glass')
  B(x,200.15,z+3.56,1.72,.17,.12,'fin')
  B(x,200.15,z,1.74,.22,.52,'fin')
 B(x-.84,200.04,5.74,.175,.61,14.99,'fin')
for x in (2.3,4.83,7.36):
 B(x,200.42,6.23,1.21,.21,13.8,'ink')
 for z in (10.65,15.33):B(x,200.26,z,1.22,.14,.44,'fin')
for i,c in enumerate('学生餐厅'):txt('B06 名称',c,-3,200.34,16.84-i*2.16,1.27,1.42)
B(-26,193.015,.018,72,14.97,.077,'pave')
B(-59,236.25,.018,6,38.5,.077,'pave')
def door(x,y,z,w):
 B(x,y,z,w,.25,3.24,'foyer')
 for u in range(7):B(x-w/2+w*u/6,y-.145,z,.067,.09,3.25,'steel')
 for h in (1.02,2.59):B(x,y-.17,z+h,w,.081,.092,'steel')
door(-28,200.32,.335,15)
for x in (-51,-48,-44,-41,-17,-14,-11,-8,-5,-2):
 z=2.28 if x<=-48 else .68
 B(x,200.37,z,1.08,.31,4.09-z,'ink')
 B(x,200.15,2.85,1.08,.16,.09,'steel')
for i in range(2):B(-28,195.46+i*.28,.095,25-i*.5,9.92-i*.56,.12*(i+1),'granite')
# The west edge of the glass terminates on the stair enclosure.
B(-30.80,192.18,4.02,28.6,.51,.38,'grey')
B(-17.55,192.19,.095,2.1,.57,4,'grey')
B(-30.75,196.13,4.43,28.5,8.64,.082,'canopyGlass')
for x in row(-45,-16.5,19):B(x,196.12,4.19,.104,8.74,.244,'steel')
for i in range(7):B(-30.75,191.83+1.43*i,4.31,28.5,.095,.134,'steel')
# West: climb toward the corner, turn north and cross a half landing.
def stairs(x,y,dx,dy,n,width,z):
 for i in range(n):
  h=z+.16*(i+1)
  u=x+dx*(i+.5);v=y+dy*(i+.5)
  B(u,v,.08,abs(dx) or width,abs(dy) or width,h-.08,'granite')
  B(u-dx*.40,v-dy*.40,h-.028,.055 if dx else width,.055 if dy else width,.03,'sill')
 for s in (-1,1):
  u=x+(width/2-.16)*s*int(dy!=0);v=y+(width/2-.16)*s*int(dx!=0)
  beam(o,(u,v,z+.98),(u+n*dx,v+n*dy,z+.98+n*.16),.058,'steel')
  for i in range(0,n+1,2):o.cyl(u+dx*i,v+dy*i,z+i*.16,.04,1,'steel',8)
stairs(-45,196.5,-.5,0,12,7,.095)
B(-56.5,196.5,.08,11,7,1.935,'granite')
B(-53.5,200.25,.08,5,.5,1.935,'granite')
B(-53.54,192.44,.07,17.12,1.12,4.28,'grey')
B(-53.54,192.44,4.35,17.21,1.19,.105,'wallCap')
for i in range(8):
 x=-60.84+i*1.34
 B(x,191.84,.78,.55,.11,2.51,'ink')
 B(x,191.77,2.62,.56,.056,.064,'steel')
stairs(-59,200,0,.45,10,6,2.015)
B(-59,205.5,.08,6,2,3.535,'granite')
stairs(-59,206.5,0,.45,10,6,3.615)
B(-59,214,.08,6,6,5.135,'granite')
# Tall solid parapet continues around the bend and rises with each flight.
def parapet(a,b,za,zb,width,base,m):
 verts=[(x,y,z) for x in (-61.91-width/2,-61.91+width/2)
        for y,z in [(a,base if base else za-.12),(b,base if base else zb-.12),(b,zb),(a,za)]]
 o.add(verts,[(3,2,1,0),(4,5,6,7),(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7)],m)
westDoorHeight=3.35
# Wall coping follows the flights and meets the west door lintel.
profile=[(193,4.355)]+[(y,h+westDoorHeight-.1) for y,h in
 [(200,2.015),(204.5,3.615),(206.5,3.615),(211,5.215),(217,5.215)]]
for (a,za),(endY,zb) in zip(profile,profile[1:]):
 parapet(a,endY,za,zb,.38,.08,'grey')
 parapet(a,endY,za+.1,zb+.1,.46,None,'wallCap')
B(-59,216.88,5.215,5.86,.22,westDoorHeight-.1,'grey')
B(-59,216.88,5.215+westDoorHeight-.1,5.9,.26,.1,'wallCap')
# At the landing turn right. Door frames run north/south in the west facade.
B(-56.035,214,5.215,.095,4.62,westDoorHeight,'foyer')
for j in range(-2,3):B(-56.105,214+1.13*j,5.215,.074,.066,3.35,'steel')
for z in (5.24,6.37,7.84,8.52):B(-56.11,214,z,.079,4.64,.075,'steel')
for y in (213.83,214.17):B(-56.18,y,6.05,.052,.05,.63,'sill')
# Shadowed eastern stair entirely beyond the building line. No exterior flight.
B(5.39,200.59,.095,6.76,.03,4.9,'eastScreen')
B(5.39,205.39,.02,6.78,9.78,.075,'pave')
for x in (2.085,8.695):B(x,205.52,.095,.16,9.86,8.85,'eastReveal')
for i in range(28):
 h=.095+.18*(i+1)
 B(5.39,201.26+.32*i,.068,6.46,.32,h-.068,'eastTread')
 B(5.39,201.119+.32*i,h-.03,6.46,.038,.03,'wallCap')
for x in (2.38,5.39,8.4):
 beam(o,(x,201.1,1.07),(x,210.06,6.11),.055,'steel')
 for i in range(0,29,3):o.cyl(x,201.1+i*.32,.095+.18*i,.042,1,'steel',8)
B(5.39,210.38,.08,6.46,.64,5.055,'eastTread')
door(5.39,210.52,5.135,5.62)
# Tree pits set back from both stair approaches, preserving the central axis.
state=random.getstate()
for x in (-55,-47,-12,-5):
 o.cyl(x,187.7,.094,1.18,.027,'grey',24)
 o.cyl(x,187.7,.121,1.05,.015,'mulch',24)
 tree(x,187.7,.68)
 green.objects[-1].location.z=.132
random.setstate(state)
o.finish()
