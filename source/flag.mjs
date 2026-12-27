// The hoist is pinned. Integrating a unit tangent along each strip keeps
// the cloth length fixed as it slackens or catches a gust.
import * as T from 'three'
const {sin,cos,PI}=Math
export function wave(g,t,rain,snow){
 const {width,height,widthSegments:n,heightSegments:m}=g.parameters
 const p=g.attributes.position,ds=width/n
 const gust=.51+.26*sin(.87*t+.43*sin(.37*t))+.16*sin(1.51*t+.9)+.07*sin(2.38*t)
 const wind=.2+.78*gust+.17*rain-.08*snow
 const phase=t*4.45+.97*sin(.87*t)+.31*sin(1.51*t+.9)
 const sway=.22*sin(.71*t+.6)+.095*sin(1.36*t)
 const sag=.035+.36*(1-wind)**2+.064*rain
 for(let j=0;j<=m;j++){
  const v=j/m,bias=v-.5,base=j*(n+1)
  let x=0,y=-v*height,z=0
  p.setXYZ(base,x,y,z)
  // Folds originate near the two lashings, then fan out towards the fly.
  const skew=.73*bias+.26*sin(6.28*v+.7*t)
  const curl=.067*sin(9.1*v+.57*t)+.026*cos(16*v-.78*t)
  for(let i=1;i<=n;i++){
   const u=(i-.5)/n,tail=u*u,travel=t-.61*u
   const ripple=8.53*u-phase+skew+.35*sin(3.3*u-1.9*t+v)
   const flutter=18.8*u-8.71*t+2.8*v+.49*sin(2.76*travel)
   const angle=sway+curl*(1-u)+(.29+.51*u)*(.84+.32*wind)*sin(ripple)
      +(.05+.246*tail)*sin(flutter)+.136*tail*sin(36*u-13.4*t+v*4)
   const lift=-sag*(.35+1.3*u)+(.028+.10*tail)*sin(ripple+.82)
      +.066*tail*cos(flutter+.7)+.059*sin(2.16*travel)-bias*.037*u
   const step=ds*cos(lift)
   x+=step*cos(angle);y+=ds*sin(lift);z+=step*sin(angle)
   p.setXYZ(base+i,x,y,z)
  }
 }
 p.needsUpdate=true
 g.computeVertexNormals()
}

function fabric(){
 // Print both sides on one UV surface so the five stars bend with the folds.
 const canvas=document.createElement('canvas')
 canvas.width=960;canvas.height=640
 const ctx=canvas.getContext('2d')
 ctx.scale(32,32)
 ctx.fillStyle='#df1320';ctx.fillRect(0,0,30,20)
 ctx.fillStyle='#ffda40'
 for(const [x,y,r] of [[5,5,3],[10,2,1],[12,4,1],[12,7,1],[10,9,1]]){
  const start=r===3?-PI/2:Math.atan2(5-y,5-x)
  ctx.beginPath()
  for(let i=0;i<10;i++){
   const a=start+PI*i/5,d=i%2?r*.381966:r
   ctx.lineTo(x+d*cos(a),y+d*sin(a))
  }
  ctx.closePath();ctx.fill()
 }
 ctx.lineWidth=.046;ctx.strokeStyle='rgba(103,8,11,.32)'
 ctx.strokeRect(.63,.16,29.21,19.68)
 ctx.strokeStyle='rgba(255,212,180,.29)';ctx.lineWidth=.024
 ctx.strokeRect(.7,.21,29.09,19.58)
 const map=new T.CanvasTexture(canvas)
 map.colorSpace=T.SRGBColorSpace
 map.anisotropy=4
 return map
}

export function installFlag(source,world,compact){
 const bounds=new T.Box3().setFromObject(source),size=bounds.getSize(new T.Vector3())
 const g=new T.PlaneGeometry(size.x,size.y,compact?36:56,compact?18:28)
 g.attributes.position.setUsage(T.DynamicDrawUsage)
 g.attributes.normal.setUsage(T.DynamicDrawUsage)
 // Allow all gusts without recomputing bounds every frame.
 g.boundingSphere=new T.Sphere(new T.Vector3(size.x*.45,-size.y*.5,0),size.x)
 const material=new T.MeshLambertMaterial({map:fabric(),side:T.DoubleSide})
 const flag=new T.Mesh(g,material)
 flag.position.set(bounds.min.x+.08,bounds.max.y,(bounds.min.z+bounds.max.z)/2)
 flag.name='国旗 · 红旗广场'
 // The campus shadow map is static. Do not bake a frozen cloth silhouette.
 flag.receiveShadow=true
 world.add(flag)
 return (t,rain,snow)=>wave(g,t,rain,snow)
}
