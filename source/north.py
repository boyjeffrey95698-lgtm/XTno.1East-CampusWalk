def plaza_north():
 o=Model('R03 北广场 · 方树池、盲道和路灯',road);B=o.box
 B(3,146,.019,132,62,.06,'sand')
 for x in range(-56,67,8):
  if x==0:continue
  for y in range(122,173,8):
   B(x,y,.081,1.56,1.56,.026,'sill')
   B(x,y,.108,1.33,1.33,.014,'frame')
   tree(x,y,.61)
   t=green.objects[-1];t.scale=(rr(.38,.51),.46,rr(.79,1.08))
   o.cyl(x,y,.12,.116,1.28,'chalk',10)
  B(x+2.7,146,.081,.23,61,.01,'golden')
 for y in (120,144,168):B(3,y,.08,131,.24,.009,'golden')
 for x in (-40,-8,24,56):
  for y in (119.45,152,174.4):
   o.cyl(x,y,.09,.087,6.12,'steel',10)
   for d in (-1,1):
    beam(o,(x,y,5.71),(x+.82*d,y,6.27),.065,'frame')
    B(x+.83*d,y,6.21,.69,.37,.105,'lamp')
    B(x+.83*d,y,6.32,.72,.41,.083,'frame')
 for x in range(-60,65,6):
  B(x,180,.075,5.99,.094,.012,'golden')
 for y in range(60,256,6):
  if abs(y-111)>7:B(76,y,.075,.111,4.1 if abs(y-180)<8 else 6,.011,'golden')
 for x in (-62.8,68.8):
  B(x,146,.08,.19,61.88,.064,'sill')
  for y in range(119,177,9):B(x-.4,y,.091,.45,.92,.011,'frame')
 for y in (115.2,176.8):B(3,y,.08,131.72,.23,.052,'sill')
 o.finish()
plaza_north()
