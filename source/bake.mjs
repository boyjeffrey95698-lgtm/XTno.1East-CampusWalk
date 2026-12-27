// Bake directional horizon occlusion from the actual exported triangles.
// R is exposure, G is lawn elevation (cm), B selects true planting areas.
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {readFileSync,writeFileSync} from 'node:fs'
import {deflateSync} from 'node:zlib'
const buf=readFileSync(new URL('../Xintai_East_v25.glb',import.meta.url))
const {scene}=await new GLTFLoader().parseAsync(buf.buffer.slice(buf.byteOffset,buf.byteOffset+buf.length),'')
scene.updateMatrixWorld(true)
const N=2048,h=new Float32Array(N*N),lawn=new Uint8Array(h.length),roots=[]
const {min,max,ceil,floor,abs}=Math
scene.traverse(mesh=>{
 if(mesh.name.startsWith('G_乔木'))roots.push([floor((mesh.matrixWorld.elements[12]+80)*5),floor((mesh.matrixWorld.elements[14]+320)*5)])
 if(!mesh.isMesh||mesh.parent.name.startsWith('G_乔木')||['cloth','stars','lamp','leaf','jade','pine','lime','gold'].includes(mesh.material.name))return
 const green=['park','lawn','grass','grass2'].includes(mesh.material.name)
 const g=mesh.geometry.clone().applyMatrix4(mesh.matrixWorld),ix=g.index?.array,p=g.attributes.position.array
 for(let i=0;i<(ix?.length??p.length/3);i+=3){
  const a=3*(ix?.[i]??i),b=3*(ix?.[i+1]??i+1),c=3*(ix?.[i+2]??i+2)
  const ax=(p[a]+80)*5-.5,ay=(p[a+2]+320)*5-.5
  const bx=(p[b]-p[a])*5,by=(p[b+2]-p[a+2])*5,cx=(p[c]-p[a])*5,cy=(p[c+2]-p[a+2])*5
  const det=bx*cy-by*cx
  if(abs(det)<.001)continue
  const right=min(N-1,floor(ax+max(0,bx,cx))),end=min(N-1,floor(ay+max(0,by,cy)))
  for(let y=max(0,ceil(ay+min(0,by,cy)));y<=end;y++)
   for(let x=max(0,ceil(ax+min(0,bx,cx)));x<=right;x++){
    const u=((x-ax)*cy-(y-ay)*cx)/det,v=((y-ay)*bx-(x-ax)*by)/det
    if(u<-.00001||v<-.00001||u+v>1.00001)continue
    const j=y*N+x,z=p[a+1]+u*(p[b+1]-p[a+1])+v*(p[c+1]-p[a+1])
    if(h[j]<=z){h[j]=z;lawn[j]=green&&z<2.5?255:0}
   }
 }
})
const ao=new Float32Array(h.length)
for(const [a,b] of [[1,0],[-1,0],[0,-1],[0,1],[1,1],[-1,-1],[1,-1],[-1,1]]){
 const d=a+b*N,k=5/Math.hypot(a,b)
 for(let y=24;y<N-24;y++)for(let j=y*N+24;j<(y+1)*N-24;j++){
  const z=h[j]+.045
  const slope=max(0,(h[j+d]-z)*.92,(h[j+d*2]-z)*.41,(h[j+d*4]-z)*.15,(h[j+d*9]-z)*.04,(h[j+d*21]-z)*.008)*k
  ao[j]+=min(.95,slope/(.6+slope))
 }
}
for(const [x,y] of roots)for(let a=-8;a<=8;a++)for(let b=-8;b<=8;b++){
 const j=(y+a)*N+x+b
 if(j>=0&&j<ao.length)ao[j]+=4.4*Math.exp(-(a*a+b*b)*.24)+1.9*Math.exp(-(a*a+b*b)*.046)
}
const out=Buffer.alloc(N*N*3)
for(let j=0;j<h.length;j++){
 out[j*3]=max(72,255-ao[j]*33)
 out[j*3+1]=lawn[j]?Math.round(h[j]*100):0
 out[j*3+2]=lawn[j]
}
writeFileSync(new URL('textures/terrain.bin',import.meta.url),deflateSync(out,{level:9}))
console.log('Ground grid',N,roots.length,lawn.reduce((n,m)=>n+(m>0),0))
