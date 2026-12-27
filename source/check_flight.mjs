import fs from 'node:fs'
import assert from 'node:assert/strict'
import * as T from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'

const file=fs.readFileSync(new URL('../Xintai_East_v25.glb',import.meta.url))
const {scene}=await new GLTFLoader().parseAsync(file.buffer.slice(file.byteOffset,file.byteOffset+file.length),'')
const src=fs.readFileSync(new URL('game.js',import.meta.url),'utf8')
const code=src.slice(src.indexOf('const flightGrid='),src.indexOf('function obtain('))
const select=src.split('\n').find(l=>l.includes('indexShell(v)'))
const {index,test}=Function('T',[
 'const V=T.Vector3,{min,max,hypot}=Math,localFlight=true;let x,y,flyH;',
 code,
 'return {index(obj,v){'+select+'},test(a,b,h,...delta){x=a;y=b;flyH=h;return flightStep(...delta)}}'
].join('\n'))(T)
scene.updateMatrixWorld(true)
scene.traverse(obj=>{
 if(!obj.isMesh||obj.parent.name.startsWith('G_乔木'))return
 index(obj,obj.geometry.clone().applyMatrix4(obj.matrixWorld))
})
for(const [name,move] of [
 ['north fence',[249,265,4.2,0,13,0]],
 ['west fence',[162,45,5.3,18,0,0]],
 ['court and stands',[225,4,6,0,90,0]],
 ['trees along avenue',[151,150,8,15,0,0]],
 ['WC roof',[178,70,6.4,0,25,0]],
 ['sports centre roof',[161,180,19,42,0,0]],
 ['teaching wing',[32,48,24,0,70,0]],
 ['flag square',[0,1,4,0,30,0]],
 ['gallery',[64,85.46,1.9,-27,0,0]],
 ['west through south road',[300,3,3,-364,0,0]]
]){
 assert.equal(test(...move),1,name);console.log(name,'clear')
}
for(const x of [180,184,188])assert(test(x,68,3.6,0,6,0)<1,'blue hut front')
assert.equal(test(184,68,5.8,0,6,0),1,'blue hut roof')
assert(test(181,96,2,0,-21,0)<1,'WC facade')
assert(test(158,180,2,29,0,0)<1,'closed sports centre door')
assert(test(32,70,2,0,0,9)<1,'floor over open parking')
console.log('Actual facade, door and ceiling stop the camera')

assert(test(5.39,195,2,0,8,0)<1,'recessed southeast stair')
assert.equal(test(-59,211,6.92,0,4,0),1,'open west landing')
assert(test(-59,214,6.92,5,0,0)<1,'flush west door')
assert.equal(test(-59,219,6.92,0,20,0),1,'removed west annex')
assert(test(-59,214,6.92,-5,0,0)<1,'west parapet')
assert(test(83.6,86,10,0,7,0)<1,'north return')
console.log('Dining hall and research wing collision OK')
