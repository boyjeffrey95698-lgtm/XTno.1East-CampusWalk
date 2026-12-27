"""South gate is on a higher level than the flag square."""
mat('displayBlack','090a0e')
mat('led','f80e18')
mat('cloth','df1320')
mat('stars','ffd944')
def southSquare():
 o=Model('R06 门卫内路与下沉广场入口',road);B=o.box
 # A solid road prism, including the two descending approaches.
 def deck(a,b_,y0,y1,z,w):
  pts=[(a,y0,z),(b_,y0,w),(b_,y1,w),(a,y1,z)]
  o.add([(x,y,.012) for x,y,h in pts]+pts,[(4,5,6,7),(3,2,1,0)]+[(j,(j+1)%4,(j+1)%4+4,j+4) for j in range(4)],'road')
 deck(-34.5,34.5,-5,7.42,1.104,1.104)
 deck(-60.5,-34.5,-3.32,7.42,.078,1.104)
 deck(34.5,60.5,-3.32,7.42,1.104,.078)
 deck(-68.24,-60.5,-3.32,7.42,.078,.078)
 deck(60.5,72,-3.32,7.42,.078,.084)
 B(0,8.93,.016,15.7,3.02,1.098,'pave')
 for i in range(7):
  B(0,10.65+i*.42,.028,12.58,.42,.934-.146*i,'granite')
  B(0,10.815+i*.42,.962-.146*i,12.58,.062,.012,'sill')
 for d in (-1,1):
  for i in range(7):
   B(d*6.32,10.65+i*.42,.044,.25,.421,1.09-.146*i,'stone')
  n=len(o.v)
  chandelier(o,d*7.53,8.61)
  o.v[n:]=[(x,y,z+1.045) for x,y,z in o.v[n:]]
 # Solid entrance apron rising to the guardhouse.
 p=[(-16,-14,.078),(16,-14,.078),(16,-5,1.104),(-16,-5,1.104)]
 o.add([(x,y,.01) for x,y,z in p]+p,[(4,5,6,7),(3,2,1,0)]+[(k,(k+1)%4,(k+1)%4+4,k+4) for k in range(4)],'road')
 for d in (-1,1):
  for i in range(7):
   B(d*5.85,10.65+i*.42,.968-.146*i,.09,.42,.024,'sill')
 # Single LED face towards the south guardhouse. The rear is white enamel.
 mat('displayWhite','f9faf8')
 for x in (-.91,.91):
  B(x,9.16,1.1,.19,.23,.72,'steel')
  B(x,9.16,1.11,.36,.37,.075,'displayWhite')
 B(0,9.16,1.73,3.76,.27,1.24,'displayWhite')
 B(0,9.017,1.815,3.59,.035,1.07,'displayBlack')
 txt('F08 显示屏 我们一起上大学','我们一起上大学',0,8.978,2.35,3.21,.426,'led')
 o.finish()
 # Static export. The browser fits an animated fabric with printed stars
 # to the bounds of the cloth mesh, anchored at the pole.
 o=Model('F09 国旗',sign)
 for side in (-1,1):
  for x,z,r in [(.565,15.15,.338),(1.13,15.61,.111),(1.35,15.38,.111),(1.35,15.04,.111),(1.13,14.80,.111)]:
   a=pi/2 if r>.2 else math.atan2(15.15-z,.565-x)
   pts=[(x+cos(a+j*pi/5)*r*(1 if j%2==0 else .39),45.9+side*.025,z-1.31+sin(a+j*pi/5)*r*(1 if j%2==0 else .39)) for j in range(10)]
   o.add(pts,[tuple(range(10)) if side<0 else tuple(reversed(range(10)))],'stars')
 skin(o,lambda u,v:(3.45*u,45.9,12.14+2.3*v),52,24,'cloth')
 o.finish()
southSquare()
