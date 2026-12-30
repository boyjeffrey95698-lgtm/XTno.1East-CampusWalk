import * as T from 'three'

let lawnGrid
export let shoeSamples
export function stepSurface(x,y){
 const i=Math.floor(80*5+x*5)+2176*Math.floor((320-y)*5)
 const sx=26.2-Math.abs(x-249),sy=123.82-y
 if(sx>1.14&&sy>=0&&sy<sx*.698&&Math.hypot(sx,sy)<24.25)return 'grass'
 if(x>338.65&&x<345&&y>0&&Math.abs(y-96)>2.5&&Math.abs(y-240)>3.5)return 'grass'
 if(x>312&&x<318&&y>8&&y<274&&Math.abs(y-96)>2.5)return 'grass'
 if(lawnGrid?.[3*i+2] || (x>215&&x<284&&y>126&&y<234))return 'grass'
 if(x>169&&x<303.8&&((x<302&&y>9&&y<76)||(y>87&&y<270&&x>197)))return 'track'
 return 'paving'
}
export const sets={},exposure={value:null},front={value:null},rear={value:null}
export async function loadSurfaces(small){
 const bytes=id=>{
  const el=document.getElementById('asset-'+id)
  const data=atob(el.textContent),buf=new Uint8Array(data.length)
  for(let i=0;i<data.length;i++)buf[i]=data.charCodeAt(i)
  return new Blob([buf],{type:'image/webp'})
 }
 shoeSamples=new Int16Array(await bytes('footsteps').arrayBuffer())
 const stream=bytes('terrain').stream().pipeThrough(new DecompressionStream('deflate'))
 const grid=new Uint8Array(await new Response(stream).arrayBuffer())
 const red=new Uint8Array(grid.length/3)
 for(let i=0;i<red.length;i++)red[i]=grid[i*3]
 const tex=new T.DataTexture(red,2176,2176,T.RedFormat)
 tex.magFilter=T.LinearFilter;tex.minFilter=T.LinearMipMapLinearFilter
 tex.generateMipmaps=true;tex.needsUpdate=true;exposure.value=tex
 lawnGrid=grid
 const loader=new T.TextureLoader()
 for(const group of ['road','grass','wall']){
  const uniforms=sets[group]={}
  await Promise.all(['diff','nor_gl','arm'].map(async (kind,i)=>{
   const url=URL.createObjectURL(bytes(group+(small?'-lite-':'-')+kind))
   try{
    const map=await loader.loadAsync(url)
    map.wrapS=map.wrapT=T.RepeatWrapping
    map.anisotropy=small?2:4
    uniforms[['albedoScan','normalScan','armScan'][i]]={value:map}
   }finally{URL.revokeObjectURL(url)}
  }))
 }
 document.querySelectorAll('script[id^=asset-]').forEach(el=>el.remove())
}

// Capture both sides of the school once, after the shadow pass, with the
// dynamic precipitation hidden. Both sampler uniforms stay empty until done.
export function captureCampus(R,scene,sky,small){
 const old=sky.position.clone()
 function probe(z){
  const target=new T.WebGLCubeRenderTarget(small?128:384,{generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter})
  const camera=new T.CubeCamera(.45,1600,target)
  camera.position.set(0,10,z)
  sky.position.copy(camera.position)
  camera.update(R,scene)
  return target.texture
 }
 const a=probe(-53),b=small?a:probe(-114)
 front.value=a;rear.value=b;sky.position.copy(old)
}

// One grass draw, updated only on crossing cell boundaries.
export function meadow(scene,small,clock,packSnow,night,wet){
 const data=lawnGrid;lawnGrid=null
 let seed=371,rand=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)
 // Bucket roots once, and only upload the neighbourhood when crossing
 // a cell boundary. The 27 m shader fade always fits inside a 2-cell rim.
 const cells=new Map(),span=14
 let capacity=0
 for(let j=0;j<data.length;j+=3){
  if(!data[j+2]||rand()>(small?.065:.24))continue
  const x=(j/3%2176+rand())*.2-80,z=(Math.floor(j/6528)+rand())*.2-320
  if(x>195&&z< -90)continue
  const key=Math.floor(x/span)*128+Math.floor(z/span)
  let cell=cells.get(key)
  if(!cell)cells.set(key,cell=[])
  cell.push(x,data[j+1]*.01-.012,z,rand())
  capacity=Math.max(capacity,cell.length)
 }
 const geo=new T.InstancedBufferGeometry()
 const v=[]
 for(let i=0;i<5;i++){
  const x=rand()*.29-.145,z=rand()*.29-.145
  v.push(x-.012,0,z,x+.012,0,z,x+rand()*.09-.045,.075+.082*rand(),z+.044)
 }
 geo.setAttribute('position',new T.Float32BufferAttribute(v,3))
 const roots=new T.InstancedBufferAttribute(new Float32Array(capacity*25),4)
 roots.setUsage(T.DynamicDrawUsage)
 geo.setAttribute('root',roots)
 geo.instanceCount=0
 const material=new T.ShaderMaterial({uniforms:{clock,packSnow,night,wet},side:T.DoubleSide,
 vertexShader:`
 attribute vec4 root;
 uniform float clock,packSnow;
 varying float tint;
 void main(){
  float fade=(1.-smoothstep(10.,27.,distance(root.xyz,cameraPosition)))*(1.-smoothstep(.05,.82,packSnow));
  vec3 b=position*fade;
  float a=root.w*6.2832;
  b.xz=mat2(cos(a),sin(a),-sin(a),cos(a))*b.xz;
  b.x+=b.y*(.19+.24*sin(clock*2.2+root.x*.67+root.z*.86));
  tint=.55+root.w*.5+position.y*4.;
  gl_Position=projectionMatrix*viewMatrix*vec4(root.xyz+b,1.);
 }`,fragmentShader:`
 varying float tint;
 uniform float night,wet;
 void main(){
  gl_FragColor=vec4(vec3(.076,.169,.026)*tint*(1.-.9*night)*(1.-.33*wet),1.);
  #include <colorspace_fragment>
 }`})
 const mesh=new T.Mesh(geo,material)
 mesh.frustumCulled=false;mesh.visible=false;scene.add(mesh)
 let previous=NaN
 return camera=>{
  const p=camera.position
  mesh.visible=p.y<31&&packSnow.value<.82
  if(!mesh.visible)return
  const key=Math.floor(p.x/span)*128+Math.floor(p.z/span)
  if(key!==previous){
   previous=key
   let length=0
   for(let a=-2;a<=2;a++)for(let b=-2;b<=2;b++){
    const group=cells.get(key+a*128+b)
    if(group){roots.array.set(group,length);length+=group.length}
   }
   geo.instanceCount=length/4
   if(length){
    roots.clearUpdateRanges()
    roots.addUpdateRange(0,length)
    roots.needsUpdate=true
   }
  }
  mesh.visible=geo.instanceCount>0
 }
}
