"""Open east and west porticos, linked to both parking floors."""
for k,c in dict(walkTile='a46763',paleTile='dbd1bf',tactile='e4ba68',entryLamp='fff1d1',doorGlass='426078').items():mat(k,c)
def portico(d):
 o=Model('B01e 三孔连廊与架空层 '+('东' if d==1 else '西'),arch);B=o.box
 # A three-storey gallery on four piers with a blue vaulted roof.
 B(d*58.18,85.46,3.43,5.18,16.25,10.26,'cream')
 for a in [78.14,83.02,87.9,92.78]:
  if a in (83.02,87.9):
   # Two square columns just inside the facade leave the gallery open behind them.
   B(d*60.74,a,.134,.54,.54,3.296,'limestone')
   B(d*60.74,a,.134,.62,.62,.23,'granite')
   B(d*60.74,a,3.29,.66,.66,.14,'limestone')
  else:
   B(d*58.32,a,.105,5.42,.56,3.4,'limestone')
   B(d*58.3,a,.109,5.58,.67,.28,'granite')
  B(d*60.9,a,3.45,.36,.51,10.36,'panel')
 for face in (-1,1):
  for f in range(3):
   z=4.19+3.34*f
   for a in [80.58,85.46,90.34]:
    x=d*(58.18+face*2.641)
    B(x,a,z,.147,4.26,2.12,'doorGlass')
    for k in range(-2,3):B(x+d*face*.11,a+k*.826,z,.078,.066,2.16,'silver')
    B(x+d*face*.118,a,z+1.51,.09,4.24,.074,'silver')
 for a in (80.58,85.46,90.34):
  B(d*58.36,a,3.392,2.9,.14,.055,'entryLamp')
 for u in (55.5,60.84):B(d*u,85.46,13.71,.28,16.29,.271,'silver')
 vault(o,58.18*d,85.46,13.98,5.42,16.04,1.51,'aqua')
 # Plain poured concrete beneath both galleries, continuous asphalt
 # from the line of the facade to the respective campus drive.
 B(d*39.8,85.46,.035,42.66,38.95,.099,'concrete')
 limit=72 if d>0 else 62.25
 B(d*(limit+61.13)/2,85.46,.005,limit-61.13,16.24,.069,'road')
 for a in (79.15,83.46,87.46,91.77):
  B(d*58.17,a,.134,5.92,.017,.002,'bluestone')
 B(d*60.93,85.46,.134,.023,16.15,.002,'bluestone')
 # Each courtyard has its own checkerboard and two drains.
 for i in range(16):
  for j in range(6):
   B((19.2+(i+.5)*2.25)*d,78.71+(j+.5)*2.25,.134,2.249,2.249,.016,'walkTile' if (i+j)%2 else 'paleTile')
 for a in (78.12,92.8):
  B(d*37.2,a,.134,36,1.16,.023,'granite')
  for i in range(36):B((19.25+i)*d,a,.157,.025,1.16,.006,'frame')
  for i in range(6):
   for j in range(8):B((22+6*i)*d,a-.37+j*.1,.16,.43,.045,.009,'frame')
 for a in (70.9,100.06):
  B(37.48*d,a,.134,37.94,13.26,.011,'concrete')
  for k in range(6):B(d*(21+6*k),a,2.83,.31,10.04,.211,'stone')
 # Inward-facing classroom windows, vertical piers, drainpipes and AC fans.
 for side in (-1,1):
  a=85.475+side*9.18
  for i in range(8):
   x=d*(19.45+i*4.68)
   B(x,a,3.02,.35,.52,17.88,'porcelainTile')
   B(x+.22*d,a-side*.25,.19,.082,.087,20.51,'silver')
   for f in range(5):
    z=4.1+f*3.38
    B(x+2.33*d,a,z,4.23,.21,2.07,'doorGlass')
    for j in range(5):B(x+(.32+j)*d,a-side*.135,z,.057,.07,2.07,'silver')
    B(x+2.33*d,a-side*.145,z+1.45,4.24,.065,.061,'silver')
    B(x+2.33*d,a-side*.075,z-.134,4.31,.235,.132,'sill')
    B(x+.41*d,a-side*.4,z-.28,.86,.46,.64,'ac')
    for j in range(12):
     t=j*pi/6
     beam(o,(x+.41*d,a-side*.65,z+.035),(x+.41*d+.237*cos(t),a-side*.65,z+.035+.237*sin(t)),.102,'vent')
  # The banner copy uses verified lines from the school inscription.
  for z,words in [(9.83,'好学深思　勤奋踏实　恒心向上　全面发展'),(13.21,'尊师爱生　文明礼貌　严细实恒　艰苦奋进')]:
   B(37.8*d,a-side*.47,z,29.8,.08,.65,'signInk')
   for j in (-1,1):
    banner=txt('B01 内院横幅',words,37.8*d+j*7.19,a-side*.55,z+.329,12.86,.406,'chalk')
    banner.rotation_euler.z=pi if side<0 else 0
 for i in range(5):
  a=78.3+i*3.57
  for f in range(5):
   z=4.08+3.38*f
   B(18.56*d,a,z,.18,3.02,2.08,'doorGlass')
   for j in (-1,0,1):B(18.69*d,a+.91*j,z,.07,.053,2.09,'silver')
   B(18.7*d,a,z+1.48,.08,3.06,.05,'silver')
  B(18.56*d,a-1.68,.14,.55,.32,20.49,'porcelainTile')
 for a in (78.14,83.02,87.9,92.78):
  B(55.43*d,a,3.42,.32,.51,10.36,'porcelainTile')
 for a in (77.89,93.03):B(55.22*d,a,.141,.11,.1,13.58,'silver')
 for a in (76.22,94.68):
  for i in range(7):
   u=20.12+4.68*i
   B(u*d,a,.135,.45,.5,3.03,'panel')
   B(u*d,a,.135,.49,.53,.45,'granite')
 o.finish()
portico(1)
portico(-1)
