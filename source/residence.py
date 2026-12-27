"""Residence elevations and the covered ground-level link, seen looking north."""
mat('bandPink','c0767a')
mat('banner','3f9ca1')
mat('curtain','919da4')
mat('paper','fffaf1')
mat('sealRed','ba102b')
def dorms():
 for tag,word,x,y,width in [('B04','学生公寓1',46,215,48),('B05','学生公寓2',117,214,66)]:
  o=Model(tag+' '+word,arch);B=o.box
  left=x-width/2;front=y-(17 if tag=='B04' else 17.5)
  side=1 if tag=='B05' else -1
  end=left if side>0 else left+width
  def pos(d):return end+side*d
  def lid(x0,y0,w,d,z):
   B(x0,y0,z-.75,w+.11,d+.11,.97,'bandPink')
   B(x0,y0,z-.82,w+.25,d+.25,.089,'sill')
   B(x0,y0,z+.22,w+.34,d+.34,.135,'grey')
   B(x0,y0,z+.355,w-.13,d-.13,.054,'charcoal')
   for sign_ in (-1,1):
    B(x0,y0+sign_*(d/2-.2),z+.395,w,.087,.206,'limestone')
  # Preserve two wings and a courtyard behind the stepped corner volume.
  wing(o,0+x,2*y-front-5.25,width,10.5,6)
  for u in [left+3.68,left+width-3.68]:
   B(u,y,0,7.36,2*(y-front)-20.91,20.7,'limestone')
   lid(u,y,7.36,2*(y-front)-21,20.7)
  B(x,y,.03,width-14.8,2*(y-front)-21,.076,'pave')
  B(pos((width+9.6)/2),front+5.87,0,width-9.6,9.31,22.52,'limestone')
  lid(pos((width+9.6)/2),front+5.87,width-9.6,9.31,22.52)
  B(pos(4.81),front+4.73,0,9.62,11.56,18.86,'limestone')
  lid(pos(4.81),front+4.73,9.62,11.56,18.86)
  B(pos(5.83),front+5.13,19.21,7.56,10.64,3.83,'limestone')
  lid(pos(5.83),front+5.13,7.56,10.64,23.04)
  for j in range(6):
   z=j*3.75+.91
   for dist in (5.56,7.83):
    bay(o,pos(dist),front-(1.052 if j<5 else .19),z,1.49,2.15)
   for dist in (1.11,4.61,8.15):
    a=end+side*(2.05 if j==5 else 0)
    B(a-side*.052,front+dist,z,.149,1.62,2.14,'glass')
    B(a-side*.138,front+dist,z+1.51,.061,1.65,.077,'steel')
    B(a-side*.134,front+dist,z,.06,.06,2.14,'steel')
   for start in row(9.61,width,round((width-9.61)/5.81)):
    for delta in (-1.03,1.03):
     u=pos(start+delta)
     bay(o,u,front+1.214,z,1.59,2.11)
     if (int(start*17)+j+int(delta*3))%5==0:
      B(u+.49,front+1.065,z,.46,.044,2.08,'curtain')
     bay(o,u,front+10.53,z,1.58,2.11,1)
   for dist in (11.71,14.26,16.91,19.47):
    a=end-side*.06
    B(a,front+dist,z,.142,1.33,1.99,'ink')
    B(a-side*.098,front+dist,z+1.32,.067,1.36,.06,'steel')
  for dist in [6.71]+row(9.61,width,round((width-9.61)/5.81)):
   fy=front-1.36 if dist<8 else front+.89
   x0=pos(dist);height=19.17 if dist<8 else 21.61
   o.cyl(x0,fy,.16,.079,height,'sill',10)
   for z in range(1,19,3):o.cyl(x0,fy,z,.106,.12,'grey',10)
   if dist<8:
    beam(o,(x0,fy,19.27),(x0,fy+.83,19.59),.101,'sill')
    o.cyl(x0,fy+.83,19.55,.081,2.59,'sill',10)
  # Outward elevations opposite the covered link.
  outer=pos(width)
  for j in range(6):
   z=.92+j*3.75
   for i,v in enumerate((3.2,6.33,9.33,12.56,15.68,18.83)):
    if j==5 and v>10 or side<0 and not j and i in (3,4):continue
    w=2.04 if i in (1,2,3) else 1.55
    B(outer+side*.06,front+v,z,.16,w,2.07,'glass')
    B(outer+side*.15,front+v,z+1.53,.06,w,.072,'steel')
    B(outer+side*.15,front+v,z,.06,.058,1.57,'steel')
    B(outer+side*.12,front+v,z-.085,.27,w+.12,.09,'grey')
  if side<0:
   v=front+14.12
   B(21.91,v,.5,.25,5.24,2.96,'foyer')
   for i in range(-2,3):B(21.76,v+i*1.26,.51,.09,.064,2.99,'frame')
   B(21.7,v,1.62,.06,5.16,.09,'jadePane')
   B(20.68,v,3.52,2.77,6.84,.21,'grey')
   B(20.66,v,3.74,2.8,6.87,.058,'steel')
   for i in range(4):B(21.05+i*.22,v,.06,1.9-.44*i,6.1-.19*i,.12*(i+1),'basalt')
  # The numbered panels face south, just outside the paired windows.
  u=pos(2.52);yf=front-1.145
  for j,c in enumerate(word[:4]):
   txt(tag+' 公寓题字 '+word+' '+str(j+1)+c,c,u,yf,15.04-j*1.98,1.21,1.28,'sealRed')
  digit='1' if tag=='B04' else '2';z=7.16
  stamp=txt(tag+' 公寓题字 '+word+' 5'+word[-1],digit,u,yf,z,.41 if digit=='1' else .58,.78,'sealRed')
  stamp.location.x-=sum(p[0] for p in stamp.bound_box)/8*stamp.scale.x
  seal=Model(tag+' 编号圆环',arch)
  for j in range(64):
   a=pi*j/32;d=pi*(j+1)/32
   beam(seal,(u+.641*cos(a),yf,z+.641*sin(a)),(u+.641*cos(d),yf,z+.641*sin(d)),.061,'sealRed')
  seal.finish()
  B(x,front-.12,3.24,6.22,3.19,.21,'sill')
  B(x,front+.99,.06,4.91,.56,3.11,'foyer')
  for u in range(-2,3):B(x+u,front+.68,.06,.105,.12,3.1,'steel')
  o.finish()
 o=Model('B08 学生公寓连廊',arch);B=o.box
 B(77,206.1,5.94,14.23,8.6,.51,'limestone')
 B(77,206.1,6.45,14.18,8.64,.13,'charcoal')
 for y in [201.8,210.4]:
  B(77,y,6.55,14.32,.17,.19,'grey')
  for x in [70.64,83.36]:
   B(x,y,.09,.61,.66,5.92,'limestone')
   B(x,y,.09,.72,.76,.39,'grey')
 B(77,201.37,5.11,14.08,.18,1.42,'banner')
 B(77,201.37,5.09,14.09,.19,.073,'sill')
 B(77,201.37,6.52,14.09,.19,.073,'sill')
 txt('B08 连廊横幅','创建文明宿舍  构建温馨家园',77,201.216,5.83,13.04,.86,'paper')
 B(76,211,.071,.105,28,.017,'golden')
 o.finish()
dorms()
