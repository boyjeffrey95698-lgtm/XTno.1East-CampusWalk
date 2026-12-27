import * as T from 'three'
import {GLTFExporter} from 'three/addons/exporters/GLTFExporter.js'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {createStudent} from './student.mjs'
import {pose,cycle as periods} from './gait.mjs'
import {writeFile} from 'node:fs/promises'
import assert from 'node:assert/strict'

// Binary-only bridge for the exporter under Node.
globalThis.FileReader??=class {
 async readAsArrayBuffer(blob){this.result=await blob.arrayBuffer();this.onloadend()}
}
const rig=createStudent(),fabric=new T.MeshStandardMaterial({vertexColors:true,roughness:.83})
rig.root.traverse(n=>{if(n.isMesh)n.material=fabric})
function cycle(name,amount,run,duration){
 const keys=[],times=[]
 function track(node,property){
  keys.push({node,property,values:[]})
 }
 track(rig.hips,'position')
 track(rig.chest,'scale')
 for(const part of [rig.hips,rig.chest,rig.head,...rig.limbs.flatMap(l=>[l.leg,l.knee,l.foot,l.arm,l.elbow])])track(part,'quaternion')
 const n=Math.ceil(duration*60)
 for(let i=0;i<=n;i++){
  const t=i/n*duration
  pose(rig,2*Math.PI*i/n,amount,run,0,t)
  times.push(t)
  for(const {node,property,values} of keys)values.push(...node[property].toArray())
 }
 return new T.AnimationClip(name,duration,keys.map(({node,property,values})=>{
  const Track=property==='quaternion'?T.QuaternionKeyframeTrack:T.VectorKeyframeTrack
  return new Track(node.name+'.'+property,times,values)
 }))
}
const animations=[cycle('Idle',0,0,2*Math.PI/2.7),cycle('Walk',1,0,periods[0]),cycle('Run',1,1,periods[1])]
pose(rig,0,0,0,0,0)
const glb=await new GLTFExporter().parseAsync(rig.root,{binary:true,animations,trs:true})
const loaded=await new GLTFLoader().parseAsync(glb,'')
assert.deepEqual(loaded.animations.map(c=>c.name),['Idle','Walk','Run'])
const mixer=new T.AnimationMixer(loaded.scene)
for(const clip of loaded.animations){
 for(const track of clip.tracks)assert(loaded.scene.getObjectByName(track.name.split('.')[0]))
 const action=mixer.clipAction(clip).play()
 mixer.update(clip.duration*.25)
 const bounds=new T.Box3().setFromObject(loaded.scene,true)
 assert(Math.abs(bounds.min.y)<.009&&bounds.max.y>1.65&&bounds.max.y<1.8)
 action.stop()
 console.log(clip.name,clip.duration.toFixed(3),'s,',clip.tracks.length,'tracks OK')
}
await writeFile(new URL('../Student.glb',import.meta.url),new Uint8Array(glb))
console.log(glb.byteLength,'bytes')
