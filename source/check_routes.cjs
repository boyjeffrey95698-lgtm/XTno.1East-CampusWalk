const fs=require('fs'),path=require('path'),assert=require('assert');
const base=process.argv[2]||path.resolve(__dirname,'..');
const code=fs.readFileSync(path.join(base,'source/game.js'),'utf8')
const glb=fs.readFileSync(path.join(base,'Xintai_East_v28.glb'))
const world=JSON.parse(glb.subarray(20,20+glb.readUInt32LE(12)).toString())
const trees=world.nodes.filter(n=>n.name?.startsWith('G_乔木')).map(n=>[n.translation[0],-n.translation[2]])
assert(trees.length>200)
const [free,grade,floor]=Function('treeLoc','const {hypot,abs,cos,sin,min,max,PI:pi}=Math,clamp=(x,a,b)=>min(b,max(a,x));let '+code.slice(code.indexOf('block=[['),code.indexOf('function canStep'))+'; return [free,underWing,floorAt]')(trees)
for(const [x,y,dx,dy] of [[84.91,83.67,0,-28.62],[85.45,37.78,0,17.27],[85.45,55.05,78,0],[85.45,55.05,0,17],[85.45,37.78,0,-14],[76,83.67,9.42,0]]){
 for(let i=0;i<=1000;i++)assert(free(x+dx*i/1000,y+dy*i/1000),'blocked '+[x,y,dx,dy,i])
}
for(const side of [-1,1]){
 assert(!free(side*2.44,9.16),'LED edge')
 for(let i=0;i<=80;i++)assert(free(side*2.85,7+i/10),'gate stair access')
}
for(const [x,y] of [[86,95],[87,29],[105,27],[119,24],[105,69]]) assert(!free(x,y))
console.log('Entrance, paths, steps, hedge and facade collision OK with',trees.length,'trees')


for(let i=0;i<=1440;i++){
 const a=Math.PI*i/720
 assert(free(118+19.65*Math.cos(a),145.5+19.65*Math.sin(a)),a+' ring obstruction')
 const x=80+i/12
 for(const y of [111.85])assert.equal(free(x,y),true,[x,y].join(','))
 if(x>80&&x<196)assert.equal(floor(x,112),x<156?.09:x<=164?.127:x<169?.123:x<194?.16:.167)
}
console.log('Full ring and level cross street OK')

function route(name,points){
 let last,heights=[]
 for(let i=1;i<points.length;i++){
  const [x,y]=points[i-1],[a,b]=points[i]
  for(let k=0;k<=200;k++){
   const u=x+(a-x)*k/200,v=y+(b-y)*k/200,h=floor(u,v)
   assert(free(u,v),name+' obstacle '+[u,v])
   assert(last==null||Math.abs(last-h)<.34,name+' ledge '+[u,v,h,last])
   last=h;heights.push(h)
  }
 }
 console.log(name,Math.min(...heights),Math.max(...heights))
}
route('ramp',[[-20.64,59.56],[-13.43,59.56],[-9,63.05],[-8.4,63.5],[-6,64.1],[0,64.1]])
route('front',[[0,54],[0,64.5]])
route('rear',[[0,125],[0,105.8]])
route('north',[[118,179],[118,165.15]])
route('south east',[[144.75,112],[144.75,119.4],[132.34,131.55]])
route('south west',[[85.75,112],[85.75,119.4],[102.42,133.11]])
assert(floor(118,145.5)>floor(98,145.5)+.4)

for(let d of [-1,1]){
 for(let y of [80.58,85.46,90.34])route('gallery',[[d*67,y],[d*54.92,y],[d*54.92,85.46],[d*19,85.46]])
 for(let y of [70.9,100.06])route('parking',[[d*54.92,85.46],[d*54.92,y],[d*19,y]])
}
for(let a of [-4.3,4.3])route('flag',[[a,0],[a,42]])
route('garden turn right',[[76,83.67],[84.91,83.67],[84.91,55.05],[160,55.05]])
route('south garden access',[[76,25.92],[84.91,25.92],[84.91,55.05]])
route('gate to track',[[159,111.85],[181.5,111.85],[204,111.85],[204,96],[204,75]])
route('gate to WC',[[159,111.85],[173,111.85],[173,82.1]])
route('bank',[[76,53],[85.45,53]])
route('west gate straight',[[154,111.85],[206,111.85]])
for(const d of [-1,1]){
 route('diagonal',[[d*54,4.2],[d*54,10.2],[d*26,31],[d*4,40]])
 route('axis',[[d*4.4,4],[d*4.4,47]])
}
for(let j of [-2.4,0,2.4]){
 route('south route',[[-65,4.12+j],[75,4.12+j],[82,3+j],[321,3+j]])
 route('avenue',[[160+j,3],[160+j,278]])
}
for(let x of [-65.25,76,321,15])route('north-south',[[x,x===15?180:4],[x,x===321?278:267]])
for(let [y,a,b] of [[53,-65,76],[111,-65,155],[180,-65,165],[239,15,160],[267,-65,160],[278,160,321]])route('cross street',[[a,y],[b,y]])
for(let [x,y] of trees){
 assert(!(x>=156&&x<=164&&y>0&&y<278),'avenue tree '+[x,y])
 assert(!(x>72&&x<321&&y>-2.15&&y<7.25),'south tree '+[x,y])
 assert(!(x>=-65&&x<=72&&y>1.25&&y<7.42),'guard tree '+[x,y])
}
for(let y=9;y<122.7;y+=.1)assert.equal(free(169,y),y>=107.39&&y<=116.55)
for(let a of [204,229,254,279,296])route('court stairs',[[a,88],[a,75]])


