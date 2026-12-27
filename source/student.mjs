import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
import {legLength} from './gait.mjs'

const {PI,cos,sin}=Math
const ink=0x19263f,navy=0x253955,blue=0x275694,sky=0x508cce,white=0xf2f5f4,
 grey=0xb6c4cf,skin=0xe4ac87,ear=0xd29371,hair=0x221f23,thread=0x435a72,
 black=0x111d2f,tan=0xe4a65b,sole=0xdde4e5

// Local coordinates face -Z. Build one vertex-coloured mesh per moving part.
export function createStudent(){
 const groups=new Map(),mat=new T.MeshLambertMaterial({vertexColors:true})
 function joint(parent,name,x=0,y=0,z=0){
  const g=new T.Group()
  g.position.set(x,y,z);g.name=name;parent?.add(g);groups.set(g,[])
  return g
 }
 function add(g,geo,c,x=0,y=0,z=0,rx=0,ry=0,rz=0){
  if(geo.index)geo=geo.toNonIndexed()
  geo.deleteAttribute('uv')
  geo.rotateX(rx);geo.rotateY(ry);geo.rotateZ(rz);geo.translate(x,y,z)
  const tint=new T.Color(c),rgb=new Float32Array(geo.attributes.position.count*3)
  for(let i=0;i<rgb.length;i+=3)tint.toArray(rgb,i)
  geo.setAttribute('color',new T.BufferAttribute(rgb,3))
  groups.get(g).push(geo)
 }
 function oval(g,c,x,y,z,w,h,d,rx=0,ry=0,rz=0){
  add(g,new T.SphereGeometry(1,12,8).scale(w,h,d),c,x,y,z,rx,ry,rz)
 }
 function box(g,c,x,y,z,w,h,d,r=0,rx=0,ry=0,rz=0){
  add(g,r?new RoundedBoxGeometry(w,h,d,1,r):new T.BoxGeometry(w,h,d),c,x,y,z,rx,ry,rz)
 }
 function cord(g,c,r,...points){
  const curve=new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p)))
  add(g,new T.TubeGeometry(curve,points.length*2,r,6,false),c)
 }
 // Tailored cross sections: height, transverse/depth radii, front/back offset,
 // horizontal offset and optional change of colour at the next ring.
 function cloth(g,c,rows,n=16){
  let vertices=[],indices=[],cols=[]
  for(const [y,w,h,z=0,x=0,tint=c] of rows){
   const color=new T.Color(tint)
   for(let j=0;j<n;j++){
    const a=j*2*PI/n
    vertices.push(x+w*cos(a),y,z+h*sin(a))
    cols.push(color.r,color.g,color.b)
   }
  }
  for(let k=0;k<rows.length-1;k++)for(let j=0;j<n;j++){
   let i=k*n+j,b=k*n+(j+1)%n
   indices.push(i,i+n,b,b,i+n,b+n)
  }
  const end=vertices.length/3-n
  for(let i=1;i<n-1;i++)indices.push(0,i,i+1,end,end+i+1,end+i)
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(vertices,3))
  geo.setAttribute('color',new T.Float32BufferAttribute(cols,3))
  geo.setIndex(indices);geo.computeVertexNormals()
  groups.get(g).push(geo.toNonIndexed())
 }
 const root=joint(null,'学生'),hips=joint(root,'骨盆',0,.91),chest=joint(hips,'外套'),head=joint(chest,'头',0,.562,-.016),limbs=[]
 oval(hips,ink,0,.007,0,.166,.106,.109)
 cloth(chest,white,[[.018,.169,.103],[.027,.185,.122],[.07,.19,.123,-.008],[.09,.177,.115],[.105,.183,.119],[.159,.17,.11],[.26,.181,.122],[.345,.206,.125],[.397,.212,.115],[.455,.197,.105],[.49,.109,.085]])
 cloth(chest,navy,[[-.033,.186,.124],[.008,.188,.129],[.026,.189,.129]])
 cloth(chest,blue,[[.357,.21,.129],[.419,.219,.122],[.459,.203,.111],[.49,.126,.087],[.501,.081,.078]])
 cloth(chest,sky,[[.35,.211,.13],[.359,.212,.131]])
 cloth(chest,skin,[[.46,.062,.062],[.583,.059,.062,-.013]])
 cloth(chest,ink,[[.466,.099,.087],[.518,.086,.078],[.53,.086,.079,0,0,blue]])
 cord(chest,grey,.005,[0,.013,-.121],[0,.091,-.128],[0,.166,-.114],[0,.354,-.132],[0,.45,-.115],[0,.511,-.082])
 box(chest,sole,0,.417,-.129,.016,.042,.01,.004)
 oval(chest,white,-.084,.401,-.119,.026,.026,.006,0,.18)
 oval(chest,0xae2842,-.084,.401,-.124,.018,.018,.005,0,.18)

 // Face with tapered jaw and swept fringe, a close-cut nape and side locks.
 cloth(head,skin,[[-.035,.032,.042,-.047],[-.016,.068,.075,-.033],[.038,.094,.099,-.012],[.094,.103,.106],[.15,.099,.101],[.203,.074,.08]],24)
 oval(head,skin,0,.046,-.109,.012,.014,.012)
 cord(head,0x964f46,.0023,[-.022,.016,-.107],[0,.011,-.11],[.022,.016,-.107])
 oval(head,hair,0,.161,.012,.119,.109,.122)
 oval(head,0x252228,0,.104,.053,.109,.103,.08)
 for(let j=0;j<22;j++){
  const a=j*2*PI/22,t=.5+.5*cos(5*a+.3)
  const front=Math.max(0,-sin(a)),back=Math.max(0,sin(a))
  oval(head,[0x242126,0x302b30,0x211f26,0x2d292c][j%4],.085*cos(a),.135+.048*front-.034*back+.009*t,.01+.088*sin(a),.033,.077+.018*t,.034,.23*sin(a),0,-.29*cos(a)+.34*front)
 }
 for(let j=-3;j<=3;j++)oval(head,0x2c292e,.022*j,.228-.003*j*j,-.022,.034,.042,.082,-.13,.22,.38)
 for(const d of [-1,1]){
  oval(head,ear,d*.099,.057,.003,.019,.031,.016)
  oval(head,0x3d3030,d*.041,.066,-.098,.009,.011,.006,0,-d*.32)
  oval(head,0x56382d,d*.04,.09,-.099,.02,.004,.004,0,-d*.33,.06*d)
  oval(head,white,d*.041-.002,.07,-.104,.002,.002,.002)
 }

 // Two-compartment canvas schoolbag with bound seams, pull tabs and straps.
 box(chest,black,0,.241,.144,.312,.425,.13,.058)
 box(chest,navy,0,.243,.184,.309,.419,.139,.056)
 box(chest,ink,0,.24,.2,.29,.403,.12,.05)
 box(chest,thread,0,.158,.247,.257,.173,.076,.032)
 box(chest,navy,0,.151,.251,.254,.149,.077,.026)
 box(chest,black,0,.204,.29,.221,.011,.005)
 box(chest,grey,-.084,.19,.295,.009,.03,.007,.002,.08,0,.16)
 box(chest,tan,0,.335,.264,.063,.046,.009,.004)
 for(const d of [-1,1])box(chest,0x77502c,d*.009,.335,.27,.004,.023,.005)
 box(chest,grey,0,.106,.291,.112,.009,.004)
 cord(chest,black,.012,[-.06,.436,.151],[-.052,.479,.143],[.05,.479,.143],[.06,.436,.151])
 cord(chest,thread,.004,[-.141,.247,.235],[-.14,.375,.236],[-.103,.428,.234],[0,.438,.229],[.103,.428,.234],[.14,.375,.236],[.141,.247,.235])
 box(chest,tan,.128,.381,.247,.01,.039,.009,.002,0,0,-.28)
 for(const d of [-1,1]){
  cord(chest,ink,.022,[d*.133,.344,.161],[d*.14,.47,.07],[d*.126,.479,-.063],[d*.135,.315,-.099],[d*.162,.139,-.052],[d*.142,.071,.144])
  box(chest,thread,d*.135,.317,-.12,.046,.025,.01,.004,0,-.26*d)
  box(chest,black,d*.155,.153,.177,.051,.138,.108,.019)
  box(chest,blue,d*.156,.219,.177,.051,.016,.109,.007)
  const leg=joint(hips,'大腿'+d,d*.088,0),knee=joint(leg,'膝'+d,0,-legLength),foot=joint(knee,'鞋'+d,0,-legLength)
  const arm=joint(chest,'肩'+d,d*.216,.409),elbow=joint(arm,'肘'+d,0,-.28)
  limbs.push({d,leg,knee,foot,arm,elbow})
  cloth(leg,ink,[[-.456,.059,.062],[-.405,.077,.079],[-.359,.074,.077],[-.26,.08,.088],[ -.131,.091,.102],[.002,.085,.093],[.044,.057,.071]])
  cloth(knee,ink,[[-.387,.057,.06],[-.342,.065,.07],[-.315,.061,.065],[-.294,.066,.07],[-.23,.067,.07],[ -.15,.074,.083,.009],[-.073,.074,.075],[.004,.076,.077],[.046,.059,.059]])
  for(const [g,pts] of [[leg,[[.083,-.012],[.091,-.131],[.08,-.26],[.077,-.411]]],[knee,[[.076,0],[.074,-.14],[.067,-.25],[.064,-.35]]]]){
   cord(g,grey,.007,...pts.map(([r,y])=>[d*r,y,.002]))
   cord(g,blue,.006,...pts.map(([r,y])=>[d*(r-.002),y,-.013]))
  }
  box(foot,0x435165,0,-.077,-.056,.133,.026,.267,.012)
  box(foot,white,0,-.058,-.056,.137,.034,.27,.015)
  box(foot,sole,0,-.027,-.056,.128,.071,.25,.032)
  oval(foot,white,0,.003,-.02,.062,.052,.092,.18)
  box(foot,blue,0,-.01,.058,.115,.047,.028,.012)
  box(foot,tan,0,.011,.071,.022,.039,.008,.003)
  for(let j=0;j<3;j++)box(foot,white,0,.035-.009*j,-.069-.017*j,.079,.009,.012,.003,.12)
  for(const s of [-1,1])box(foot,blue,.062*s,-.02,-.047,.009,.024,.089,.003,-.27)
  cloth(arm,white,[[-.312,.043,.049],[-.279,.059,.064],[-.21,.061,.063],[-.09,.068,.075],[.012,.072,.076],[.045,.049,.06]])
  cloth(arm,blue,[[-.082,.069,.077],[-.04,.074,.081],[.016,.075,.081],[.049,.059,.062],[.067,.024,.031,0,-d*.022]])
  cloth(arm,sky,[[-.097,.07,.077],[-.082,.072,.079]])
  cloth(elbow,white,[[-.251,.047,.046],[-.225,.054,.054],[-.2,.05,.049],[-.17,.055,.055],[-.081,.061,.061],[-.008,.06,.064],[.038,.044,.054]])
  cloth(elbow,blue,[[-.279,.039,.039],[-.244,.047,.046]])
  cord(arm,blue,.009,[d*.067,-.089,0],[d*.061,-.2,0],[d*.058,-.279,0])
  cord(elbow,blue,.009,[d*.059,0,0],[d*.057,-.108,0],[d*.048,-.24,0])
  oval(elbow,skin,0,-.329,0,.034,.074,.043,-.14)
  oval(elbow,skin,-d*.021,-.32,-.031,.018,.037,.02,.31)
 }
 for(const [group,parts] of groups){
  if(!parts.length)continue
  const mesh=new T.Mesh(mergeGeometries(parts),mat)
  mesh.receiveShadow=true;group.add(mesh)
  for(const p of parts)p.dispose()
 }
 return {root,hips,chest,head,limbs}
}
