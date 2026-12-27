# Dining hall facade, cladding and clerestory
o=Model('B06a 幕墙分格与入口',arch,-27,228)
B=o.box
for j in range(1,12):
 B(-2.3,-31.02,5.6+j*1.25,49,.18,.052,'frame')
for x in (-28,24):
 for j in range(12):B(x,-29.62,5.1+j*1.4,3,.12,.022,'grout')
for x in row(-12,8,12):B(x,-35.5,4.44,.088,7.83,.1,'steel')
for x in (-13,8):B(x,-35,.05,1.21,2.56,3.9,'slate')
B(-2,-33,.07,11,4,.045,'mahogany')
for i in range(4):B(-2,-37-i*.65,.06,26,.65,.09-.018*i,'grey')
o.finish()