for(let y=9;y<76;y+=.2)assert(!free(169,y))
for(let y=177;y<=183;y+=.2)for(let x=168;x<192;x+=.2)assert(!free(x,y))
const spots=Function('const pi=Math.PI;'+code.slice(code.indexOf('const gateSpawn='),code.indexOf('let x,y,h=0'))+';return spots')()
for(const [name,x,y] of spots)assert(free(x,y),name+' is blocked')
console.log(spots.length,'destinations, sports centre and fence OK')

for(const d of [-1,1])for(const f of [.16,.5,.84]){
 let prev,drops=0
 for(let n=0;n<=1700;n++){
  const t=n/100,v=f*(7.45-.12*t),x=d*(43.1-1.24*t+v),y=7.42+t+1.24*v,z=floor(x,y)
  assert(free(x,y),'side stairs blocked at '+[x,y])
  if(prev!==undefined&&Math.abs(prev-z)>1e-7){
   assert(prev-z>.13&&prev-z<.14,[t,x,y,prev,z])
   drops++
  }
  prev=z
 }
 assert.equal(drops,5)
}
for(const y of [26.5,58.5]){
 for(const x of [184,196,208]){
  assert(!free(x,y)&&!free(x-4.79,y)&&!free(x+4.79,y))
  assert(free(x-5.8,y)&&free(x+5.8,y))
  assert.equal(floor(x+4.4,y-9.9),2.187)
  assert(free(x,y-1)&&free(x,y+1))
 }
}
for(const y of [16,26,36,46,56,66])assert(!free(174,y))
assert(!free(184,73)&&!free(180,73)&&!free(188,73)&&free(184,70))
for(let y=11;y<75;y++)assert.equal(floor(175.6,y),2.182)
for(const x of [190,202,214])route('between enlarged nets',[[x,14],[x,70]])
route('court to blue hut',[[204,85],[204,68],[184,68],[184,70.5]])
route('tree aisle',[[176.5,11],[176.5,69]])
console.log('Five drops on each side, six nets, tree row and hut OK')

for(let i=0;i<=92;i++){
 const y=107.39+9.16*i/92
 for(let x=154;x<206;x+=.075)assert(free(x,y),[x,y])
}
for (const x of [194.08,195.7,196.97,197.14])
 for (const y of [81.75,82.8,83.4,86,89.8,90.49,96,106,117,122])assert.equal(floor(x,y),.16)
for(const x of [194.4,196.1,196.49,196.51,198.99,199.01,201,204,229,254,279,296,301]){
 const n=x<196.5?12:6
 for(let i=0;i<n;i++)assert(Math.abs(floor(x,81.52-(i+.5)*5.52/n)-(.175+1.98*(i+1)/n))<.0001)
}
route('west quarter blue stair ascent and descent',[[196,88],[196,75.99],[196,88]])
route('WC northeast clearance',[[191,84],[195.5,84],[195.5,81.55]])
for(let y=83.12;y<124.18;y+=.05)assert.equal(free(197.2,y),y>=107.39&&y<=116.55)
route('south stand passage',[[191,84],[195.5,84],[195.5,82.32],[297,82.32]])
console.log('9.16 m unobstructed crossing')

// Match the transition at both surfaces including the 15 mm offset of
// asphalt against the rubber track. Use the actual canStep function.
const ascend=Function('floorAt','free','x','y','const {abs}=Math,h=0;'+code.slice(code.indexOf('function canStep'),code.indexOf('const key=c=>keys'))+';return canStep')(floor,free,196.55,81.55)
assert(ascend(196.55,81.45))
for(const [face,bays] of [['outer',6],['inner',8]]){
 const masks=code.split('const int '+face+'[5]=int[5](')[1].split(')')[0].split(',').map(Number)
 assert.equal(masks.length,5)
 const totals=[0,0]
 for(const mask of masks){
  for(let wing=0;wing<2;wing++){
   let lit=0
   for(let bay=0;bay<bays;bay++)lit+=mask>>((bay+2*wing)%bays)&1
   assert(lit*3<=bays*2)
   totals[wing]+=lit
  }
 }
 assert.deepEqual(totals,[3*bays,3*bays])
 console.log(face,totals,'lit, out of',bays*5,'per wing')
}

