import * as T from 'three';

// One cutout leaf cluster is reused across all the branches. The small
// lobes, twig angles and tint differences are generated entirely offline.
export function addGroves(scene,trees,distant=false,clock,rain,night) {
 let seed=771
 const rand=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)
 const canvas=document.createElement('canvas')
 const detail=distant||matchMedia("(pointer:coarse)").matches?1:2
 canvas.width=canvas.height=512*detail
 const ctx=canvas.getContext('2d')
 ctx.scale(detail,detail)
 // Generate tapered twigs with alternating petioles. The two sides of a
 // leaf catch different light, with a fine midrib and branching veins.
 const leaf=(x,y,a,length,light)=>{
  const width=length*(.16+rand()*.17), bend=(rand()-.5)*width*.9
  const hue=78+rand()*23, sat=32+rand()*23
  const paint=v=>'hsl('+hue+','+sat+'%,'+(light+v)+'%)'
  ctx.save();ctx.translate(x,y);ctx.rotate(a)
  for(const side of [-1,1]){
   ctx.fillStyle=paint(side*(3+rand()*5))
   ctx.beginPath();ctx.moveTo(0,0)
   ctx.bezierCurveTo(.21*length,side*width,.64*length,side*width+bend,length,bend)
   ctx.quadraticCurveTo(.5*length,bend,0,0);ctx.fill()
  }
  if(!distant){
   ctx.strokeStyle='rgba(210,219,130,.4)';ctx.lineWidth=.5
   ctx.beginPath();ctx.moveTo(0,0);ctx.quadraticCurveTo(length*.5,bend,.94*length,bend)
   if(detail>1&&length>19)for(let j=1;j<=3;j++){
    const t=j*.185, yy=bend*t*(2-t)
    for(const side of [-1,1]){
     ctx.moveTo(length*t,yy);ctx.lineTo(length*(t+.19),yy+side*width*.54)
    }
   }
   ctx.stroke()
  }
  ctx.restore()
 }
 function twig(x,y,a,l,n){
  const dx=Math.cos(a)*l,dy=Math.sin(a)*l,xx=x+dx,yy=y+dy
  ctx.strokeStyle=n<2?'#535734':'#65503c'
  ctx.lineWidth=.77+n*.83;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(xx,yy);ctx.stroke()
  if(n)for(let i=-1;i<=1;i++){
   const t=i===0?1:.47+rand()*.48
   twig(x+dx*t,y+dy*t,a+i*(.46+.75*rand())+.21*(rand()-.5),l*(.54+rand()*.25),n-1)
  }
  const count=n?8:15
  for(let i=0;i<count;i++){
   const t=(i+rand())/count
   const side=i%2?1:-1
   leaf(x+dx*t,y+dy*t,a+side*(1.53-.83*t+.48*(rand()-.5)),
      (13+rand()*20)*(1.09-.26*t),24+rand()*22+t*6+(256-yy)*.024)
  }
 }
 for(let i=0;i<9;i++)twig(245,278,i*2.39996,63+rand()*39,2)
 const map=new T.CanvasTexture(canvas)
 map.colorSpace=T.SRGBColorSpace;map.anisotropy=distant?1:2
 const mat=new T.MeshLambertMaterial({map,alphaTest:.27,side:T.DoubleSide})
 // The same branch skeleton supports a leaf canopy or a bare crown.
 const tips=[],twigs=[]
 const line=(a,b)=>twigs.push(...a.toArray(),...b.toArray())
 const small=matchMedia('(pointer:coarse)').matches||navigator.deviceMemory<=4
 const nBranches=distant?2:small?6:9,nLeaves=distant?(small?8:12):small?27:42
 const limb=new T.CylinderGeometry(.026,.106,1,5,distant?1:2,true)
 const bp=limb.attributes.position
 for(let k=0;k<bp.count;k++){
  const t=bp.getY(k)+.5
  bp.setX(k,bp.getX(k)+.073*(4*t*(1-t)))
 }
 limb.computeVertexNormals()
 const branches=new T.InstancedMesh(limb,new T.MeshLambertMaterial({color:0x625447}),trees.length*nBranches)
 // A narrow dusting on the upper sides of limbs, varying with slope.
 const settled={value:0}
 branches.material.onBeforeCompile=s=>{
  s.uniforms.settled=settled
  s.fragmentShader='uniform float settled;\n'+s.fragmentShader.replace('#include <color_fragment>',[
   '#include <color_fragment>',
   'float upper=dot(normalize(vNormal),viewMatrix[1].xyz);',
   'diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.71,.8,.91),settled*smoothstep(.31,.68,upper));'
  ].join('\n'))
 }
 const forks=[]
 const divisions=small||distant?1:2
 const spray=new T.PlaneGeometry(1,1,divisions,divisions)
 if(divisions>1){
  const p=spray.attributes.position
  for(let k=0;k<p.count;k++)p.setZ(k,.25-.66*(p.getX(k)**2+p.getY(k)**2))
  spray.computeVertexNormals()
 }
 const leaves=new T.InstancedMesh(spray,mat,trees.length*nLeaves)
 const obj=new T.Object3D(),color=new T.Color(),up=new T.Vector3(0,1,0)
 let i=0,j=0
 for(const {pos,scale} of trees){
  const {x,y,z}=pos,rx=scale.x,ry=scale.y,rot=rand()*6.28
  const young=!distant&&ry>rx*2&&x>100&&x<120&&z< -135&&z> -150
  if(distant)line(pos,new T.Vector3(x,y+4.2*ry,z))
  else line(new T.Vector3(x,y+3.1*ry,z),new T.Vector3(x,y+7.36*ry,z))
  const baseTip=tips.length
  for(let k=0;k<nBranches;k++){
   const a=rot+2.4*k, r=rx*(1.12+rand()*.86)*(young?1.65:1)
   const start=new T.Vector3(x,distant?y:y+ry*(1.45+k*.26),z)
   const end=new T.Vector3(x+r*Math.cos(a),y+ry*(3.88+.29*k),z+r*Math.sin(a))
   // Preserve endpoints before converting the direction to a unit vector.
   tips.push([end.clone(),a,rx,ry])
   obj.position.lerpVectors(start,end,.5);obj.scale.set(rx,start.distanceTo(end),rx)
   obj.quaternion.setFromUnitVectors(up,end.sub(start).normalize())
   obj.updateMatrix();branches.setMatrixAt(j++,obj.matrix)
  }
  const warmth=rand()*.46, sapling=x>85&&x<149&&z<-38&&z>-66
  for(let k=0;k<nLeaves;k++){
   const a=rot+2.39996*k,t=(k+.5)/nLeaves
   const shape=1+.13*Math.cos(a*3+rot)+.09*Math.sin(5*a+t*6)-.29*(t-.5)
   const r=(1.72+rand()*.8)*Math.sqrt(1-(2*t-1)**2)*(young?1.42:1)*shape
   obj.position.set(x+rx*r*Math.cos(a),y+ry*(3.04+4.55*t+.25*Math.cos(3*a+rot)),z+rx*r*Math.sin(a))
   // Join sparse crowns to the nearest branch before adding the foliage.
   if(!distant&&(young||k%2===0)){
    let best=Infinity,base
    for(let j=baseTip;j<tips.length;j++){
     const tip=tips[j][0],sq=tip.distanceToSquared(obj.position)
     if(sq<best){best=sq;base=tip}
    }
    const mid=base.clone().lerp(obj.position,.54)
    mid.x+=rx*.14*Math.cos(a);mid.y-=ry*.14
    forks.push(...base.toArray(),...mid.toArray(),...mid.toArray(),...obj.position.toArray())
   }
   obj.rotation.set(.39-rand()*1.49,1.57-a+rand()*1.2-.6,rand()*6.28,'YXZ')
   const size=((distant?4.45:2.35)+rand()*1.29)*(small?1.13:1)*(sapling?.7:1)
   obj.scale.set(size*rx,size*(young?rx:ry),Math.min(2.45,size*.62));obj.updateMatrix();leaves.setMatrixAt(i,obj.matrix)
   const l=(.47+.81*t+rand()*.29)*(.94+.19*Math.cos(a+2.54))*(distant?.62:sapling?.67:1)
   color.setRGB(l*(.88+warmth),l*(.92+warmth*.32),l*(.93-warmth*.31))
   if(young)color.multiplyScalar(1.47)
   if(!distant&&x>168&&x<303&&z> -77&&z<4){
    if(z< -73)color.multiplyScalar(.72)
    else color.setRGB(l*1.81,l*(.46+warmth*1.68),l*.139)
   }else if(sapling&&x>110&&z> -53){
    color.setRGB(l*1.41,l*(.32+warmth*1.18),l*.236)
   }else if(x<68&&z< -118&&z> -175){
    color.setRGB(l*1.55,l*1.42,l*.65)
    obj.scale.multiplyScalar(.71);obj.updateMatrix();leaves.setMatrixAt(i,obj.matrix)
   }
   leaves.setColorAt(i++,color)
  }
 }
 function fork(base,a,rx,ry,len,depth){
  const spread=.63+rand()*.59
  const node=base.clone().add(new T.Vector3(Math.cos(a)*len*rx*spread,len*ry*(.5+rand()*.82),Math.sin(a)*len*rx*spread))
  line(base,node)
  if(depth>0){
   fork(node,a-.36-rand()*.86,rx,ry,len*.71,depth-1)
   fork(node,a+.35+rand()*1.22,rx,ry,len*.68,depth-1)
  }
 }
 for(const [end,a,rx,ry] of tips){
  for(const sign of [-1,1])fork(end,a+sign*(.5+rand()*.76),rx,ry,.74+rand()*.55,distant?1:small?1:2)
 }
 if(forks.length){
  const links=new T.BufferGeometry()
  links.setAttribute('position',new T.Float32BufferAttribute(forks,3))
  const wood=new T.LineBasicMaterial({color:0x504336})
  const connection=new T.LineSegments(links,wood)
  connection.onBeforeRender=()=>wood.color.setHex(0x504336).multiplyScalar(1.-.84*night.value)
  scene.add(connection)
 }
 const stems=new T.BufferGeometry()
 stems.setAttribute('position',new T.Float32BufferAttribute(twigs,3))
 const bare=new T.LineSegments(stems,new T.LineBasicMaterial({color:0x564b46,transparent:true,opacity:.87}))
 bare.visible=false;scene.add(bare)
 for(const mesh of [leaves,branches]){mesh.receiveShadow=true;mesh.castShadow=true;scene.add(mesh)}
 // A stable threshold per branch cluster sheds the canopy progressively.
 const autumn={value:0}
 mat.onBeforeCompile=s=>{
  // Soft transmission through the outer canopy, dark at the branch base.
  s.uniforms.rain=rain
  s.fragmentShader='uniform float rain;\n'+s.fragmentShader.replace('#include <opaque_fragment>', [
   'float rim=1.-abs(dot(normal,normalize(vViewPosition)));',
   'outgoingLight*=vec3(.97,1.015,.99)*(.94+.18*rim)*(1.-rain*.23);',
   'outgoingLight+=reflectedLight.indirectDiffuse*(rain*.48*rim*rim);',
   'outgoingLight+=reflectedLight.indirectDiffuse*vec3(.31,.38,.11)*rim*rim;',
   '#include <opaque_fragment>'
  ].join('\n'))
  s.uniforms.autumn=autumn;s.uniforms.windTime=clock
  s.vertexShader='uniform float autumn,windTime;\n'+s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n'+
   `float key=fract(sin(float(gl_InstanceID)*12.9898)*43758.5453);
    vec3 anchor=instanceMatrix[3].xyz;
    float flex=dot(position.xy,position.xy)*1.86;
    float phase=windTime*1.68+dot(anchor.xz,vec2(.48,.24));
    float breeze=sin(phase)+.42*sin(phase*2.3+key*6.28);
    transformed.z+=flex*(.045*breeze+.019*sin(phase*3.6+position.x*6.));
    transformed.xy+=vec2(.023,.009)*breeze*(.35+flex);
    transformed*=1.-smoothstep(.76*key,.76*key+.24,autumn);`)
 }
 bare.onBeforeRender=()=>{bare.material.opacity=.87*autumn.value*(1-.63*night.value)}
 return amount=>{
  autumn.value=amount;settled.value=amount*amount
  leaves.visible=amount<1;bare.visible=amount>0;bare.material.opacity=.87*amount
  // The sun fades to diffuse winter light. Reuse the baked daytime shadow.
 }
}
