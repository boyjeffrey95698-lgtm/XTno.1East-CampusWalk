import fs from 'node:fs'
import * as T from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
const file=fs.readFileSync(new URL('../Xintai_East_v28.glb',import.meta.url))
const {scene}=await new GLTFLoader().parseAsync(file.buffer.slice(file.byteOffset,file.byteOffset+file.length),'')
scene.updateMatrixWorld(true)
const code=fs.readFileSync(new URL('./game.js',import.meta.url),'utf8')
const [floor,pathY,free]=Function('treeLoc','const {hypot,abs,cos,sin,min,max,PI:pi}=Math,clamp=(x,a,b)=>min(b,max(a,x));let '+code.slice(code.indexOf('block=[['),code.indexOf('function canStep'))+';return [floorAt,officePathY,free]')(scene.children.filter(o=>o.name.startsWith('G_乔木')).map(o=>[o.position.x,-o.position.z]))
const ray=new T.Raycaster()
const segments=[[94.6,26.6,101.46,26.6],[155.1,9.6,155.1,21],[-43,189,-43,196.5],[-43,196.5,-59,196.5],[-59,196.5,-59,214],[-59,214,-56.33,214],[5.41,186,5.41,200],[-61.4,222,-56.4,222],[-28,185,-28,199.81],[15,212.12,21.48,212.12],[76,83.67,85.3,83.67],[84.91,83.67,84.91,70],[54,78.14,62,78.14],[-62,92.78,-54,92.78]]
for(const [a,b,c,d] of segments){
 const problems=new Set()
 for(let i=0;i<101;i++){
  const x=a+(c-a)*(i+.13)/101,y=b+(d-b)*(i+.13)/101,h=floor(x,y)
  if((a===94.6||a===155.1)&&!free(x,y))throw Error("blocked "+[x,y])
  ray.set(new T.Vector3(x,h+1.84,-y),new T.Vector3(0,-1,0))
  const top=ray.intersectObject(scene,true)[0]
  if(!top||Math.abs(top.point.y-h)>.045)problems.add([x.toFixed(2),y.toFixed(2),h.toFixed(2),top?.point.y.toFixed(2),top?.object.material.name].join(' '))
 }
 if(problems.size)process.exitCode=1
 console.log(a,b,problems.size,[...problems].slice(0,3))
}

function surface(x,y,z){
 ray.set(new T.Vector3(x,z,-y),new T.Vector3(0,-1,0))
 return ray.intersectObject(scene,true)[0]
}
for(const [x,y] of [[90.8,65.8],[150.7,27.77],[150.7,70.23],[154.07,12],[154.07,19]]){
 for(const dx of [-.49,.49]){
  const m=surface(x+dx,y,.99).object.material.name
  if(!['park','lawn'].includes(m))throw Error('bare tree '+[x,y,m])
 }
}
for(let i=0;i<100;i++){
 const t=(i+.5)/100,x=119.16+34.425*t
 for(const offset of [-.66,0,.66]){
  const y=pathY(t)+offset,hit=surface(x,y,.86)
  if(hit.object.material.name!=='terrace'||Math.abs(hit.point.y-floor(x,y))>.01||!free(x,y))throw Error('footpath '+[x,y,hit.object.material.name])
 }
}
const len=Math.hypot(9.4,6.4)
for(let i=0;i<6;i++){
 const d=3.219+.7*i
 for(const edge of [-1,1]){
  const u=4.51+edge*(4.38+.35*i-.12)
  const x=101.5+(9.4*u-6.4*d)/len,y=27.8-(6.4*u+9.4*d)/len
  const hit=surface(x,y,1)
  if(hit.object.material.name!=='sill'||Math.abs(hit.point.y-floor(x,y))>.012)throw Error('stair '+[x,y,i,hit.object.material.name])
 }
}
for(const [x,y] of [[-61.92,214],[-59,216.88],[-56.04,214]]){
 const hit=surface(x,y,9.1)
 if(Math.abs(hit.point.y-8.565)>.01)throw Error('west coping '+hit.point.y)
}
console.log('Turf, continuous walkway, stair nosings and top landing height OK')

function verifyGround(x,y,material,tol=.035) {
 const h=floor(x,y), hit=surface(x,y,h+.38)
 if(hit?.object.material.name!==material||Math.abs(hit.point.y-h)>tol)throw Error('surface '+[x,y,h,material,hit?.object.material.name,hit?.point.y])
}
for(const x of [232,266]) { verifyGround(x,120,'throwField');verifyGround(x,240,'tartan') }
verifyGround(249,119,'tartan')
for(const [x,lo,hi] of [[297.39,144,215],[301.17,137,222]]){
 verifyGround(x,lo-3.85,'pitSand')
 verifyGround(x,hi+3.85,'pitSand')
 verifyGround(x,180,'runClay')
}
for(let k=0;k<12;k++) {
 const x=338.65+6.34*(k+.5)/12
 verifyGround(x,96,'pave',.005)
 verifyGround(x,240,'road',.005)
}
verifyGround(346.45,181,'pave')
verifyGround(299.1+1.25,89.8+1.25,'flagStone')
console.log('South sectors, four pits, runways, flag plinth, ramp, steps and upper path verified')


for(const y of [7.28,8.35,9.53])for(const x of [153.7,154.2,155.7])verifyGround(x,y,'road')
verifyGround(155.82,9.78,'road')
verifyGround(154.27,10.28,'pave')
console.log('Office drive clear to rounded corner')


for(const d of [-1,1]){
 for(const y of [-13.5,-12,-10,-7,-5.1])verifyGround(13*d,y,'gatePaving',.01)
 verifyGround(13*d,-3.7,'road')
}
for(const x of [312,318.7,320.96,335.98])verifyGround(x,150,'park')
for(const x of [323,326,329,332])verifyGround(x,150,'road')
for (const [x,y] of [[315.4+.81*Math.sin(.19*150)+.44*Math.sin(.438*150),150],[341.63+.98*Math.sin(.176*150)+.34*Math.sin(.365*150),150]]){
 const mat=surface(x,y,floor(x,y)+.28).object.material.name
 if(!['phlox','vergePink','peony','lilac','pollen'].includes(mat))throw Error('no flowers '+mat)
}
console.log('Paired flower bands, avenue verges and gate sill heights verified')


for(const d of [-1,1])for(const x of [24.5,29.9,32.1,36.5,55,63.5])for(const y of [-4.85,-8,-11.98,-14])verifyGround(d*x,y,'gatePaving',.006)
for(const x of [14.5,15.6,16.02,16.6,17.9,18.85,19.05]){
 for(const y of [-12.46,-11.78,-10.9,-8.27,-5.55,-4.82]){
  verifyGround(x,y,'gatePaving',.011)
  const hit=surface(x,y,5)
  if(Math.abs(hit.point.y-floor(x,y))>.011)throw Error('obstruction above east paving '+[x,y])
 }
}
console.log('Parking and east apron clear to ground level')
for(const d of [-1,1])for(let j=0;j<4;j++){
 const x=d*(6.09+1.1*j)
 for(const dx of [-.394,0,.394]){
  const hit=surface(x+dx,-2.86,4)
  if(hit?.object.material.name!=='road'||Math.abs(hit.point.y-1.104)>.005)throw Error('obstruction behind gate '+[x,dx])
 }
}
console.log('Gate panels and posts clear on both sides')
