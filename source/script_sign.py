# Trace the supplied transparent calligraphy into extruded, self-contained geometry.
def school_sign():
 import numpy as np
 im=b.data.images.load(str(Path(__file__).with_name('school-script.png')))
 w,h=im.size
 pixels=np.empty(w*h*4,dtype='f')
 im.pixels.foreach_get(pixels)
 mask=np.pad(pixels.reshape((h,w,4))[::3,::3,3]>.49,1)
 b.data.images.remove(im)
 H,W=mask.shape
 # Directed edges keep filled cells to their left, including counters.
 links={}
 for dy,dx,start,end in [(0,-1,(0,1),(0,0)),(0,1,(1,0),(1,1)),(-1,0,(0,0),(1,0)),(1,0,(1,1),(0,1))]:
  for y,x in zip(*np.where(mask & ~np.roll(mask,(-dy,-dx),axis=(0,1)))):
   links.setdefault((x+start[0],y+start[1]),[]).append((x+end[0],y+end[1]))
 curve=b.data.curves.new('山东省新泰第一中学 · 手书','CURVE')
 curve.dimensions='2D';curve.fill_mode='BOTH';curve.extrude=.059
 while links:
  first=pos=next(iter(links));points=[]
  while True:
   points.append(pos);edges=links[pos];old=pos
   pos=edges.pop()
   if not edges:del links[old]
   if pos==first:break
  if len(points)<8:continue
  turns=[a for i,a in enumerate(points) if points[i-1][0]!=points[(i+1)%len(points)][0] and points[i-1][1]!=points[(i+1)%len(points)][1]]
  if len(turns)<4:continue
  path=curve.splines.new('POLY');path.use_cyclic_u=True;path.points.add(len(turns)-1)
  for j,(x,y) in enumerate(turns):
   left,right=turns[j-1],turns[(j+1)%len(turns)]
   x+=.19*(left[0]+right[0]-2*x);y+=.19*(left[1]+right[1]-2*y)
   path.points[j].co=((x/W-.5)*22.22,(y/H-.5)*3.04,0,1)
 mat('calligraphy','a2030e')
 curve.materials.append(mats['calligraphy'])
 ob=b.data.objects.new('B01 校名 · 山东省新泰第一中学',curve)
 sign.objects.link(ob);ob.location=(0,66.036,24.55);ob.rotation_euler.x=pi/2
 b.context.view_layer.objects.active=ob;ob.select_set(True);b.ops.object.convert(target='MESH');ob.select_set(False)
 assert len(ob.data.polygons)>100
school_sign()