assert(!trees.some(([x,y])=>x>=197.2&&x<=303.86&&y>=236&&y<=270.66))
for(let x=197.26;x<=303.8;x+=.125){
 assert(!free(x,270.60))
 assert.equal(free(x,269.6),x>=197.6&&x<=303.46,'apron between corner posts '+x)
 assert(free(x,271.6)&&free(x,278),'outer road open at '+x)
}
for(const [x,start] of [[197.26,236.96],[303.8,245.06]]){
 for(let y=start;y<=270.6;y+=.125)assert(!free(x,y))
}
console.log('North field clear, fence solid, apron and outer road walkable')

for(const y of [51,53,110.4,111,112])route('clear teaching road '+y,[[-65,y],[76,y]])
for(const y of [1.2,6.9])route('office T '+y,[[62,y],[76,y],[76,56],[76,y],[154,y]])
route('west verge',[[79.56,8.77],[79.56,75]])
for(const y of [48.15,116.55])assert(!free(-61.3,y))

for(const d of [-1,1]){
 for(const y of [83.02,87.9]){
  assert(!free(60.74*d,y))
  route('under gallery behind pillar',[[d*59.95,y-1],[d*59.95,y+1]])
 }
 route('cross all bays',[[d*58.3,80.58],[d*58.3,90.34]])
}
route('walk from gate spawn',[[spots[30][1],spots[30][2]],[-5.46,40]])

for(const d of [-1,1]){
 for(const y of [78.14,92.78])route('open ends',[[d*62,y],[d*54,y]])
 for(const y of [83.02,87.9])assert(!free(55.86*d,y))
}
route('west dining stairs',[[-43,189],[-43,196.5],[-59,196.5],[-59,214],[-56.33,214]])
route('east stair threshold',[[5.4,186],[5.4,200]])
for(const x of [2.5,5.4,8.3])for(const y of [200.1,201,204,209])assert(!free(x,y),'east stair must stay closed')
for(const x of [-60,-58,-56.33])assert(Math.abs(floor(x,214)-5.215)<.001)
assert(!free(-56.18,214)&&!free(-61.83,205),'west door and parapet')
assert(!free(82,93)&&free(82,90.3),'projecting research wing')
route('west service path',[[-63.2,188],[-63.2,222],[-57,222]])

route('dining canopy',[[-28,184],[-28,199.8]])
route('dorm west',[[15,212.12],[21.47,212.12]])


for(const [x,y] of trees){
 for(const [l,r,b,t] of [[-62,-39,192,216.8],[-39,-16,190.5,200],[2,9,198,211],[19.98,22,209,215.2],[80,86,76,91],[55,61,77.6,93.3],[-61,-55,77.6,93.3]]){
  assert(Math.hypot(Math.max(l-x,x-r,0),Math.max(b-y,y-t,0))>1.5,'tree clearance '+[x,y])
 }
}
console.log('New entrances and stairways clear of trunks')

for (let x of [323.5,326.5,329.5,332.5]) route('east drive',[[x,3],[x,278]])
route('east entrance',[[288,96],[337.65,96],[337.65,202]])
route('crest',[[337.65,96],[346.45,96],[346.45,240],[337.65,240]])
for(const x of [297.39,301.17])route('runway',[[x,127],[x,232]])
route('south sectors',[[221,123.8],[277,123.8]])


for(const d of [-1,1]){
 route('side wicket',[[0,-26],[0,-12],[13*d,-12],[13*d,2]])
 for(const [x,y] of [[10.96,-3.64],[15.05,-3.64],[19.12,-1.61],[7.45,-14.73],[1.2,-17.52]])assert(!free(d*x,y),'gate collision '+[d*x,y])
}
assert(!free(0,-3.7),'folding gate')
route('clear inside face of main gate',[[-10,-2.89],[10,-2.89]])
for(const y of [-5.4,-6.5,-8.3,-10.9,-12.6])route('east apron',[[13,y],[20,y]])
route('east apron northbound',[[16.6,-15],[16.6,-4.6]])
route('new grass strip',[[315.4,8],[315.4,273]])

for(const d of [-1,1]){
 const near=trees.filter(([x,y])=>x*d>19&&x*d<66&&y< -4&&y> -17.9)
 assert(near.length===6&&near.every(([x,y])=>Math.abs(y+16)<.01),'one roadside row only '+JSON.stringify(near))
 for(const y of [-6,-9,-12.5])route('parking forecourt',[[19.4*d,y],[65.6*d,y]])
}
let spacing=Infinity
for(const x of [321.45,334.55])for(const y of [16,38,60,82,108,130,152,174,196,218,250,268]){
 assert(!free(x,y),'lamp collision')
 const nearest=Math.min(...trees.map(([u,v])=>Math.hypot(u-x,v-y)))
 spacing=Math.min(spacing,nearest)
 assert(nearest>3.28,'east lamp and trunk '+[x,y,nearest])
}
console.log('Minimum trunk to lamp distance',spacing.toFixed(2),'m')

