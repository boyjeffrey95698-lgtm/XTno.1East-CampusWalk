import assert from 'node:assert/strict'
import * as T from 'three'
import {createStudent} from './student.mjs'
import {pose,createMotion,stride,cycle} from './gait.mjs'
const rig=createStudent()
for(const run of [0,1]){
 let floating=0,drift=0,worst=0,high=0,low=10
 const l=rig.limbs[1]
 for(let i=0;i<360;i++){
  const t=i/360
  pose(rig,2*Math.PI*t,1,run,0,t)
  rig.root.updateMatrixWorld(true)
  high=Math.max(high,rig.hips.position.y);low=Math.min(low,rig.hips.position.y)
  let min=Infinity
  for(const {foot} of rig.limbs){
   for(const z of [-.19,.077]){
    const p=foot.localToWorld(new T.Vector3(0,-.09,z))
    min=Math.min(min,p.y)
    if(foot===l.foot&&t<(run?.34:.59)&&p.y<.002){
     const ref=(run?.29:.327)-z
     drift=Math.max(drift,Math.abs(stride[run]*t-p.z-ref))
    }
   }
  }
  if(min>.004)floating++
  worst=Math.min(worst,min)
 }
 console.log('cycle',cycle[run],{floating,drift,worst,high,low})
 assert(worst>-.003&&drift<.004)
 assert(run?floating>60:floating===0)
}
for(const fps of [15,30,60,120]){
 const m=createMotion(rig),hits=[]
 const hit=(...data)=>hits.push(data)
 const dt=1/fps
 for(let i=0;i<8*fps;i++){
  const speed=m.speed(dt,i>=4*fps)
  m.advance(dt,speed*dt,0,i*dt,true,hit)
 }
 const expected=8/cycle[0]+8/cycle[1]
 assert(Math.abs(hits.length-expected)<1)
 assert(hits.every(([d],i)=>!i||d===-hits[i-1][0]))
 const before=hits.length
 for(let i=0;i<fps;i++)m.advance(dt,0,0,i*dt,true,hit)
 assert.equal(hits.length,before)
 assert(Math.abs(rig.hips.position.y-.91)<.00001)
 for(let i=0;i<fps;i++)m.advance(dt,dt,.72,i*dt,true,hit)
 assert.equal(hits.length,before)
 m.advance(dt,0,0,1,true,hit)
 assert(hits.length===before+1&&hits.at(-1)[2])
 console.log(fps,'fps: alternating, stop, jump and landing OK')
}
