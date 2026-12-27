import * as T from 'three'
import assert from 'node:assert/strict'
import {wave} from './flag.mjs'

// Exercise both meshes in different winds, including a rain/snow transition.
for(const [n,m] of [[36,18],[56,28]]){
 const g=new T.PlaneGeometry(3.45,2.3,n,m)
 const p=g.attributes.position,normal=g.attributes.normal
 const a=new T.Vector3(),b=new T.Vector3()
 let low=Infinity,high=-Infinity,err=0
 for(let frame=0;frame<360;frame++){
  const rain=T.MathUtils.smoothstep(frame,120,240)
  wave(g,frame*.07,Math.min(1-rain,frame/120),rain)
  for(let j=0;j<=m;j++){
   let index=j*(n+1)
   a.fromBufferAttribute(p,index)
   assert.equal(a.x,0);assert.equal(a.z,0)
   assert(Math.abs(a.y+2.3*j/m)<1e-6)
   for(let i=1;i<=n;i++){
    b.fromBufferAttribute(p,index+i)
    assert(b.x>a.x)
    err=Math.max(err,Math.abs(a.distanceTo(b)-3.45/n))
    assert(normal.getZ(index+i)>0)
    a.copy(b)
   }
  }
  low=Math.min(low,a.z);high=Math.max(high,a.z)
 }
 assert(err<1e-6&&high-low>.7)
 console.log(n,m,'hoist fixed, cloth length preserved, normals consistent. Tip swing (m)',(high-low).toFixed(2))
}
