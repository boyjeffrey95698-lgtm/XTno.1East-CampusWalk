import {createStudent} from './student.mjs'
import {makeSteps} from './footsteps.mjs'
import {createMotion} from './gait.mjs'
import {shoeSamples,stepSurface,sets,exposure,front,rear,loadSurfaces,meadow,captureCampus} from './surface.js'
import {installFlag} from './flag.mjs';
import {setupMap} from './atlas.js';
import * as T from 'three';
import {precipitation} from './precipitation.js'
import {addGroves} from './grove.js';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
const $=id=>document.getElementById(id),canvas=$('screen'),pi=Math.PI,{sin,cos,abs,min,max,hypot,sqrt}=Math,clamp=T.MathUtils.clamp,V=T.Vector3;
let R,seed=789;function rand(){seed=seed*16807%2147483647;return seed/2147483647}
const icons={moon:'M20 15A9 9 0 0 1 9 3a9 9 0 1 0 11 12Z',map:'M3 5l6-3 6 3 6-3v20l-6 3-6-3-6 3ZM9 2v20M15 5v20',sun:'M17 12a5 5 0 1 0-10 0 5 5 0 0 0 10 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4m11.2 11.2L19 19M5 19l1.4-1.4M17.6 6.4 19 5',rain:'M5 15a4 4 0 0 1 .5-8 6 6 0 0 1 11.7.6A4 4 0 0 1 19 15M10 13l-3 6m8-6-4 9m7-5-2 4',snow:'M12 2v20m-3-17 3 3 3-3M9 19l3-3 3 3M3 7l18 10M3 17 21 7M3 11l4-2-1-4M18 5l-1 4 4 2M3 13l4 2-1 4M21 13l-4 2 1 4',air:'M8 10h8v5H8zM5 8l4 3m10-3-4 3M5 18l4-4m10 4-4-4M7 6a2.5 2.5 0 1 0 0 .01M22 6a2.5 2.5 0 1 0 0 .01M7 19a2.5 2.5 0 1 0 0 .01M22 19a2.5 2.5 0 1 0 0 .01',mute:'M3 9h4l5-4v20l-5-4H3zM16 10l5 5m-5 0 5-5',audio:'M3 9h4l5-4v20l-5-4H3zM16 8q4 4 0 8m3-11q6 7 0 14',run:'M16 4a1.6 1.6 0 1 0 .1 0M5 10l3-3 5 1 3 4h4M13 8l-3 6 5 3 1 5M9 17l-2 3H2',eye:'M2 12q10-16 20 0-10 16-20 0ZM15 12a3 3 0 1 0-6 0 3 3 0 0 0 6 0',jump:'M12 17V3M6 9l6-6 6 6M4 21h16',down:'M12 3v20M6 11l6 6 6-6M4 21h16',full:'M9 3H3v6m12-6h6v6M3 15v6h6m12-6v6h-6'};
function icon(i){return '<svg viewBox="0 0 24 24"><path d="'+icons[i]+'"/></svg>'}
document.querySelectorAll('[data-i]').forEach(e=>{e.insertAdjacentHTML('afterbegin',icon(e.dataset.i));e.setAttribute('aria-label',e.title||'地点')});
let timer;function say(s){$('msg').textContent=s;$('msg').style.opacity=1;clearTimeout(timer);timer=setTimeout(()=>$('msg').style.opacity=0,2100)}
window.addEventListener('error',ev=>{$('info').textContent=ev.message});
try{R=new T.WebGLRenderer({canvas,antialias:true,powerPreference:'high-performance'})}catch(e){$('info').textContent='请用启用 WebGL 2 的 Chrome 或 Edge 打开';throw e}
const scene=new T.Scene(),cam=new T.PerspectiveCamera(66,1,.13,1800),skyC=new T.Color(0xc4dff2),rain={value:0},snow={value:0},time={value:0};
let atlas,gardenLens=false;
const touchDevice=matchMedia('(pointer:coarse)').matches
const compact=touchDevice||navigator.deviceMemory<=4
let resolution=1,frameTime=20,samples=0,steady=0,qualityStamp=0
function adapt(t,ms){
 if(wxProgress<1||dayProgress<1)return
 if(!last||document.hidden||t<qualityStamp||ms<=0)return
 ms=min(ms,120)
 frameTime+=.09*(ms-frameTime)
 if(++samples<30)return
 samples=0
 if(frameTime>32&&resolution>.62){
  resolution=max(.62,resolution-.12);steady=0
 }else if(frameTime<19&&resolution<1&&++steady>=4){
  resolution=min(1,resolution+.065);steady=0
 }else{if(frameTime>=19)steady=0;return}
 qualityStamp=t+1800;resize()
}
let rotated=false,viewW,viewH
function resize(){
 rotated=touchDevice&&innerHeight>innerWidth
 viewW=rotated?innerHeight:innerWidth
 viewH=rotated?innerWidth:innerHeight
 document.body.classList.toggle('rotated',rotated)
 document.body.style.setProperty('--vw',viewW+'px')
 document.body.style.setProperty('--vh',viewH+'px')
 const ratio=min(max(devicePixelRatio,compact?1:1.18),compact?1.6:2.2,Math.sqrt((compact?1320000:4480000)/(viewW*viewH)))*resolution
 if(abs(R.getPixelRatio()-ratio)>.001)R.setPixelRatio(ratio)
 if(canvas.width!==Math.floor(viewW*ratio)||canvas.height!==Math.floor(viewH*ratio))R.setSize(viewW,viewH,false)
 cam.aspect=viewW/viewH;cam.fov=typeof gardenLens==='number'?clamp(Math.atan(gardenLens/cam.aspect)*360/Math.PI,gardenLens===.853?51.3:gardenLens===1.53?81:19,112):gardenLens?Math.max(51.7,Math.min(113,Math.atan(.86/cam.aspect)*360/Math.PI)):cam.aspect<1?78:63;cam.updateProjectionMatrix()}resize();onresize=resize;
R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;R.shadowMap.autoUpdate=false;R.shadowMap.needsUpdate=true;
scene.fog=new T.FogExp2(skyC,.00225);
const hemi=new T.HemisphereLight(0xdbe9ff,0xe5c8aa,1.24),sun=new T.DirectionalLight(0xfff2df,2.2)
sun.position.set(-198,302,78);sun.target.position.set(118,0,-140);sun.castShadow=true;
sun.shadow.mapSize.setScalar(min(R.capabilities.maxTextureSize,compact?2048:4096));
Object.assign(sun.shadow.camera,{left:-268,right:268,top:240,bottom:-240,near:10,far:960});sun.shadow.camera.updateProjectionMatrix();sun.shadow.normalBias=.085;sun.shadow.bias=-.00012;scene.add(sun,sun.target,hemi);
const noise=new T.DataTexture(Uint8Array.from({length:256*256},()=>rand()*255),256,256,T.RedFormat);
noise.wrapS=noise.wrapT=T.RepeatWrapping;noise.magFilter=T.LinearFilter;noise.minFilter=T.LinearMipMapLinearFilter;noise.generateMipmaps=true;noise.needsUpdate=true;
const mirror=new T.PerspectiveCamera(),rt=new T.WebGLRenderTarget(compact?416:864,compact?240:504),projection={value:new T.Matrix4()},reflection={value:null},recording={value:0};
const night={value:0};
const mistTime={value:0},wet={value:0},packSnow={value:0}
let U={exposureGrid:exposure,campusFront:front,campusRear:rear,wet,packSnow,night,rain,snow,tm:time,noiseMap:{value:noise},projection,reflection,recording};
const sky=new T.Mesh(new T.SphereGeometry(1250,48,28),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,uniforms:U,vertexShader:`varying vec3 dir;void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec3 dir;uniform float rain,snow,tm,night;uniform sampler2D noiseMap;
float n(vec2 p){return texture2D(noiseMap,p/256.).r;}
void main(){vec3 d=normalize(dir);float h=max(d.y,0.);float a=rain+snow;
vec3 sky=mix(vec3(.81,.90,1.),vec3(.042,.245,.56),pow(smoothstep(.0,.86,h),.46));
vec2 q=d.xz/(h+.075)*2.65+vec2(4.+tm*.022,8.);q.y*=1.19;
float f=n(q)*.48+n(2.2*q)*.23+n(q*5.2)*.16+n(q*12.)*.08+n(q*23.)*.05;
// Breaking cloud edges drift at a second wind speed.
vec2 flow=q*1.75+vec2(tm*.013,0.);
f+=.057*(n(flow*17.)-.5)+.026*(n(flow*32.)-.5);
float c=smoothstep(.488,.655,f+.085*a)*smoothstep(.02,.18,h);
float edgeLight=smoothstep(.49,.61,f)-smoothstep(.6,.71,f);
float forwardScatter=pow(max(.0,dot(normalize(vec3(-316.,302.,218.)),d)),5.);
vec3 haze=vec3(.94,.892,.83)*(.095+.12*forwardScatter)*exp(-h*5.);
sky=sky*vec3(.93,.986,1.)+haze;
sky=mix(sky,mix(vec3(.63,.73,.87),vec3(1.04,1.02,.99),smoothstep(.46,.63,f+.021*d.y)),c*.94);
sky=mix(sky,mix(vec3(.28,.36,.45),vec3(.76,.82,.87),.4*c+.45*(1.-h)),rain*.96+snow*.71);
vec3 sunDir=normalize(vec3(-316.,302.,218.));
float align=max(0.,dot(d,sunDir));
sky+=vec3(1.,.91,.72)*(.31*pow(align,21.)+.93*pow(align,430.)+3.1*smoothstep(.99992,.99996,align))*(1.-a)*(1.-.89*c);
float slopeLight=.5+n(q+vec2(-.17,.23))-.5*f;
sky+=vec3(1.,.93,.8)*(1.-a)*(.134*edgeLight*(.69+forwardScatter)+.19*(.84-slopeLight)*c);
float overcast=smoothstep(0.,.82,a);
float strata=.54*n(q*.72+vec2(tm*.029,0.))+.32*n(2.1*q)+.14*n(6.*q);
vec3 storm=mix(vec3(.142,.192,.249),vec3(.59,.664,.712),clamp(.26+.48*(1.-h)+1.36*(strata-.5),0.,1.));
sky=mix(sky,storm*rain+vec3(.74,.813,.88)*snow*(.77+.38*strata),overcast*a*.77);
// A sunlit cloud lip above a slightly cooler base. Keep the gradient
// soft towards the horizon where separate cloud pixels become subpixel.
float cloudBase=smoothstep(.22,.71,strata+.12*f);
float lip=smoothstep(.03,.31,h)*c*(1.-a);
sky+=lip*(.12+.29*forwardScatter)*(f-n(q+vec2(-.13,.095)))*vec3(1.,.93,.76);
sky*=1.-.066*lip*(1.-edgeLight);
sky*=1.-.19*rain*cloudBase;
sky+=vec3(.52,.61,.67)*(.072*rain+.135*snow)*exp(-h*4.1);
float dusk=4.*night*(1.-night);
vec3 lune=normalize(vec3(.44,.37,-1.));
float sep=length(d-lune);
vec2 cell=d.xz/(1.+d.y*.88)*375.;
float bright=texture2D(noiseMap,(floor(cell)+.5)/256.).r;
float stars=smoothstep(.983,1.,bright)*(1.-smoothstep(.025,.30,length(fract(cell)-.5)))*smoothstep(.04,.33,h);
vec3 dark=mix(vec3(.031,.062,.136),vec3(.002,.005,.023),pow(h,.54));
dark+=vec3(.037,.046,.062)*c+(.035*rain+.059*snow);
dark+=(1.-c*.9)*(1.-.94*a)*vec3(.8,.89,1.)*(.93*stars+1.-smoothstep(.027,.029,sep)+.19*exp(-sep*10.));
sky=mix(sky,dark,smoothstep(0.,1.,night));
sky=mix(sky,vec3(.88,.312,.13),dusk*.65*exp(-h*5.)*(1.-.8*a));
gl_FragColor=vec4(sky,1.);
#include <colorspace_fragment>
}`}));sky.renderOrder=-10;scene.add(sky)
// One bit per classroom, keyed to the bays and storeys in teaching.py.
// 18/30 per outside wing and 24/40 per courtyard wing. Side corridors
// have at most two lights in a row. No time-based or per-pixel randomness.
const roomLights=`
float roomLight(vec3 p){
 float x=abs(p.x), y=-p.z;
 int f=clamp(int(floor((p.y-3.1)/3.38)),0,4);
 if(x<17.||x>61.3)return f==0||f==2||f==3?1.:0.;
 if(y>77.35&&y<93.6){
  int bay=clamp(int(floor((y-78.14)/4.88)),0,2);
  return bay==f%3?0.:1.;
 }
 bool court=y>75.5&&y<95.5;
 int bay=court?clamp(int(floor((x-19.45)/4.68)),0,7):clamp(int(floor((x-17.)*6./44.)),0,5);
 if(y>85.46){bay=(court?7:5)-bay;f=4-f;}
 // Same number on each floor, different tenants on the two sides.
 if(p.x<0.)bay=(bay+2+f%2)%(court?8:6);
 const int outer[5]=int[5](44,51,29,43,22);
 const int inner[5]=int[5](181,110,153,214,107);
 return float(((court?inner[f]:outer[f])>>bay)&1);
}
`
function makeMat(tag){
 const family=tag==='ASPHALT'?'road':tag==='GREEN'?'grass':['WALL','PLAZA','COURTSTONE','BAND','PINK'].includes(tag)?'wall':null
 const Material=family?T.MeshStandardMaterial:T.MeshLambertMaterial
 let m=new Material({vertexColors:true,side:T.DoubleSide});
 m.customProgramCacheKey=()=>tag;
 m.onBeforeCompile=s=>{
 Object.assign(s.uniforms,U,family?sets[family]:{});
 s.vertexShader='varying vec3 wpos;\n'+s.vertexShader.replace('#include <worldpos_vertex>','#include <worldpos_vertex>\n wpos=worldPosition.xyz;');
 s.fragmentShader=roomLights+'uniform sampler2D exposureGrid,albedoScan,normalScan,armScan;uniform samplerCube campusFront,campusRear;varying vec3 wpos;uniform float rain,snow,tm,night,wet,packSnow;uniform sampler2D noiseMap,reflection;uniform mat4 projection;uniform float recording;\n'+s.fragmentShader.replace('#include <normal_fragment_maps>',`
 if(recording>.5 && wpos.y<.37)discard;vec3 N=inverseTransformDirection(normal,viewMatrix);float up=max(0.,N.y);
 vec2 q=wpos.xz+vec2(wpos.y*.63,wpos.y);
 float n1=texture2D(noiseMap,q*.0013).r-.5;
 float n2=texture2D(noiseMap,q*.038).r-.5;
 float n3=texture2D(noiseMap,q*.133).r-.5;
 float dust=n1*.12+n2*.085+n3*.063;
 diffuseColor.rgb*=1.+dust;
 float cover=packSnow*smoothstep(.22,.96,up+n1*.18);
 float depth=distance(cameraPosition,wpos);
 vec2 planeUV=vec2(abs(N.z)>.65?wpos.x:wpos.z,wpos.y);
 vec2 st=mix(planeUV,wpos.xz,step(.65,up));
 float macro=texture2D(noiseMap,st*.0009).r;
 float fine=texture2D(noiseMap,st*.086).r-.5;
 #ifdef WOOD
 // Project longitudinal fissures around the trunk. The whitewash follows
 // the same relief but is less contrasty, with darker soil at the base.
 float wash=step(.5,diffuseColor.r);
 float grainU=dot(wpos.xz,vec2(.82,.58))+.008*n2;
 float deep=texture2D(noiseMap,vec2(grainU*.105,wpos.y*.009)).r;
 float grain=texture2D(noiseMap,vec2((grainU+.016*deep)*.284,wpos.y*.027)).r;
 float fissure=1.-smoothstep(.07,.38,grain+.35*deep);
 float detail=1.-smoothstep(8.,36.,depth);
 diffuseColor.rgb*=1.+detail*(.84*(deep-.5)+.74*(grain-.5)-.54*fissure)*(1.-.57*wash);
 diffuseColor.rgb*=vec3(.89,.94,.98)*(.84+.16*smoothstep(.12,.46,wpos.y));
 diffuseColor.rgb*=1.-.16*wet;
 #endif
 #ifdef TREE
 float veins=texture2D(noiseMap,st*.059).r;
 float airy=texture2D(noiseMap,q*.016).r;
 if(veins+.3*airy<.255 && depth<78.)discard;
 diffuseColor.rgb*=vec3(.77,.87,.66)*(.72+veins*.48+airy*.21+n1*.56+n2*.6+n3*.84);
 cover=packSnow*smoothstep(.14,.76,up+n2*.5);
 #endif
 #ifdef GREEN
 if(wpos.x>222.&&wpos.x<276.&&wpos.z< -109.&&wpos.z> -124.&&wpos.y<.24){
   float wear=smoothstep(-.17,.37,n2+.54*n1+.3*fine+.42*(macro-.5));
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.375,.268,.14),wear*.86);
 }
 if(wpos.x>83.48&&wpos.x<151.02&&wpos.z< -117.&&wpos.z> -174.&&wpos.y>.95&&up>.9&&length(wpos.xz-vec2(118.,-145.5))<18.65){
  float straw=smoothstep(-.21,.32,n1+.51*n2+fine*.27+.3*(macro-.5));
  diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.5,.347,.104),.7*straw);
 }
 if(wpos.x>79.9 && wpos.x<156.5 && wpos.z< -35. && wpos.z> -69.){
  diffuseColor.rgb*=vec3(.78,.78,.81)*(.89+.27*macro+.19*n2);
  if(wpos.y<.18)diffuseColor.rgb+=vec3(.034,.013,.009)*smoothstep(.1,.49,n1+n2*.38);
 }
 diffuseColor.rgb*=vec3(.94,.99,.85)*(.74+macro*.39+n1*.47+n2*.4+n3*.51);
 if(wpos.y>.24){
  float leaf=texture2D(noiseMap,q*.064).r;
  diffuseColor.rgb*=vec3(.94,1.04,.92)*(.77+.58*leaf+.37*fine+.42*n2);
 }
 #endif
 #if defined(PINK) || defined(BAND)
 #ifdef PINK
 vec2 grid=st*vec2(1.84,1.8);
 #else
 vec2 grid=st*vec2(10.4,10.4);
 #endif
 vec2 slope=max(fwidth(grid),vec2(.0001));
 vec2 lines=abs(fract(grid+.5)-.5)/slope;
 float groove=1.-smoothstep(.0,1.09,min(lines.x,lines.y));
 diffuseColor.rgb*=1.-.38*groove*(1.-smoothstep(.35,1.28,max(slope.x,slope.y)))+.048*fine;
 #endif
 #ifdef WALL
 if(up<.5){
 vec2 tile=st*vec2(4.1,7.4);
 if(wpos.y>4.9&&wpos.z< -192.&&wpos.x<11.)tile=st*vec2(.82,1.36);
 vec2 seam=abs(fract(tile+.5)-.5)/max(fwidth(tile),vec2(.0001));
 float outline=1.-smoothstep(.0,.98,min(seam.x,seam.y));
 diffuseColor.rgb*=1.-.177*outline*(1.-smoothstep(.25,1.42,max(fwidth(tile.x),fwidth(tile.y))));
 diffuseColor.rgb*=.972+fine*.092+.04*macro;
 }
 #endif
 #ifdef BITUMEN
 vec2 roofs=st*vec2(.17,1.0);
 float lap=abs(fract(roofs.y+.5)-.5)/max(fwidth(roofs.y),.0001);
 diffuseColor.rgb*=.91+.4*n1+.24*n2+.18*n3+.41*fine+.14*macro;
 diffuseColor.rgb+=.018*(1.-smoothstep(.04,1.,lap))*(1.-smoothstep(.42,1.1,fwidth(roofs.y)));
 #endif
 #ifdef SOLID
 // Painted concrete. Subtle grime in the tread corners and pigment wear
 // on the exposed nosings. All details use the same pitch as floorAt.
 if(wpos.x>=194.&&wpos.x<=302.&&wpos.z>=-81.521&&wpos.z<=-75.999&&wpos.y<2.16){
  float pitchStep=wpos.x<196.5?.46:.92;
  float along=mod(81.52+wpos.z,pitchStep);
  float detail=1.-smoothstep(13.,55.,depth);
  float seam=1.-smoothstep(.0,.036,abs(mod(wpos.x-194.+2.5,5.)-2.5));
  float exposedEdge=1.-smoothstep(.0,.074,along);
  float foot=up>.75?pitchStep-along:mod(wpos.y-.175,pitchStep*(.33/.92));
  float contact=1.-smoothstep(.0,.16,foot);
  diffuseColor.rgb*=1.-.27*contact-.08*detail*seam+.2*n1+.19*fine+.24*n3*detail;
  if(up>.75)diffuseColor.rgb*=1.+.18*detail*exposedEdge;
 }
 if(up>.72 && wpos.y<2.3 && wpos.x>80. && wpos.x<197. && wpos.z< -102.){
   diffuseColor.rgb*=.97+.21*n1+.19*n2+.21*fine;
 }
 #endif
 #if defined(WALKTILE) || defined(TACTILE)
 vec2 tile=fract(st*2.)-.5;
 vec2 edge=.5-abs(tile);
 float line=min(edge.x,edge.y);
 #ifdef WALKTILE
 float radius=length(tile);
 vec2 grid=abs(fract(tile*4.+.5)-.5)*.25;
 float cut=min(abs(radius-.177),tile.x*tile.y<0.?min(abs(radius-.33),abs(radius-.49)):max(.18-radius,min(grid.x,grid.y)));
 line=min(line,cut);
 #else
 line=min(line,abs(fract((abs(wpos.x)-54.92<.23&&abs(wpos.z+85.46)>.22?st.x:st.y)*12.)-.5)*.166);
 #endif
 float aa=clamp(fwidth(line),.002,.045);
 diffuseColor.rgb*=1.+fine*.16-.46*(1.-smoothstep(.005,.013+aa,line))*(1.-smoothstep(9.,38.,depth));
 #endif
 #ifdef COURTSTONE
 vec2 cut=vec2(st.x+st.y,st.x-st.y)*vec2(3.18,1.59);
 vec2 sep=abs(fract(cut+.5)-.5)/max(fwidth(cut),vec2(.0001));
 diffuseColor.rgb*=1.+n1*.072+fine*.21-.215*(1.-smoothstep(.08,.92,min(sep.x,sep.y)))*(1.-smoothstep(.35,1.,max(fwidth(cut.x),fwidth(cut.y))));
 #endif
 #ifdef FLOWER
 if(wpos.x>312.){
  vec2 patchUV=wpos.xz*12.+vec2(n2,n3)*1.5;
  float detail=1.-smoothstep(.2,1.1,length(fwidth(patchUV)));
  float dotBloom=1.-smoothstep(.1,.46,length(fract(patchUV)-.5));
  float petal=smoothstep(-.34,.1,.6*n1+.61*fine+.4*n3+.36*(dotBloom-.31)*detail);
  diffuseColor.rgb=mix(vec3(.061,.105,.026),diffuseColor.rgb,petal)*(.79+.41*fine+.35*n2+.23*n3);
  diffuseColor.rgb+=vec3(.39,.136,.2)*detail*dotBloom*petal;
 }
 #endif
 #ifdef SOIL
 float grit=texture2D(noiseMap,st*.53).r-.5;
 float canopy=length(vec2(wpos.x-174.,clamp(floor((-wpos.z-16.)*.1+.5),0.,5.)*10.+16.+wpos.z));
 float roots=1.-smoothstep(.27,1.62,canopy+.52*n2);
 diffuseColor.rgb*=vec3(1.,.965,.9)*(1.+.42*n1+.2*n2+.23*n3+.38*fine+.36*grit);
 diffuseColor.rgb*=1.-.32*roots-.16*exp(-3.*abs(wpos.x-169.));
 #endif
 #ifdef ASPHALT
 float grain=texture2D(noiseMap,st*.235).r-.5;
 float close=1.-smoothstep(8.,44.,depth);
 diffuseColor.rgb*=.97+.22*n1+.21*n2+.32*fine+.41*grain*close;
 float kerb=wpos.x>310.?abs(abs(wpos.x-328.)-6.):min(abs(abs(wpos.x-160.)-4.),abs(abs(wpos.x-76.)-4.));
 if(wpos.z< -8.&&wpos.z> -267.)diffuseColor.rgb*=1.-.19*exp(-3.25*kerb);
 float wheels=min(abs(abs(wpos.x-160.)-1.84),abs(abs(wpos.z+2.55)-2.2));
 if(wpos.x>156.&&wpos.x<164.||wpos.x>169.&&wpos.z> -7.25)diffuseColor.rgb*=1.-.069*exp(-2.6*wheels*wheels);
 #endif

 #ifdef PLAZA
 vec2 t=st*vec2(1.2,1.65);
 if(abs(wpos.x)<36.&&wpos.z< -20.&&wpos.z> -49.5&&up>.95){
  t=(st+vec2(0.,49.))*vec2(1.,1.);
  diffuseColor.rgb*=vec3(.98,1.01,1.045);
 }
 if(up<.5)t=st*vec2(1.28,1.72);
 vec2 aa=max(fwidth(t),vec2(.00001));
 vec2 seam=abs(fract(t+.5)-.5)/aa;
 float line=1.-smoothstep(.15,1.,min(seam.x,seam.y));
 vec2 tileId=floor(t);
 float seed=fract(sin(dot(mod(tileId,128.),vec2(12.15,39.91)))*412.21);
 diffuseColor.rgb*=1.+.093*(seed-.5)+fine*.104-.34*line*(1.-smoothstep(.14,.94,max(aa.x,aa.y)));
 #endif
 #ifdef HALL
 vec2 t=planeUV*vec2(.87,.93);
 vec2 seam=abs(fract(t+.5)-.5)/max(fwidth(t),vec2(.0001));
 diffuseColor.rgb*=.77+macro*.44-.36*(1.-smoothstep(.1,1.,min(seam.x,seam.y)));
 #endif
 
 #if defined(PLAZA) || defined(COURTSTONE) || defined(ASPHALT) || defined(SOLID)
 cover*=clamp(.71+.19*macro+.16*n1,.47,.94);
 #endif
 #ifdef SCANNED_SURFACE
  // Source JPEGs are decoded as raw values. Modulate the campus paint
  // by the scan's relative luminance rather than tinting it a second time.
  vec2 scanUV=st*.236;
  float normalAmount=.24;
  #ifdef ASPHALT
   scanUV=st*.26;normalAmount=.59;
  #endif
  #ifdef GREEN
   scanUV=st*.37;normalAmount=.51;
  #endif
  vec3 photo=texture2D(albedoScan,scanUV).rgb;
  vec3 packedARM=texture2D(armScan,scanUV).rgb;
  vec2 tilt=texture2D(normalScan,scanUV).rg*2.-1.;
  float luma=dot(photo,vec3(.28,.59,.13));
  #ifdef ASPHALT
   diffuseColor.rgb*=vec3(1.12,1.11,1.06)*clamp(.99+1.64*(luma-.35),.52,1.65);
  #elif defined(GREEN)
   float tufts=clamp(.99+2.21*(luma-.24),.46,1.55);
   if(abs(wpos.x-249.)<34.01 && abs(wpos.z+180.)<52.51)tufts=mix(1.,tufts,.28);
   diffuseColor.rgb*=mix(vec3(.92,1.04,.98),vec3(1.19,1.18,1.06),macro)*tufts;
  #else
   float vertical=1.-smoothstep(.4,.82,up);
   float aging=smoothstep(.55,.86,macro+.21*n1+.12*fine);
   float streak=texture2D(noiseMap,st*vec2(.042,.0018)).r;
   float baseStain=exp(-max(.0,wpos.y)*1.1);
   float runoff=smoothstep(.51,.89,streak*.75+.25*macro);
   float dirt=(.061*aging+.1*baseStain+.07*aging*streak+.17*wet*runoff)*vertical;
   diffuseColor.rgb*=clamp(1.015+2.1*(luma-.448),.71,1.25)*(1.-dirt*vec3(.8,.95,1.2));
  #endif
  vec3 perturb=up>.65?vec3(tilt.x,0.,tilt.y):(abs(N.z)>.65?vec3(tilt.xy,0.):vec3(0.,tilt.y,tilt.x));
  normal=normalize(normal+mat3(viewMatrix)*perturb*normalAmount*(1.-.81*packSnow));
  roughnessFactor=mix(clamp(packedARM.g,.48,.96),.92,packSnow);
  roughnessFactor=mix(roughnessFactor,.29,wet*.68*up);
  diffuseColor.rgb*=mix(.56+.44*packedARM.r,1.,packSnow);
 #endif
 bool covered=abs(wpos.x)>18.5&&abs(wpos.x)<61.5&&wpos.z< -65.7&&wpos.z> -105.3&&(wpos.z> -76.5||wpos.z< -94.4||abs(wpos.x)>55.45)&&wpos.y<3.4;
 float sideDistance=abs(wpos.x);
 covered=covered||(wpos.y<5.2&&((sideDistance<10.75&&abs(wpos.z+62.6)<3.44-.029*sideDistance*sideDistance)||
  (sideDistance<8.3&&wpos.z< -103.&&wpos.z> -108.)))||
  (wpos.y<15.&&wpos.x>167.&&wpos.x<187.&&abs(wpos.z+180.)<28.);
 if(covered)cover=0.;
 // Snow collects first in patches. Road wheel paths remain compressed.
 if(cover>.001){
  float drift=.64*n1+.24*n2+.17*n3+.08*fine;
  if(depth<38.&&up>.8){
   float ridge=texture2D(noiseMap,mat2(.042,-.011,.006,.009)*wpos.xz).r;
   drift+=.22*(ridge-.5)*(1.-smoothstep(17.,38.,depth));
  }
  cover*=clamp(.96+drift,0.,1.)*smoothstep(-.41,.42,packSnow+drift-.15);
  #ifdef ASPHALT
   vec2 p=vec2(wpos.x,-wpos.z);
   p+=vec2(.144,.124)*sin(p.yx*vec2(.083,.125))+.054*sin(p.yx*.28);
   float track=min(abs(abs(p.x-160.)-1.62),abs(abs(p.y-53.)-1.65));
   if(p.x<77.)track=min(track,abs(abs(p.y-111.85)-1.73));
   float rut=(1.-smoothstep(.105,.41,track+.114*n2+.061*n3));
   float slush=1.-smoothstep(.0,.165,abs(track-.33+.08*n2));
   cover*=.97-(.52+.33*n1+.12*n2)*rut+.11*slush;
   cover=min(1.,cover);
   diffuseColor.rgb*=1.-packSnow*.27*rut;
  #endif
 }
 vec3 powder=vec3(.87,.926,.994)*(.99+.086*fine+.095*n3);
 if(cover>.002){
  // Snow banks up at exposed tread backs and takes a cool cast in shade.
  float driftWave=n1+.39*n2+.14*fine;
  float bank=smoothstep(-.18,.39,driftWave);
  if(wpos.x>=194.&&wpos.x<=302.&&wpos.z>=-81.52&&wpos.z<=-76.&&wpos.y<2.16){
   float tread=fract((81.52+wpos.z)/(wpos.x<196.5?.46:.92));
   cover*=smoothstep(.00,.15,tread+.04*n2);
   bank=max(bank,smoothstep(.55,.98,tread));
  }
  #ifndef ASPHALT
   cover=mix(cover,1.,packSnow*packSnow*up*(.4+.43*bank));
  #endif
  if(depth<18.&&up>.8){
   // Ground crystals stay attached to the surface as the camera moves.
   float grain=texture2D(noiseMap,st*.246).r;
   powder*=(1.+(.14*(grain-.5)+.22*smoothstep(.87,.99,grain))*(1.-smoothstep(4.,18.,depth)));
  }
  powder*=mix(vec3(.77,.849,.97),vec3(1.04,1.028,1.),.32+.63*bank);
 }
 diffuseColor.rgb=mix(diffuseColor.rgb,powder,cover);
 diffuseColor.rgb*=1.-(.17*rain+.25*wet)*(covered?.18:1.);
 `).replace('#include <opaque_fragment>',`
 vec3 eye=normalize(cameraPosition-wpos);
 #if defined(HALL) || defined(WINDOW) || defined(EMERALD)
 vec3 ray=reflect(-eye,N);
 float fres=pow(clamp(1.-abs(dot(N,eye)),0.,1.),3.);
 float cloud=texture2D(noiseMap,ray.xz/(abs(ray.y)+.19)*.025+tm*.00008).r;
 vec3 env=mix(vec3(.14,.23,.29),vec3(.26,.52,.89),smoothstep(.0,.87,ray.y));
 env=mix(env,vec3(.86,.91,.96),smoothstep(.49,.68,cloud*.58+.42*macro)*.68);
 float skyline=.025+texture2D(noiseMap,ray.xz*.042).r*.115;
 env=mix(vec3(.027,.047,.043),env,smoothstep(skyline-.015,skyline+.015,ray.y));
 env=mix(env,vec3(.34,.395,.44)*(.5+.8*cloud),.49*rain+.29*snow);
 // Two local reflection probes capture real campus geometry and sky.
 vec3 probeDir=normalize(ray+vec3(.006*n2,.008*n1,.005*n2));
 // Water trails follow the glazing plane and run down at different speeds.
 float rivulet=0.;
 if(wet>.004&&depth<21.&&!covered&&up<.28){
  float run=texture2D(noiseMap,vec2(planeUV.x*.26+n1*.004,(planeUV.y+tm*.71)*.008)).r;
  float bead=texture2D(noiseMap,planeUV*.177+vec2(.0,.021*tm)).r;
  rivulet=wet*(1.-smoothstep(7.,21.,depth))*(smoothstep(.71,.89,run)+.6*smoothstep(.8,.99,bead));
  probeDir.y+=.052*rivulet;
 }
 vec3 localReflection=wpos.z< -93.?textureCube(campusRear,probeDir).rgb:textureCube(campusFront,probeDir).rgb;
 env=mix(env,localReflection,.76*(1.-.55*rain-.59*snow));
 // Intersect the line of sight with a recessed room behind each window bay.
 vec2 sight=vec2(abs(N.z)>.65?eye.x:eye.z,eye.y)/max(.22,abs(dot(eye,N)));
 vec2 bay=fract(planeUV/vec2(6.4,3.38)+vec2(.12,.08));
 vec2 back=bay-sight*vec2(.49,.78);
 float innerWall=smoothstep(.42,.56,max(abs(back.x-.5),abs(back.y-.5)));
 float ceiling=smoothstep(.76,.96,back.y);
 float paneDivider=1.-smoothstep(.01,.035,abs(fract(back.x*3.)-.5));
 float shadeInside=clamp(.65+.26*innerWall+.26*ceiling-.18*paneDivider,.32,1.22);
 // Window reveals, seal shadows and a faint second reflection at grazing angles.
 vec2 bead=abs(fract(planeUV*vec2(.82,.5)+.5)-.5);
 float reveal=smoothstep(.004,.061,min(bead.x,bead.y));
 env*=.84+.16*reveal+.047*n1;
 float level=fract(sin(dot(floor(planeUV*vec2(.9,.34)),vec2(3.43,21.6)))*427.);
 #ifdef EMERALD
 vec2 joint=abs(fract(planeUV*vec2(.85,.84)+.5)-.5);
 outgoingLight=outgoingLight*.51+vec3(.002,.049,.026)*(.64+.39*level+.38*macro)+env*vec3(.034,.27,.153);
 outgoingLight*=.83+.17*smoothstep(.0,.021,min(joint.x,joint.y));
 #elif defined(HALL)
 outgoingLight=outgoingLight*.78+env*vec3(.064,.29,.22)*(.45+fres*.8)+vec3(.0,.034,.026)*(.55+n1*.51+level*.33);
 #else
 outgoingLight=outgoingLight*(.53+.42*level)+env*(.16+fres*.46+.09*level)*(1.-rain*.56);
 #endif
 #ifdef EMERALD
 // Keep the green tint of the central curtain wall even under bright clouds.
 outgoingLight=mix(outgoingLight*(.64+.36*shadeInside),env*vec3(.12,.74,.55),.13+.39*fres);
 #else
 outgoingLight=mix(outgoingLight*shadeInside,env*vec3(.72,.83,.88),(.17+.42*fres));
 #endif
 outgoingLight=mix(outgoingLight,outgoingLight*.57+env*.3,.56*rivulet);
 outgoingLight*=1.-.89*night;
 if(night>.001&&wpos.y>2.8&&up<.4){
  float lit=step(.65,fract(sin(dot(floor(planeUV*vec2(.155,.293)),vec2(9.43,13.2)))*423.));
  vec3 lightColor=vec3(.94,.805,.586);
  #if defined(EMERALD) || defined(HALL)
   lit=0.;
  #else
   if(abs(wpos.x)<62.&&wpos.z< -65.&&wpos.z> -106.){
    // Matching light output for both wings, including the top floor.
    // Evaluate the window details in mirrored coordinates on opposite sides.
    vec2 local=vec2(abs(planeUV.x),wpos.y-3.13);
    vec2 pane=fract(local/vec2(1.22222,3.38));
    float upperLight=smoothstep(.79,.96,pane.y);
    float sill=smoothstep(.39,.67,pane.y);
    float revealSide=1.-smoothstep(.02,.09,min(pane.x,1.-pane.x));
    float curtain=smoothstep(.72,.76,pane.x)*step(.6,fract(floor(local.x/3.66667)*.618+floor(local.y/3.38)*.382));
    lightColor=mix(vec3(.35,.52,.59),vec3(.9,.94,.92),sill);
    lightColor*=1.-.24*revealSide-.29*curtain;
    lightColor+=vec3(.32,.29,.21)*upperLight;
    float occupied=roomLight(wpos);
    lit=.83*occupied;
    // Unoccupied rooms still pick up dim outdoor reflections.
    outgoingLight*=1.-.45*night*(1.-occupied);
    level=1.;
   }
  #endif
  if(abs(wpos.x)<7.4&&wpos.z< -100.&&wpos.z> -107.)lit=0.;
  outgoingLight+=night*night*lightColor*lit*(.46+level*.46);
 }
 #endif
 #ifdef LED
 vec2 dotUV=fract(wpos.xy*34.)-.5;
 outgoingLight+=vec3(1.,.006,.011)*(.58+.63*(1.-smoothstep(.23,.49,length(dotUV))));
 #endif
 #ifdef LAMP
 outgoingLight+=vec3(.31,.249,.11)+night*vec3(1.,.73,.41)*1.35;
 #endif
 #if defined(BAND) || defined(WALL)
 if(night>.001&&up<.3&&wpos.y>3.3&&abs(wpos.x)>17.&&abs(wpos.x)<61.3&&wpos.z< -65.&&wpos.z> -106.){
  float edge=abs(fract((wpos.y-3.13)/3.38)-.201);
  outgoingLight+=night*night*vec3(.028,.031,.031)*roomLight(wpos)*smoothstep(.09,.212,edge);
 }
 #endif
 if(night>.001&&wpos.y<4.2){
  vec2 p=vec2(abs(wpos.x),-wpos.z);
  float d=min(length(p-vec2(7.53,8.61)),min(length(p-vec2(0.,45.9)),length(p-vec2(0.,63.))));
  float pool=.91*exp(-.024*d*d);
  if(wpos.x< -49.){
   vec2 delta=vec2(wpos.x+61.3,min(abs(p.y-48.15),abs(p.y-116.55)));
   pool+=.88*exp(-.033*dot(delta,delta));
  }
  if(wpos.x> -57.&&wpos.x<72.&&p.y>105.&&p.y<185.){
   float dx=mod(wpos.x+56.,32.)-16.;
   float dy=min(abs(p.y-119.45),min(abs(p.y-152.),abs(p.y-174.4)));
   pool+=.91*exp(-.016*(dx*dx+dy*dy));
  }
  if(wpos.x>144.&&wpos.x<176.&&p.y>7.&&p.y<269.){
   float dx=abs(wpos.x-160.)-4.11;
   float dy=min(min(abs(p.y-193.5),abs(p.y-221.5)),abs(p.y-255.5));
   for(int j=0;j<6;j++)dy=min(dy,abs(p.y-(15.5+float(j)*28.+(j>=2?1.:0.)+(j>=4?3.:0.))));
   pool+=1.22*exp(-.027*(dx*dx+dy*dy));
  }
  if(p.y>71.&&p.y<100.&&p.x<60.)pool+=.23;
  if(covered)pool+=.36+.46*exp(-.095*pow(min(abs(p.y-70.9),abs(p.y-100.06)),2.));
  if(wpos.x>169.&&wpos.x<302.&&p.y>9.&&p.y<76.)pool+=.22+.36*exp(-.005*pow(min(abs(p.y-10.),abs(p.y-75.)),2.));
  outgoingLight+=night*diffuseColor.rgb*pool*vec3(.99,.735,.46);
 }
 #if defined(WALL) || defined(SOLID) || defined(PLAZA) || defined(GREEN)
 outgoingLight*=.72+.28*smoothstep(.0,1.55,wpos.y+up*1.36);
 #endif
 if(up>.72&&wpos.y<32.){
  vec2 groundUV=(wpos.xz+vec2(80.,320.))/435.2;
  float exposure=texture2D(exposureGrid,groundUV).r;
  outgoingLight*=.16+.84*exposure;
  outgoingLight*=mix(vec3(1.),vec3(.79,.89,1.),(1.-exposure)*cover);
 }
 if(up>.86&&wpos.y<.2){
 float ao=1.-smoothstep(0.,1.72,abs(abs(wpos.x)-6.26)+max(0.,abs(wpos.z+12.96)-5.76));
 float base=1.-smoothstep(0.,2.45,max(abs(wpos.x)-61.,abs(wpos.z+84.)-19.8));
 outgoingLight*=1.-.25*ao-.32*base;
 }
 
 if(!covered&&recording<.5&&up>.94&&wet>.002){
  float fresnel=pow(max(0.,1.-abs(dot(N,eye))),3.);
  float pool=smoothstep(-.15,.19,n1+.38*n2+.21*n3+.12*wet-.04);
  pool*=1.-.83*cover;
  #ifdef GREEN
   pool*=.08;
  #endif
  float impact=0.;
  vec2 bend=vec2(0.);
  if(depth<24.&&rain>.02&&wpos.y<2.5){
   // Expanding drops with an offset secondary ring in world-space metres.
   vec2 tile=mat2(.8,-.6,.6,.8)*wpos.xz*2.12;
   float seed=texture2D(noiseMap,(floor(tile)+.5)/256.).r;
   float cycle=tm*(1.36+seed)+seed*147.3;
   float age=fract(cycle);
   seed=fract(seed+floor(cycle)*.61803);
   vec2 delta=fract(tile)-.5-.36*(vec2(fract(seed*21.),fract(seed*13.))-.5);
   float dist=length(delta),dr=dist-age*.308;
   float width=.011+depth*.00136;
   float wave=1.-smoothstep(.0,width,abs(dr));
   wave+=.37*(1.-smoothstep(.0,width,abs(dr+.077)));
   float nearDrop=(1.-smoothstep(9.,24.,depth))*rain*(.31+.69*pool);
   float front=1.-smoothstep(.0,width*1.45,abs(dr-.047));
   wave-=.33*front;
   float splash=(1.-smoothstep(.0,.061,dist))*(1.-smoothstep(.0,.17,age));
   impact=(wave*(1.-age)+1.5*splash)*nearDrop;
   bend=mat2(.8,.6,-.6,.8)*delta/(dist+.012)*impact*.015;
   impact=max(impact,0.);
   float ring=1.-smoothstep(.0,.017,abs(dist-.067-age*.21));
   impact+=ring*(1.-smoothstep(.04,.24,age))*nearDrop*(.6+n3);
  }
  float day=1.-.9*night;
  outgoingLight*=1.-.24*wet*pool;
  outgoingLight+=wet*day*vec3(.215,.289,.382)*((.078+.65*fresnel)*(.38+.62*pool)+impact*.47);
  #if defined(ASPHALT) || defined(PLAZA) || defined(SOLID) || defined(COURTSTONE)
  if(wpos.y<.21&&cameraPosition.y<39.){
   vec4 clip=projection*vec4(wpos,1.);
   vec2 uv=clip.xy/max(.01,clip.w)*.5+.5;
   float grain=texture2D(noiseMap,q*.026+vec2(.0,.035*tm)).r-.5;
   uv+=vec2(grain*.007,n2*.014+grain*.008)*(.54+.82*(1.-pool))+bend;
   vec2 border=min(uv,1.-uv);
   float valid=smoothstep(.0,.06,min(border.x,border.y));
   float fac=(.126+.59*fresnel)*(.14+.86*pool)*wet*valid*(1.-smoothstep(12.,39.,cameraPosition.y));
   outgoingLight=mix(outgoingLight,texture2D(reflection,clamp(uv,.001,.999)).rgb,fac);
  }
  #endif
 }
 #include <opaque_fragment>`);
 };
 if(tag==='BACKBOARD'){m.transparent=true;m.opacity=.26;m.depthWrite=false}
 m.defines={[tag]:1};if(family)m.defines.SCANNED_SURFACE=1;return m
}
let animateFlag
const seasons=[],interiorSigns=[];
let block=[],treeLoc=[],world=new T.Group();scene.add(world)
// A flight segment can only hit geometry at the height it actually crosses.
// Keep just the substantial faces in 12 m bins. Foliage and trim are permeable.
const flightGrid=new Map(),flightRay=new T.Ray(),hitPoint=new V(),va=new V(),vb=new V(),vc=new V()
function indexShell(g){
 const tri=new T.Triangle(va,vb,vc),pos=g.attributes.position,ix=g.index?.array
 for(let k=0;k<(ix?.length??pos.count);k+=3){
  va.fromBufferAttribute(pos,ix?ix[k]:k)
  vb.fromBufferAttribute(pos,ix?ix[k+1]:k+1)
  vc.fromBufferAttribute(pos,ix?ix[k+2]:k+2)
  if(max(va.y,vb.y,vc.y)<1.1||tri.getArea()<.55)continue
  const a=Math.floor(min(va.x,vb.x,vc.x)/12),b=Math.floor(max(va.x,vb.x,vc.x)/12)
  const c=Math.floor(min(va.z,vb.z,vc.z)/12),d=Math.floor(max(va.z,vb.z,vc.z)/12)
  const face=[va.clone(),vb.clone(),vc.clone()]
  for(let i=a;i<=b;i++)for(let j=c;j<=d;j++){
   const key=i*1024+j
   if(!flightGrid.has(key))flightGrid.set(key,[])
   flightGrid.get(key).push(face)
  }
 }
}
function flightStep(dx,dy,dz){
 const length=hypot(dx,dy,dz)
 if(length<.00001)return 0
 if(!localFlight||min(flyH,flyH+dz)>30)return 1
 const ray=flightRay
 ray.origin.set(x,flyH,-y);ray.direction.set(dx,dz,-dy).normalize()
 let allowed=length
 const target=ray.at(length+.21,va)
 const a=Math.floor(min(x,target.x)/12),b=Math.floor(max(x,target.x)/12)
 const c=Math.floor(min(-y,target.z)/12),d=Math.floor(max(-y,target.z)/12)
 for(let i=a;i<=b;i++)for(let j=c;j<=d;j++){
  const bucket=flightGrid.get(i*1024+j)
  if(!bucket)continue
  for(const f of bucket){
   if(ray.intersectTriangle(f[0],f[1],f[2],false,hitPoint)){
    allowed=min(allowed,ray.origin.distanceTo(hitPoint)-.2)
    if(allowed<=0)return 0
   }
  }
 }
 return allowed/length
}
function obtain(sceneIn){
 sceneIn.updateMatrixWorld(true)
 let groups=new Map(),individual=new Map(),trees=[];
 sceneIn.traverse(o=>{
 if(o.name.startsWith('G_乔木')){let p=new V().setFromMatrixPosition(o.matrixWorld);treeLoc.push([p.x,-p.z]);trees.push({pos:p,scale:new V().setFromMatrixScale(o.matrixWorld)})}
 if(!o.isMesh)return;
 let g=o.geometry, key=g.uuid+o.material.uuid;
 if(!groups.has(key))groups.set(key,[]);
 groups.get(key).push(o)
 });
 indexTrees();seasons.push(addGroves(world,trees,false,time,rain,night));
 let mt={};function add(obj){obj.castShadow=true;obj.receiveShadow=true;world.add(obj)}
 for(let list of groups.values()){
 let o=list[0],k=o.material.name,c=o.material.color;
 if(['leaf','jade','pine','lime','gold'].includes(k)&&o.parent?.name.startsWith('G_乔木'))continue
 if(k==='cloth'){animateFlag=installFlag(o,world,compact);continue}
 if(k==='stars')continue
 let tag=({pitSand:'SOIL',throwField:'GREEN',sandSoil:'SOIL',entryLamp:'LAMP',led:'LED',paleTile:'WALKTILE',walkTile:'WALKTILE',tactile:'TACTILE',doorGlass:'WINDOW'})[k]||(['vergePink','phlox','peony','lilac','pollen','flowerWhite','summerLeaf','summerBud'].includes(k)?'FLOWER':k==='pinkGranite'?'PINK':k==='porcelainTile'?'BAND':k==='emerald'?'EMERALD':k==='silverPath'?'COURTSTONE':k==='charcoal'?'BITUMEN':k==='road'?'ASPHALT':k==='hoop'?'BACKBOARD':k==='lamp'?'LAMP':['plaster','chalk','cream','white','stone','limestone','trim'].includes(k)?'WALL':k==="greenGlass"?"HALL":['leaf','jade','pine','lime','gold'].includes(k)?'TREE':['jadePane','blueWater','glass','ink','smoke','slate','aqua','greenGlass','sea'].includes(k)?'WINDOW':['carpet','vine','boxwood','chartreuse','wine','fern','fir','lawn','park','hedge','edge','grass','grass2','olive','rosebush'].includes(k)?'GREEN':['hallTile','terrace','plaza','gatePaving','walk','pave','sand'].includes(k)?'PLAZA':'SOLID')
 if((k==='white'||k==='bark')&&o.parent?.name.startsWith('G_乔木'))tag='WOOD'
 let geo=o.geometry.clone();for(let a in geo.attributes)if(!['normal','position'].includes(a))geo.deleteAttribute(a);
 let nc=geo.attributes.position.count,colors=new Float32Array(nc*3);
 for(let j=0;j<nc;j++)c.toArray(colors,3*j)
 geo.setAttribute('color',new T.BufferAttribute(colors,3))
 let m=mt[tag]??=makeMat(tag)
 if(list.length>3){
 let ins=new T.InstancedMesh(geo,m,list.length);list.forEach((u,i)=>ins.setMatrixAt(i,u.matrixWorld));add(ins)
 }else for(let obj of list){
 let v=geo.clone().applyMatrix4(obj.matrixWorld)
 if(/^(B0|S03|S08|S10|F02|F08|G02a)/.test(obj.parent?.name)||/^(B0|S03|S08|S10|F02|F08|G02a)/.test(obj.name))indexShell(v)
 if(k==='eastScreen'){
  const screenPane=new T.Mesh(v,new T.MeshBasicMaterial({color:0x0f1929,transparent:true,opacity:.19,depthWrite:false}))
  world.add(screenPane);continue
 }
 if(k==='canopyGlass'){
  const pane=new T.Mesh(v,new T.MeshStandardMaterial({color:0xaccbd3,roughness:.24,transparent:true,opacity:.52,depthWrite:false}))
  world.add(pane);continue
 }
 if(obj.name.startsWith('B01 内院横幅')||obj.parent?.name.startsWith('B01 内院横幅')){
  const panel=new T.Mesh(v,m)
  panel.receiveShadow=true;world.add(panel);interiorSigns.push(panel)
  continue
 }
 if(!individual.has(tag))individual.set(tag,[])
 individual.get(tag).push(v.index?v:v.toNonIndexed())
 }
 }
 for(let [tag,pieces]of individual){
 // Batch nearby buildings together so a camera on foot can skip unseen wings.
 const bins=new Map()
 for(const part of pieces){
  part.computeBoundingSphere()
  const {x,z}=part.boundingSphere.center
  const id=pieces.length<8||tag==='FLOWER'?0:Math.floor(x/104)*100+Math.floor(z/104)
  if(!bins.has(id))bins.set(id,[])
  bins.get(id).push(part)
 }
 for(const batch of bins.values()){
 const merged=batch.length===1?batch[0]:mergeGeometries(batch)
 const obj=new T.Mesh(merged,mt[tag]);add(obj)
 if(tag==='FLOWER'){
   obj.material.transparent=true
   seasons.push(t=>{obj.visible=t<1;obj.material.opacity=1-t})
  }
  }
 }
 world.updateMatrixWorld(true);world.matrixAutoUpdate=false
}
function terrain(){
 const land=new T.Mesh(new T.PlaneGeometry(1800,1800),new T.MeshLambertMaterial({color:0x85986d}));land.rotation.x=-pi/2;land.position.set(110,-.24,-140);scene.add(land)
 // soft distant ridges
 for(let l=0;l<3;l++){
 let geo=new T.BufferGeometry(),v=[],id=[]
 for(let i=0;i<=256;i++){
 let a=i*pi/128,r=430+105*l,h=34+17*l+13*sin(7*a+l)+8*cos(11*a+2*l)+6*cos(23*a)+rand()*3+20*cos(a)
 for(let z of [-20,h])v.push(100+r*sin(a),z,-130+r*cos(a))
 let j=i*2;if(i)id.push(j-2,j-1,j,j,j-1,j+1)
 }geo.setAttribute('position',new T.Float32BufferAttribute(v,3));geo.setIndex(id)
 geo.computeVertexNormals();scene.add(new T.Mesh(geo,new T.MeshLambertMaterial({color:[0x729389,0x7796ab,0x8b9faa][l],side:T.DoubleSide})))
 }
 // edge trees and a row of distant apartment silhouettes
 const dummy=new T.Object3D(),belt=[]
 for(let i=0;i<850;i++){
  let a=rand()*2*pi,u=cos(a),v=sin(a),k=1/max(abs(u),abs(v)),r=.86+rand()*1.35
  let xx=134.5+u*k*(214+rand()*45),zz=-141+v*k*(164+rand()*49)
  if(zz>13&&zz<38)continue
  belt.push({pos:new V(xx,-.24,zz),scale:new V(r,r*(.81+rand()*.51),r)})
 }
 seasons.push(addGroves(scene,belt,true,time,rain,night))
 const cityMat=new T.MeshLambertMaterial()
 cityMat.onBeforeCompile=s=>{
  s.vertexShader='varying vec3 localPos;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nlocalPos=(instanceMatrix*vec4(position,1.)).xyz;')
  s.fragmentShader='varying vec3 localPos;\n'+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
   vec2 wallUV=vec2(localPos.x+localPos.z,localPos.y);
   vec2 cell=fract(wallUV/vec2(3.05,3.26));
   if(normalize(cross(dFdx(localPos),dFdy(localPos))).y<.8){
    float glass=step(.17,cell.x)*step(cell.x,.84)*step(.26,cell.y)*step(cell.y,.87);
    diffuseColor.rgb*=mix(vec3(1.),vec3(.27,.31,.37),glass);
    diffuseColor.rgb*=1.-.21*step(.935,cell.y);
   }`)
 }
 let blocks=new T.InstancedMesh(new T.BoxGeometry(),cityMat,95)
 for(let i=0;i<95;i++){
 let a=i*.584,h=rand()*43+13;dummy.position.set(110+cos(a)*(335+75*rand()),h/2-1,-150+sin(a)*(318+45*rand()));dummy.scale.set(19+rand()*14,h,14);dummy.updateMatrix();blocks.setMatrixAt(i,dummy.matrix);blocks.setColorAt(i,new T.Color().setHSL(.08+rand()*.08,.13,.41+rand()*.3))
 }scene.add(blocks)
 // Repeated residential bays behind the campus tree line
 const boxes=new T.BoxGeometry()
 const rowMesh=(color,count)=>new T.InstancedMesh(boxes,new T.MeshLambertMaterial({color}),count)
 const walls=rowMesh(0xd3ccc3,54),caps=rowMesh(0x773d3b,54),windows=rowMesh(0x425262,54*54)
 for(let j=0;j<54;j++){
  const h=17+(j%3)*3.1,xx=-141+(j%18)*32,zz=j<18?68+12*Math.sin(j*1.7):-342-41*Math.floor((j-18)/18)
  dummy.scale.set(27,h,12);dummy.position.set(xx,h*.5,zz);dummy.updateMatrix();walls.setMatrixAt(j,dummy.matrix)
  dummy.scale.set(27.5,1.31,12.6);dummy.position.set(xx,h+.2,zz);dummy.updateMatrix();caps.setMatrixAt(j,dummy.matrix)
  for(let f=0;f<6;f++)for(let i=0;i<9;i++){
    dummy.position.set(xx+i*2.82-11.28,(f+.48)*h/6,zz+(j<18?-6.02:6.02));dummy.scale.set(1.83,h/11,.19);dummy.updateMatrix();windows.setMatrixAt(54*j+f*9+i,dummy.matrix)
  }
 }scene.add(walls,caps,windows)
}


function reflect(){
 mirror.copy(cam);mirror.position.y=.2-cam.position.y;mirror.rotation.set(-cam.rotation.x,cam.rotation.y,0,'YXZ');mirror.updateMatrixWorld();
 projection.value.multiplyMatrices(mirror.projectionMatrix,mirror.matrixWorldInverse);
 recording.value=1;reflection.value=null;sky.position.copy(mirror.position);R.setRenderTarget(rt);R.render(scene,mirror);R.setRenderTarget(null);
 reflection.value=rt.texture;recording.value=0;sky.position.copy(cam.position)
}
let weather=0,air=false,third=false,running=false,muted=true,ac,master,windGain,rainGain,buff
let playStep
function createAudio(){
 ac=new (window.AudioContext||window.webkitAudioContext)()
 master=ac.createGain();master.gain.value=0;master.connect(ac.destination)
 playStep=makeSteps(ac,master,shoeSamples)
 buff=ac.createBuffer(1,ac.sampleRate*5,ac.sampleRate)
 const a=buff.getChannelData(0)
 for(let i=0;i<a.length;i++)a[i]=Math.random()*2-1
 function layer(freq,offset,type){
  const source=ac.createBufferSource(),filter=ac.createBiquadFilter(),g=ac.createGain()
  source.buffer=buff;source.loop=true;filter.type=type;filter.frequency.value=freq;filter.Q.value=.54
  g.gain.value=0;source.connect(filter).connect(g).connect(master);source.start(0,offset)
  return g
 }
 windGain=layer(620,0,'lowpass');rainGain=layer(2850,1.27,'bandpass')
}
function updateMute(){
 if(master)master.gain.setTargetAtTime(muted||document.hidden?0:1,ac.currentTime,.022)
 for(const b of [$('audioToggle'),$('sound')]){
  b.innerHTML=icon(muted?'mute':'audio');b.classList.toggle('active',!muted)
  b.setAttribute('aria-pressed',String(!muted))
  b.title=muted?'开启声音 · U':'关闭声音 · U';b.setAttribute('aria-label',b.title)
 }
}
async function sounds(){
 try{
  if(!ac)createAudio()
  muted=!muted;updateMute()
  if(!muted&&ac.state!=='running')await ac.resume()
  say(muted?'声音已关闭':'声音已开启')
 }catch{
  muted=true;updateMute();say('暂时无法播放声音，请检查浏览器权限')
 }
}
document.addEventListener('visibilitychange',updateMute)
let audioTime=-1
// Sample shelter above the player, independent of follow camera position and pitch.
// Only architectural meshes enter flightGrid, so tree crowns never muffle rain.
const overheadRay=new T.Ray(new V(),new V(0,1,0)),ceilingHit=new V()
function listenerSheltered(){
 const height=air?flyH:floorAt(x,y)+h+1.52
 if(height<3.44&&underWing(x,y))return true
 const faces=flightGrid.get(Math.floor(x/12)*1024+Math.floor(-y/12))
 if(!faces)return false
 overheadRay.origin.set(x,height,-y)
 for(const [a,b,c] of faces){
  if(max(a.y,b.y,c.y)<=height)continue
  // Skip vertical walls and narrow architectural trim.
  if(abs((b.x-a.x)*(c.z-a.z)-(b.z-a.z)*(c.x-a.x))<1.1)continue
  if(overheadRay.intersectTriangle(a,b,c,false,ceilingHit))return true
 }
 return false
}
function ambience(r,s){
 if(!ac||muted||ac.currentTime-audioTime<.075)return
 audioTime=ac.currentTime
 const shelter=listenerSheltered()
 windGain.gain.setTargetAtTime((.043+.013*sin(audioTime*.79)+.015*s)*(shelter?.42:1),audioTime,.17)
 rainGain.gain.setTargetAtTime((shelter?.036:.105)*r*(.93+.07*sin(audioTime*1.26)),audioTime,.13)
}
function contact(side,run,landing,strength){
 const advance=landing?0:.29,px=x+advance*sin(turn),py=y+advance*cos(turn)
 footprintAt(px,py,turn,side)
 if(!ac||muted||document.hidden||ac.state!=='running')return
 const inside=listenerSheltered()
 playStep(side,run,landing,strength,stepSurface(px,py),inside?0:wet.value,inside?0:packSnow.value,inside)
}
const wx=Array.from($('weather').children);
let dusk=false,dayProgress=1,wxProgress=1,dayFrom=0,rainFrom=0,snowFrom=0,lastSnow=0,wetFrom=0,packFrom=0
function toggleNight(){
 dayProgress=0;dayFrom=night.value;dusk=!dusk
 $('night').classList.toggle('active',dusk)
 $('night').setAttribute('aria-pressed',String(dusk))
 $('night').title=dusk?'切换至白天 · N':'切换至黑夜 · N'
 say(dusk?'夜幕降临':'天色渐亮')
}
$('night').onclick=toggleNight
function setWx(i){
 if(weather===i)return
 wxProgress=0;rainFrom=rain.value;snowFrom=snow.value;wetFrom=wet.value;packFrom=packSnow.value
 weather=i
 wx.forEach((a,j)=>{a.classList.toggle('active',i===j);a.setAttribute('aria-pressed',String(i===j))})
 say(['晴天','雨天','雪天'][i])
}
wx.forEach((b,i)=>b.onclick=()=>setWx(i))
const drop=precipitation(T,false,compact,rand,mistTime,night)
const flake=precipitation(T,true,compact,rand,mistTime,night)
const steps=new T.Group();scene.add(steps,drop,flake)
const speck=document.createElement('canvas');speck.width=speck.height=64;
let ctx=speck.getContext('2d'),grad=ctx.createRadialGradient(32,32,1,32,32,31);
grad.addColorStop(0,'#fff');grad.addColorStop(.24,'#ffffff72');grad.addColorStop(1,'#ffffff00');ctx.fillStyle=grad;ctx.fillRect(0,0,64,64)
let footprint=new T.CircleGeometry(1,12),sole=new T.MeshBasicMaterial({color:0x626c86,transparent:true,opacity:.39,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2});
function footprintAt(x,y,a,d){
 if(packSnow.value<.25||underWing(x,y))return;
 let boot=new T.Mesh(footprint,sole);
 boot.rotation.set(-pi/2,-a,0,'YXZ');boot.scale.set(.061,.15,1);
 boot.position.set(x+d*.115*cos(a),floorAt(x,y)+.022,-y+d*.115*sin(a));
 if(steps.children.length>90)steps.remove(steps.children[0]);steps.add(boot)
}
function climate(dt){
 // Advance by displayed frames. A long GPU stall cannot consume a transition.
 const elapsed=document.hidden?0:min(dt,.08)
 mistTime.value+=min(elapsed,.05)
 wxProgress=min(1,wxProgress+elapsed/3.4)
 dayProgress=min(1,dayProgress+elapsed/4.4)
 const {smoothstep,lerp}=T.MathUtils
 const w=smoothstep(wxProgress,0,.91)
 const n=night.value=lerp(dayFrom,+dusk,smoothstep(dayProgress,0,1))
 const r=rain.value=lerp(rainFrom,+(weather===1),w)
 const s=snow.value=lerp(snowFrom,+(weather===2),w)
 wet.value=lerp(wetFrom,+(weather===1),smoothstep(wxProgress,weather===1?.18:.05,1))
 packSnow.value=lerp(packFrom,+(weather===2),smoothstep(wxProgress,weather===2?.26:0,1))
 if(s!==lastSnow){
  for(const update of seasons)update(smoothstep(s,.06,.99))
  if(!s)steps.clear()
  lastSnow=s
 }
 sole.opacity=packSnow.value*.39
 glowMaterial.opacity=.39*n*n
 hemi.intensity=(1.79+.47*r+.66*s)*(1-.74*n)
 hemi.color.setHex(0xdbe9ff).lerp(new T.Color(0x80a3ec),n)
 hemi.groundColor.setHex(0xe5c8aa).lerp(new T.Color(0x7c8bac),n)
 sun.color.setHex(0xfff5e8).lerp(new T.Color(0xffac6b),4*n*(1-n)).lerp(new T.Color(0x8caeff),n*n)
 sun.intensity=(2.77-2.53*r-2.61*s)*(1-.91*n)
 scene.fog.color.setHex(0xc4dff2).lerp(new T.Color(0xadbcca),r).lerp(new T.Color(0xe4ebf7),s).lerp(new T.Color(0x253858),n)
 scene.fog.density=(.00177+.00545*r+.00585*s)*(air?.61:1)
 animateFlag?.(time.value,r,s)
 ambience(r,s)
 for(const obj of [drop,flake]){
  const strength=smoothstep(obj===drop?r:s,.1,1)
  obj.visible=strength>0
  obj.material.uniforms.strength.value=strength
 }
}
// The depth-tested halos disappear behind walls and trees.
const glowMaterial=new T.SpriteMaterial({map:new T.CanvasTexture(speck),color:0xffebb6,transparent:true,depthWrite:false,blending:T.AdditiveBlending})
for(const x of [-40,-8,24,56])for(const y of [119.45,152,174.4])for(const d of [-1,1]){
 const light=new T.Sprite(glowMaterial);light.position.set(x+d*.83,6.16,-y);light.scale.set(4.7,4.7,1);scene.add(light)
}
const student=createStudent(),kid=student.root,motion=createMotion(student)
scene.add(kid)
let shadow=new T.Mesh(footprint,new T.MeshBasicMaterial({map:glowMaterial.map,color:0x091327,transparent:true,opacity:.72,depthWrite:false}));shadow.rotation.x=-pi/2;shadow.scale.set(.51,.48,1);scene.add(shadow)


const gateSpawn=['校门内路',-5.355,-.845,-.0024,.0105]
const spots=[
 ['南门广场',-4.44,13.84,.088,.188],['主教学楼',-9,33.5,.265,.282],['科研楼',71,77,1.01,.408],['办公楼',70.9,18,1.04,.277],['林荫广场',4,140,-3.02,.218],['环形花园',98.1,145.5,1.08,.06],['宿舍区',76,157,.07,.147],['学生餐厅',-4,166,-.55,.231],['大操场',249,96,-.34,.027],['篮球场',232,43,.46,.038],['南门外',0,-26.8,0,.148],['体育看台',214,170,-1.27,.225],['楼间小花园',85.45,55.05,Math.PI/2,.018],['办公楼门厅',96,8.31,.68,.48],
 ['公寓大道',93,180,pi/2,.04],['体育中心',151,180,pi/2,.087],['体育中心西门',161.3,180,pi/2,.16],['环园南路',82,111.85,pi/2,.026],
 ['学生公寓①',75.9,181,-.49,.56],['学生公寓②',78.4,180,.48,.56],['石廊花架',128.68,161.72,2.53,.055],['看台入口',203,180,-pi/2,.098],
 ['教学楼北门',-5.6,133.4,2.957,.26],['无障碍坡道',-20.64,59.56,pi/2,.057],
 ['环园北阶',118,178,pi,.018],['环园南阶',144.75,112.9,0,.042],
 ['科研楼铭文',82.64,77.22,pi/2,.018],['东侧连廊',66.9,85.46,-pi/2,.075],
 ['南翼架空层',54.92,70.9,-pi/2,-.095],['北翼架空层',54.92,100.06,-pi/2,-.095],
 gateSpawn,['球场台阶',254,88,pi,.088],['羽毛球场',184,14.2,0,-.031],
 ['西侧连廊',-66.9,85.46,pi/2,.075],['东院',26,85.46,pi/2,.125],['西院',-26,85.46,-pi/2,.125],['北广场灯下',-5,146,pi,.206],['南侧看台',249,98,pi,.034],
 ['科研楼平台',84.91,83.67,pi,-.064],['显示屏背面',0,14.93,pi,.101],
 ['操场卫生间',181.5,96,pi,.041],['球场西门',165.35,111.85,pi/2,.011],
 ['红旗广场',-4,22,.15,.177],['体育中心南北路',160,122,0,.038],
 ['球场南路',175,2.55,pi/2,.04],['门卫北路',-31,4.23,pi/2,.045],
 ['南弯铅球区',249,104,0,-.19],['双向跳远区',299.23,127,0,-.122],
 ['东南升旗台',288,99,2.25,.38],['操场东路',327,82,.21,.004],
 ['东路花坡',337.63,110,.55,-.13],['办公楼前庭',112.8,10.87,1.42,.02]
]
let x,y,h=0,yaw,pitch,flyH=0,vy=0,backup,turn=0,up=0,dn=0,keys={},jx=0,jy=0;
function setView(garden=false){
 motion.reset()
 lookX=lookY=edgeX=edgeY=0
 if(garden!==gardenLens){gardenLens=garden;resize()}
 $('air').classList.toggle('active',air);$('jump').querySelector('span').textContent=air?'上升':'跳跃';
 $('view').innerHTML=icon(air?'down':'eye')+'<span>'+(air?'下降':third?'第一人称':'第三人称')+'</span>';
 $('air').innerHTML=icon('air')+'<span>'+(air?'落地':'航拍')+'</span>';
 $('view').setAttribute('aria-label',air?'下降':third?'第一人称':'第三人称');$('jump').setAttribute('aria-label',air?'上升':'跳跃');
 $('view').title=air?'下降':'第一 / 第三人称';$('jump').title=air?'上升':'跳跃';up=dn=0
}
function returnToGate(){
 stopInputs()
 third=false
 visit(spots.indexOf(gateSpawn))
}
function visit(i){
 clearTimeout(timer);$('msg').style.opacity=0;
 [,x,y,yaw,pitch]=spots[i];h=vy=0;turn=yaw;air=localFlight=false;setView();$('panel').hidden=true;steps.clear();canvas.focus()
}
spots.forEach(([name],i)=>{let e=document.createElement('button');e.innerHTML='<small>'+String(i+1).padStart(2,'0')+'</small> '+name;e.onclick=()=>visit(i);$('spots').append(e)})
let localFlight=false
function fly(){
 if(air){
  if(!localFlight||!free(x,y)){
   ;[x,y,yaw,pitch]=backup
   say(localFlight?'下方无法落脚，已返回起飞点':'已回到取景前的位置')
  }else say('已原地落地')
  turn=yaw;air=false;localFlight=false
 }else{
  backup=[x,y,yaw,pitch];flyH=floorAt(x,y)+1.65+h
  h=vy=0;air=localFlight=true
  say('原地航拍 · E 上升 · Q 下降 · F 落地')
 }
 setView()
}
function frontAerial(){
 localFlight=false;if(!air){backup=[x,y,yaw,pitch];h=vy=0;air=true}
 x=0;y=-48;flyH=67;yaw=0;pitch=-.625;
 setView();$('panel').hidden=true;say('南门上空 · F 返回地面')
}
$('frontAir').onclick=frontAerial
function gardenAerial(){
 localFlight=false;if(!air){backup=[x,y,yaw,pitch];h=vy=0;air=true}
 x=48;y=3;flyH=44.6;yaw=.706;pitch=-.478
 setView(true);$('panel').hidden=true;say('科研楼与办公楼 · F 返回地面')
}
$('gardenAir').onclick=gardenAerial
function eastAerial(track=false){
 localFlight=false;if(!air){backup=[x,y,yaw,pitch];h=vy=0;air=true}
 if(track==='dorm'){x=77;y=162;flyH=15;yaw=0;pitch=-.101}
 else if(track){x=254;y=180;flyH=14;yaw=-pi/2;pitch=-.126}
 else{x=-28;y=148;flyH=55;yaw=1.588;pitch=-.325}
 setView(track==='dorm'?.704:track?1.004:.575);$('panel').hidden=true
}
$('dormAir').onclick=()=>eastAerial('dorm')
$('ringAir').onclick=()=>eastAerial()
$('standAir').onclick=()=>eastAerial(true)
const photoSpots=[
 [66.3,1.5,10.35,.932,-.08,.802,'办公楼侧面'],
 [71.45,88.42,7.3,1.571,.121,1.53,'科研楼正面'],
 [217,119,11.8,-.487,-.118,.884,'看台南侧'],
 [109.5,179.8,9.63,2.93,-.165,.837,'环园近景'],
 [2.27,34.2,2.48,-.072,.278,.853,'教学楼正门'],
 [53.7,167.5,19.56,-2.56,-.114,.92,'教学楼背面'],
 [36.6,24.1,12.53,-.593,-.036,1.028,'正门侧景'],
 [109,69,42,-1.31,-.506,.903,'东望教学楼'],
 [141,43,89,1.572,-.891,1.02,'球场全景'],
 [-4.35,-1.1,2.81,.061,.09,.835,'校门看广场'],
 [0,33,96,0,-1.08,.86,'教学楼俯视'],
 [140,89,92,1.571,-.76,1.07,'球场与操场'],
 [245,180,101,pi/2,-1.53,1.03,'操场全景'],
 [76,91,57,0,-.566,1.13,'林荫广场与环园'],
 [168,46,26,-1.48,-.451,.82,'小花园东侧'],
 [-108,69,42,1.31,-.506,.903,'西望教学楼'],
 [56,34,18,1.004,-.358,.891,'小花园西侧'],
 [221,99,18,-1.84,-.383,.786,'卫生间与西围栏'],
 [0,26,114,0,-1.563,1.27,'红旗广场俯视'],
 [81,-32,64,-.803,-.559,1.035,'红旗广场斜拍'],
 [163,65,32,-.045,-.42,1.04,'体育中心前林荫道'],
 [147,-32,39,1.077,-.46,1.053,'球场南路与围栏'],
 [191,42,60,0,-1.551,1.213,'羽毛球场俯视'],
 [208,13,18,-.435,-.36,.97,'羽毛球场与蓝屋'],
 [192,59,6.02,-.503,-.135,.94,'蓝色小屋'],
 [-23.5,50.2,5.65,.76,-.28,.915,'贴墙坡道'],
 [22.8,31.5,2.2,2.224,-.087,.82,'广场东阶近景'],
 [-15,35,11,-2.248,-.333,.87,'广场西阶'],
 [71.5,81.4,3.1,-1.25,-.104,1.06,'连廊外柏油路'],
 [179,12.1,6,-.216,-.192,.926,'西侧树下沙地'],
 [48.1,9.08,5.2,-.961,-.232,.937,'草坛与五级台阶'],
 [244,180,6,-pi/2,.023,1.23,'体育中心临操场侧'],
 [209,90,8.4,-1.925,-.263,1.08,'卫生间东北角'],
 [154,111.97,4.6,pi/2,-.152,1.03,'环园南路通道'],
 [3.25,39.8,10,-.27,.45,.613,'国旗近景'],
 [165.85,165.6,1.68,pi-.32,.057,1.18,'体育中心临路南段'],
 [165.85,194.4,1.68,.32,.057,1.18,'体育中心临路北段'],
 [179,111.9,1.52,pi/2,.003,1.19,'操场西入口围栏'],
 [201,100,21,-2.58,-.86,1.34,'卫生间与南看台通道'],
 [196.85,85.9,3.84,2.88,-.39,1.18,'蓝色半级踏步'],
 [0,158,13,pi,-.025,2.54,'教学楼北面全景'],
 [0,12.6,11.55,0,-.025,2.54,'教学楼南面全景'],
 [249,213,31,0,-.465,1.1,'操场北侧围栏'],
 [208,254,4.8,1.04,-.105,1.1,'北弯道近景'],
 [21,112,18,1.57,-.54,1.15,'教学楼北路'],
 [160,-13,20,0,-.68,1.19,'球场南路路口'],
 [81,-12,29,.23,-.82,1.17,'办公楼西南路口'],
 [59,33,20,.97,-.66,1.04,'斜草坛西路'],
 [-43,53.4,7.2,-1.555,-.278,1.2,'教学楼南路西口'],
 [-42,111.4,7.2,-1.555,-.278,1.2,'教学楼北路西口'],
 [177,32.8,3.89,-1.16,-.067,1.15,'羽毛球场西栅栏'],
 [-30,159,19,.047,-.21,1.02,'学生餐厅南立面'],
 [-47,178,20,-.41,-.57,.86,'餐厅西楼梯'],
 [5.4,191,1.75,0,.09,.93,'餐厅东楼梯'],
 [11.1,202.3,5.6,.96,.175,1.44,'公寓①西门'],
 [164,207,9,-1.14,.1,1.34,'公寓②东窗'],
 [69,63,12,.73,-.16,.83,'科研楼西立面'],
 [65,85.46,1.8,-pi/2,.04,.99,'教学楼东入口'],
 [-64,85.46,1.8,pi/2,.04,.99,'教学楼西入口'],
 [-61.2,213.35,6.95,1.46,.02,.81,'餐厅二楼西门'],
 [50,84,48,1.57,-.78,1.09,'科研楼西侧俯瞰'],
 [-75,174,37,.47,-.58,.88,'餐厅西侧俯瞰'],
 [81,62,10,1.09,-.59,.81,'科研楼西南树池'],
 [95.2,19,7.6,1.03,-.69,.89,'办公楼南入口'],
 [130,4.5,24,.52,-1.085,1.02,'办公楼草坪小路'],
 [144,4,12,.54,-.59,.92,'办公楼东南转角'],
 [-65.7,192,17,.34,-.58,.89,'餐厅西梯墙顶'],
 [134,4,35,0,-1.29,.8,'办公楼南侧俯瞰'],
 [249,62,61,0,-.63,1.07,'南弯与球场'],
 [275,185,46,pi/2,-1.02,1.16,'东直道与跳远区'],
 [279,112,21,2.47,-.59,1.06,'东南升旗台'],
 [317,80,28,.23,-.52,1.01,'东路花坛'],
 [125,-41,69,.04,-.745,1.0,'办公楼前庭与花园'],
 [0,-34,2.94,0,.113,.76,'校门正面'],
 [0,-43,28,0,-.609,.99,'门卫与校门广场'],
 [325,89,34,.036,-.83,1.1,'操场东侧绿化'],
 [0,-64,45,0,-.609,1.074,'校门两侧全景'],
 [326,109,4,.009,-.14,1.01,'东路林荫与路灯']
]
function photo(i){
 localFlight=false;if(!air){backup=[x,y,yaw,pitch];h=vy=0;air=true}
 const v=photoSpots[i];[x,y,flyH,yaw,pitch]=v
 setView(v[5]);$('panel').hidden=true;clearTimeout(timer);$('msg').style.opacity=0
}
photoSpots.forEach((v,i)=>{
 const b=document.createElement('button')
 b.innerHTML='<small>'+('4567890TBP'[i]||'•')+'</small>'+v[6]
 b.onclick=()=>photo(i);$('photos').append(b)
})
function toggleView(){if(!air){third=!third;setView();say(third?'第三人称':'第一人称')}}
function jump(){if(!air&&h===0)vy=4.35}
$('air').onclick=fly;$('view').onclick=toggleView;$('audioToggle').onclick=$('sound').onclick=sounds;
function togglePanel(){
 releaseView();$('panel').hidden=!$('panel').hidden
 if(!$('panel').hidden){stopInputs();$('panel').scrollTop=0}
}
$('nav').onclick=$('close').onclick=togglePanel;
for(const tab of document.querySelectorAll('[data-tab]')){
 tab.onclick=()=>{
  for(const el of document.querySelectorAll('[data-tab]')){
   const active=el===tab
   el.setAttribute('aria-pressed',String(active));$(el.dataset.tab).hidden=!active
  }
  $('panel').scrollTop=0
 }
}
$('run').onclick=()=>{
 running=!running;
 $('run').classList.toggle('active',running);
 $('run').setAttribute('aria-pressed',String(running));
 say(running?'持续加速已开启':'持续加速已关闭')
}
$('full').onclick=async()=>{
 try{
  if(document.fullscreenElement){await document.exitFullscreen();return}
  await document.documentElement.requestFullscreen()
  if(touchDevice)try{await window.screen.orientation.lock('landscape')}catch{}
 }catch{say('浏览器未允许全屏')}
}
// Touch browsers may omit click on non-primary pointers. Dispatch each HUD
// action once on its own press and suppress the subsequent synthetic click.
for(const button of document.querySelectorAll('#top button,#controls button,#home')){
 // Opening an overlay hides the original target. A primary tap must finish
 // before opening it so its native click cannot select a place underneath.
 const overlay=button.id==='nav'||button.id==='home'
 button.addEventListener('pointerdown',e=>{
  if(overlay&&e.isPrimary)return
  if(e.pointerType==='mouse'||button.id==='jump'||(button.id==='view'&&air))return
  e.preventDefault()
  button.click()
 })
 button.addEventListener('click',e=>{
  if(!overlay&&e.isTrusted&&(e.pointerType==='touch'||e.pointerType==='pen'||e.sourceCapabilities?.firesTouchEvents))e.stopImmediatePropagation()
 },true)
}
let ascendId=-1,descendId=-1
for(const button of [$('jump'),$('view')]){
 button.onpointerdown=e=>{
  if(button.id==='jump'){
   if(ascendId!==-1)return
   ascendId=e.pointerId;jump();up=1
  }else if(air&&descendId===-1){descendId=e.pointerId;dn=1}
  else return
  button.setPointerCapture(e.pointerId)
 }
}
$('expandView').onclick=$('full').onclick
document.addEventListener('fullscreenchange',()=>{
 const active=!!document.fullscreenElement
 for(const id of ['expandView','full']){
  const btn=$(id)
  btn.title=active?'退出全屏':'全屏'
  btn.setAttribute('aria-label',btn.title)
  btn.setAttribute('aria-pressed',String(active))
 }
 resize()
})
// A confirmed tap tries the app first. A hidden page cancels the web fallback.
const profileWeb='https://v.douyin.com/KsvYnQeJV14/'
const profileMessage=$('profileText').textContent
const profileShade=$('profileShade'),author=$('author'),launch=$('toDouyin'),cancel=$('stayHere')
let launchTimer,asked=false
function closeProfile(){
 clearTimeout(launchTimer);asked=false
 profileShade.hidden=true
 $('wait').inert=false
 author.focus({preventScroll:true})
}
author.addEventListener('click',e=>{
 e.stopPropagation()
 $('profileText').textContent=profileMessage
 profileShade.hidden=false
 $('wait').inert=true
 cancel.focus({preventScroll:true})
})
cancel.onclick=closeProfile
profileShade.onclick=e=>{if(e.target===profileShade)closeProfile()}
launch.onclick=e=>{
 if(profileShade.hidden||asked){e.preventDefault();return}
 asked=true
 $('profileText').textContent='正在打开抖音…若未打开，将自动转到网页版。'
 launchTimer=setTimeout(()=>{
  if(!asked||profileShade.hidden)return
  const visible=!document.hidden
  closeProfile()
  // Keep the navigation in this tab so it is not blocked as a timed popup.
  if(visible)window.location.assign(profileWeb)
 },2500)
}
document.addEventListener('visibilitychange',()=>{if(document.hidden&&asked)closeProfile()})
window.addEventListener('pagehide',()=>{if(asked)closeProfile()})
window.onkeydown=e=>{
 if(!profileShade.hidden){
  if(e.code==='Escape'){e.preventDefault();closeProfile()}
  if(e.code==='Tab'){e.preventDefault();(document.activeElement===cancel?launch:cancel).focus()}
  return
 }
 if(!$('wait').hidden){
  if(e.target===author&&e.code!=='Tab')return
  if(e.code==='Tab'){e.preventDefault();(e.target===author?$('wait'):author).focus();return}
  if(!e.repeat&&(e.code==='Enter'||e.code==='Space'))$('wait').click()
  e.preventDefault();return
 }
 let c=e.code;if(e.altKey||e.ctrlKey||e.metaKey)return;
 if(!$('atlas').hidden){
  if(c==='Escape'||c==='KeyM'&&e.target!==$('find'))atlas.toggle(false)
  if(c==='Enter'&&e.target===$('find'))$('points').querySelector('button')?.click()
  return
 }
 if(c==='Tab'){e.preventDefault();if(!e.repeat)togglePanel();return}
 if(c==='KeyM'){if(!e.repeat)atlas?.toggle();return}
 if(c==='Escape'&&!$('panel').hidden){togglePanel();return}
 if(!$('panel').hidden&&['KeyA','KeyD','KeyW','KeyS','KeyF','KeyV','Space'].includes(c))return
 if(c==='Space'||c.startsWith('Arrow'))e.preventDefault()
 if(e.repeat)return
 keys[c]=1
 if(/^Digit[4-9]$/.test(c))photo(Number(c[5])-4);if(c==="Digit0")photo(6);if(c==='KeyC')$('run').click();if(c==='KeyL')eastAerial('dorm');if(c==='KeyJ')eastAerial();if(c==='KeyK')eastAerial(true);if(c==='KeyH')gardenAerial();if(c==='KeyG')frontAerial();if(c==='KeyV'){if(air)fly();toggleView()};if(c==='KeyF')fly();if(c==='Space')jump();
 if(['KeyT','KeyB','KeyP'].includes(c))photo(7+'TBP'.indexOf(c[3]))
 if(c==='KeyU')sounds()
 if(c==='KeyN')toggleNight()
 if(c==='Escape'){releaseView();$('panel').hidden=true}
 if(c==='KeyR')returnToGate()
 if(['Digit1','Digit2','Digit3'].includes(c))setWx(+c[5]-1)
}
window.addEventListener('keyup',e=>{delete keys[e.code]},true)
let drag=-1,ox,oy,lookX=0,lookY=0,js=$('stick');
// Prefer relative pointer motion. A restricted browser may deny pointer
// lock, so keep an edge velocity independent of incoming mousemove events.
let softLook=false,edgeX=0,edgeY=0,looking=false,lockSerial=0;
function inputView(){
 const active=document.pointerLockElement===canvas||softLook
 $('scope').hidden=!active
 document.body.classList.toggle('playing',active)
}
function releaseView(){
 lookX=lookY=0;looking=false;lockSerial++;softLook=false;edgeX=edgeY=0
 if(document.pointerLockElement===canvas)document.exitPointerLock()
 inputView()
}
function edgeMode(){
 if(!looking||document.pointerLockElement===canvas||softLook)return
 softLook=true;inputView();say('贴近窗口边缘持续转向 · Esc 退出')
}
async function captureView(){
 if(document.pointerLockElement===canvas)return
 looking=true;const token=++lockSerial
 edgeX=edgeY=0
 if(!canvas.requestPointerLock)return edgeMode()
 try{
  try{await canvas.requestPointerLock({unadjustedMovement:true})}
  catch(e){if(e.name==='NotSupportedError')await canvas.requestPointerLock();else throw e}
  // Older engines return void before the change event.
  setTimeout(()=>{if(token===lockSerial)edgeMode()},550)
 }catch{if(token===lockSerial)edgeMode()}
}
canvas.onpointerdown=e=>{
 canvas.focus({preventScroll:true});$('panel').hidden=true;
 if(e.pointerType==='mouse'){if(e.button===0)captureView();return}
 if(drag!==-1)return;ox=e.clientX;oy=e.clientY;drag=e.pointerId;canvas.setPointerCapture(drag)
}
document.onpointerlockchange=()=>{
 if(document.pointerLockElement===canvas&&!looking){releaseView();return}
 if(!document.pointerLockElement)stopInputs()
 looking=document.pointerLockElement===canvas;softLook=false;edgeX=edgeY=0;inputView()
}
document.onpointerlockerror=edgeMode
function addLook(dx,dy,s){
 if(!Number.isFinite(dx+dy))return
 lookX+=clamp(dx*s,-.69,.69);lookY+=clamp(dy*s,-.62,.62)
}
function turnView(dx,dy,s){
 yaw+=dx*s;pitch=clamp(pitch-dy*s,-1.53,1.33)
}
function edgeSpeed(p,size){
 const pad=min(48,size*.085)
 return Math.sign(p-size/2)*clamp(1-min(p,size-p)/pad,0,1)**2
}
document.addEventListener('mousemove',e=>{
 if(document.pointerLockElement===canvas)addLook(e.movementX,e.movementY,.00205)
 if(softLook){
  if(e.target!==canvas){edgeX=edgeY=0;return}
  // Reset the edge velocity immediately. Recentring at the end of an
  // edge turn should not undo the turn or leave a queued rotation.
  const vx=edgeSpeed(e.clientX,innerWidth),vy=edgeSpeed(e.clientY,innerHeight)
  turnView(edgeX&&e.movementX*edgeX<0?0:clamp(e.movementX,-100,100),edgeY&&e.movementY*edgeY<0?0:clamp(e.movementY,-100,100),.00195)
  edgeX=vx;edgeY=vy
 }
})
document.addEventListener('visibilitychange',()=>{if(document.hidden)deactivate()})
document.onpointermove=e=>{
 if(e.pointerType==='mouse'||drag!==e.pointerId)return
 const dx=e.clientX-ox,dy=e.clientY-oy
 addLook(rotated?dy:dx,rotated?-dx:dy,2.51/min(viewW,viewH));ox=e.clientX;oy=e.clientY
}

function moveVertical(amount){
 const dz=clamp(flyH+amount,localFlight?floorAt(x,y)+.96:1.24,430)-flyH
 flyH+=dz*flightStep(0,0,dz)
}
canvas.onwheel=e=>{if(air)moveVertical(e.deltaY*.079)}
let stickId=-1
js.onpointerdown=e=>{
 if(stickId!==-1)return
 e.preventDefault();stickId=e.pointerId;js.setPointerCapture(stickId);joy(e)
}
function joy(e){
 const b=js.getBoundingClientRect(),dx=e.clientX-b.x-b.width/2,dy=e.clientY-b.y-b.height/2
 const r=b.width*.32,len=hypot(dx,dy),rate=clamp((len/r-.105)/.895,0,1)/max(.001,len)
 jx=(rotated?dy:dx)*rate;jy=(rotated?dx:-dy)*rate
 js.querySelector('i').style.transform='translate('+r*jx+'px,'+r*(-jy)+'px)'
}
js.onpointermove=e=>{if(stickId===e.pointerId)joy(e)}
function clearStick(){
 stickId=-1;jx=jy=0;js.querySelector('i').style.transform=''
}
function endInput(e){
 const id=e.pointerId
 if(id===stickId)clearStick()
 if(id===drag)drag=-1
 if(id===ascendId){ascendId=-1;up=0}
 if(id===descendId){descendId=-1;dn=0}
}
for(const name of ['pointerup','pointercancel','lostpointercapture'])window.addEventListener(name,endInput,true)
function stopInputs(){
 keys={};up=dn=0;drag=ascendId=descendId=-1;clearStick()
}
function deactivate(){stopInputs();releaseView()}
window.addEventListener('blur',deactivate)
window.addEventListener('pagehide',deactivate)
window.addEventListener('orientationchange',()=>{stopInputs();requestAnimationFrame(resize)})
window.visualViewport?.addEventListener('resize',resize)
window.addEventListener('touchend',e=>{if(!e.touches.length){clearStick();drag=ascendId=descendId=-1;up=dn=0}},true)
window.addEventListener('touchcancel',e=>{if(!e.touches.length)stopInputs()},true)
document.addEventListener('contextmenu',e=>{if(e.target.closest('header,footer,#screen'))e.preventDefault()})
block=[[-18.7,18.7,65,105.2],[-61.14,-17.05,61.25,64.13],[17.05,61.14,61.25,64.13],[-17.94,-13.2,60.22,66],[13.2,17.94,60.22,66],[-22.24,-11.74,115.73,116.86],[11.74,22.24,115.73,116.86],[94,146.5,68.02,80.4],[81.56,144.5,90.6,102.7],[135,144,79,92],[85.48,96,75.25,91],[86.77,96,74.22,75.26],[85.86,87,27.4,41.26],[86.54,101.5,27.15,41.32],[110.9,149.5,20.81,34.9],[110,115.2,19.96,22.8],[86.92,94.1,25.87,27.8],[91.2,150,65.41,68.65],[21.48,71,197.5,233],[83,151,195.8,233],[-56.25,10.22,200.04,255.78],
 [-62.31,-44.79,191.57,193.22],[-18.84,-16.27,191.65,192.71],
 [-62.36,-61.49,192.9,217.24],[-62.16,-55.93,216.49,217.24],
 [28,66,242,259],[167.48,192.46,122.62,237.38],[192.76,196.77,123.6,142.7],[192.76,196.77,143.4,163.02],[192.76,196.77,196.98,216.6],[192.76,196.77,217.3,236.4],[21.5,32.2,196.5,199],[59.7,70.5,196.45,199],[83.45,94,194.96,196.2],[70,71.39,201,211],[82.61,84,201,211],[79.72,84.24,9.32,23.72],[84.09,86.85,9.55,18.49],[197.1,202.24,135.92,138.52],[15.57,22.68,-4.23,.99],[-22.68,-15.57,-4.23,.99],
 [-10.75,10.75,-4.17,-3.28],[-10.48,-7.8,-7.51,-5.44],[-2.70,2.70,8.72,9.61],[-8,8,103,105.4]]
const archPosts=[];
for(let i=0;i<=10;i++){
 const a=-.088+(pi/2+.176)*i/10
 for(const r of [17.68,21.23])archPosts.push([118+cos(a)*r,145.5+sin(a)*r])
}
// Each trunk is assigned to nearby 5 m cells only.
const cell=(a,b)=>Math.floor(a/5)*1024+Math.floor(b/5),treeGrid=new Map()
function indexTrees(){
 treeGrid.clear()
 for(const t of treeLoc){
  const [a,b]=t
  for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++){
   const k=cell(a+i*5,b+j*5)
   if(!treeGrid.has(k))treeGrid.set(k,[])
   treeGrid.get(k).push(t)
  }
 }
}
indexTrees()
function free(a,b){
 if(a>81&&a<151&&b>116&&b<175){
  if((b<117.32&&a>=83.5&&![85.75,144.75].some(v=>abs(a-v)<1.49))||
    (b>173.69&&a>=83.5&&abs(a-118)>1.49))return false
  if(a>90.7&&a<95.35&&b>133.7&&b<146.3)return false
  if([[122,136],[125,137.5],[126.8,140],[127,134.5],[120,138]].some(([i,j])=>hypot(a-i,b-j)<1.23))return false
  if(archPosts.some(([u,v])=>(a-u)**2+(b-v)**2<.29))return false
  const t=(a-118+b-145.5)*Math.SQRT1_2, u=(b-145.5-a+118)*Math.SQRT1_2
  if(abs(t-8.2)<2.48 && [-7.8,-2.6,2.6,7.8].some(i=>abs(u-i)<1.08))return false
  const arc=Math.atan2(b-145.5,a-118),sector=(arc+.088)*10/(pi/2+.176)
  if(sector>0&&sector<10&&![2,7,9].includes(Math.floor(sector))&&abs(hypot(a-118,b-145.5)-21)<.54)return false
 }

 if(a< -68.41||a>347.25||b< -32||b>284.88)return false;
 if(a>=101.5&&a<=110.9&&b>27.15-(a-101.5)*6.4/9.4&&b<41.26-(a-101.5)*6.4/9.4)return false
 let u=abs(a);
 if(abs(a+61.3)<.45&&min(abs(b-48.15),abs(b-116.55))<.45)return false
 if(b>115.4&&b<117.15&&u>11.3&&u<22.75)return false
 if(b>118&&b<175&&[-40,-8,24,56].some(i=>abs(a-i)<.38)&&[119.45,152,174.4].some(j=>abs(b-j)<.38))return false
 if(hypot(a,b-45.9)<2.13)return false
 if(b>59&&b<66){
  if([4.58,7.31].some(v=>hypot(u-v,b-62.94)<.59)||u>7.58&&u<14&&b>65.92-.027*u*u)return false
  if(u<7.58&&b>65.29)return false
 }
 if(b>105&&b<108&&[4.85,7].some(v=>hypot(u-v,b-106.91)<.58))return false
 if(a>=-19.96&&a<=-8.91&&abs(b-rampEdge(a))<.15)return false
 if(abs(b-16.16)<.61&&abs(u-20.55)<8.46)return false
 if(b>10.32&&b<13.39&&abs(u-6.32)<.21)return false
 if(b<0){
  if(abs(b+3.7)<.56&&u>=14.4)return false
  if(abs(b+3.64)<.94&&min(abs(u-10.96),abs(u-15.05))<.86)return false
  if(abs(b+2.89)<.38&&u>5.26&&u<10.2)return false
  if(abs(b+14.78)<.46&&[3.04,7.45,11.86].some(k=>abs(u-k)<2.11))return false
  if(u<15.3&&hypot(u-1.2-2.28*clamp(Math.round((u-1.2)/2.28),0,6),b+17.52)<.435)return false
  if(a< -15.73&&a> -16.32&&b> -10.9&&b< -4.62)return false
 }
 if(abs(b-65.51)<.23&&u>16.8&&u<61.21)return false
 if(abs(b-8.61)<.52&&abs(u-7.53)<.52)return false
 if(u>=18.7&&u<62&&b>65&&b<105.45){
  if(u>56.38&&(b<77.62||b>93.33))return false
  if(min(abs(u-60.74),abs(u-55.86))<.57&&min(abs(b-83.02),abs(b-87.9))<.57)return false
  if(min(abs(b-76.22),abs(b-94.68))<.51)
   for(let i=0;i<7;i++)if(abs(u-20.12-i*4.68)<.48)return false
  if(min(abs(b-66.36),abs(b-104.59))<.55)
   for(let i=0;i<10;i++)if(abs(a-Math.sign(a)*39+21.56-i*4.79)<.53)return false
 }
 if(a>168.64&&a<169.36&&b>8.7&&b<123&&(b<107.39||b>116.55))return false
 if(a>168.66&&a<194.29&&b>75.68&&b<81.95)return false
 if(abs(a-197.2)<.33&&((b>82.79&&b<107.39)||(b>116.55&&b<124.51)))return false
 if(a>196.1&&a<197.53&&abs(b-124.18)<.33)return false
 if(a>196.87&&a<298&&abs(b-83.12)<.34&&![204,229,254,279,296].some(v=>abs(a-v)<1.8))return false
 // North fence and returns. Keep the path beyond the green apron open.
 if(b>270.26&&b<270.94&&a>196.92&&a<304.14)return false
 if(b<270.94&&((b>236.62&&abs(a-197.26)<.34)||(b>244.72&&abs(a-303.8)<.34)))return false
 if(a>303.46&&a<308.9&&b>100.66&&b<245.34)return false
 if(a>294&&a<304&&b>84&&b<95){
  const u=(a-299.1+b-89.8)*Math.SQRT1_2,v=(b-89.8-a+299.1)*Math.SQRT1_2
  if(abs(v)<.39&&min(abs(u),abs(abs(u)-2.42))<.41)return false
 }
 if(a>320&&min(abs(a-321.45),abs(a-334.55))<.41&&[16,38,60,82,108,130,152,174,196,218,250,268].some(y=>abs(y-b)<.43))return false
 if(a>343.9&&a<345.22&&min(abs(b-96)-2.5,abs(b-240)-3.5)>0)return false
 if(a>338.55&&a<345.22&&abs(abs(b-96)-2.42)<.24)return false
 if(a>119&&a<153&&b>9.5&&b<21.3){
  if(b<10.92||b>18.82&&a<149)return false
  for(const [i,j,d] of [[131.6,17.14,1],[144.1,13.45,-1]]){
   if(hypot(a-i,b-j)<.84||hypot(a-i,b-j-d*1.28)<.48||hypot(abs(a-i)-1.28,b-j)<.48)return false
  }
 }
 if(a>168.7&&a<302.35&&b>8.7&&b<76.3){
  if(b<9.4||a>301.6||a<169.4)return false
  if(a>179.28&&a<188.72&&b>70.91&&b<75.39)return false
  if(min(abs(b-26.5),abs(b-58.5))<.41&&[184,196,208].some(u=>abs(a-u)<5.17))return false
  if([11.68,41.32,43.68,73.32].some(v=>abs(b-v)<.83))
   for(let i=0;i<5;i++)if(abs(a-224.2-17.18*i)<.89)return false
  if(min(abs(b-10.1),abs(b-74.86))<.38&&[175,207,242,274,299].some(v=>abs(a-v)<.38))return false
 }
 if(block.some(([l,r,m,n])=>a>l&&a<r&&b>m&&b<n))return false;
 for(const [i,j] of treeGrid.get(cell(a,b))||[])if((i-a)**2+(j-b)**2<.145)return false
 return true
}
function gardenFloor(x,y){
 const d=y>145.5?174-y:y-117
 if(d<2.4&&(y>145.5?abs(x-118)<1.8:min(abs(x-85.75),abs(x-144.75))<1.8)){
  return .09+.159*(1+Math.floor(d/.4))
 }
 const r=hypot(x-118,y-145.5),u=x-118+y-145.5
 const crown=.58*max(0,1-(r/18.6)**2)**2*clamp((14.6-u)/5,0,1)
 return .83+(r<19.4&&u>15?.241:r>18.7?.217:.166+crown)
}
function rampEdge(x){return 58.66+3.49*clamp((x+13.43)/4.43,0,1)}
function onRamp(x,y){
 return x>=-21.28&&x< -9&&y>=rampEdge(x)&&y<=(x< -13.43?60.49:66.14-.027*x*x)
}
function entranceFloor(x,y){
 if(onRamp(x,y))return .098+1.472*max(0,(x+19.9)/10.9)
 if(y>=62.145&&x>=-9&&x<=11.64)return 1.57
 if(x> -9&&x<10.64&&y<62.15){
  const depth=(62.15-y)/(.398*Math.sqrt(1-(x/(x<0?9:10.64))**2))
  return .07+.15*clamp(10-Math.floor(depth),0,10)
 }
 return .077
}
function underWing(x,y){
 const u=abs(x)
 return u>18.5&&u<61.5&&y>65.7&&y<105.3&&(y<76.5||y>94.4||u>55.45)
}
// Invert the two diagonal stair axes in approach.py, mirrored at x=0.
function sideFlight(u,y){
 const t=(y-7.42-1.24*(u-43.1))/(1+1.24**2),v=u-43.1+1.24*t
 const high=1.104-1.026*8.6/26
 if(t>=0&&t<=18.45&&v>=-1e-7&&v<=7.45-.12*t+1e-7){
  const i=t<3.6?0:t<6.94?1:t<10?2:t<12.78?3:t<15.28?4:5
  return high-(high-.093)*i/5
 }
 if(t<0&&y<=16.658&&u<=60.5){
  const a=(u-43.1-(y-7.42)/1.24)/17.4
  return high-(high-.078)*max(a,(u-50.55)/9.95)
 }
}
function stairGarden(u,y){
 const rim=t=>.302+(.764630769-.093)*max(0,1-t/15.28)
 const t=y-7.42,inside=43.1-1.24*t-u
 if(t>=0&&t<=18&&inside>=0&&inside<=1.83){
  const base=.265+.91*clamp((14-y)/6.58,0,1)
  return base+max(rim(t)-base,.04)*(1-inside/1.83)
 }
 const a=(50.55-u)/1.36,near=16.658+.8512*max(0,a)
 if(a>16.71||u>60.32||y<near)return
 const far=u<31.9?49.5-29.5*Math.sqrt(1-(u/35.8)**2):max(16.74,60.92-.77*u)
 if(y>far)return
 const top=a>=0?rim(a):rim(0)-(.764630769-.078)*(u-50.55)/9.95
 const end=u>=31.9?.185:.238
 return top+(end-top)*(y-near)/max(.06,far-near)
}
function officePathY(t){
 const k=clamp((t-.82)/.18,0,1),blend=k*k*(3-2*k)
 return (14.89+1.46*sin(3*pi*t)*sin(pi*t))*(1-blend)+15.3*blend
}
function floorAt(x,y){
 if(x>16&&x<19&&y>=-14&&y< -3.7)return .075+(.003+1.026*min(1,(y+14)/9))*(19-x)/3
 if(y<=-18)return .075
 if(y< -14)return .062
 if(y< -3.7&&abs(x)>16)return abs(x)>=19&&abs(x)<66&&y>=-14.99&&y<=-4.71?.075:.062
 if(x>=322){
  if(x<=334&&y>=-2.15&&y<=281.5)return .084
  if(x>334&&y>=0){
   if(x>=344.99)return 1.95
   if(abs(y-240)<=3.5)return .084+max(0,x-338.65)*1.85/6.34
   if(x<336.65)return abs(y-96)<=2.5?.133:.154
   if(x<=338.65)return .163
   if(abs(y-96)<=2.5)return .163+.148*Math.ceil((x-338.65)*12/6.34)
   return .17+.28*(x-338.65)
  }
 }
 if(x>302&&x<322&&y>=7.25&&y<274.5&&(x>303.86||y<81.52||y>=270.66))return .154
 if(x>=197.2&&x<=303.86&&y>=81.52&&y<=270.66){
  if(x>294&&y<96){
   const u=abs(x-299.1+y-89.8)*Math.SQRT1_2,v=abs(y-89.8-x+299.1)*Math.SQRT1_2
   for(let k=2;k>=0;k--)if(u<=4.06-.27*k&&v<=1.62-.27*k)return .18+.138*(k+1)
  }
  if(y<89.04)return .175
  if(x>295.26){
   for(const [cx,lo,hi] of [[297.39,144,215],[301.17,137,222]]){
    if(abs(x-cx)<1.58&&((y<=lo&&y>=lo-7.7)||(y>=hi&&y<=hi+7.7)))return .228
    if(abs(x-cx)<=.66&&y>lo&&y<hi)return .193
   }
   return .18
  }
  if(x<202.7&&y>139&&y<149&&x>197.45&&x<201.83)return .291
  if(abs(x-249)<=34&&abs(y-180)<=52.5)return .245
  const r=hypot(x-249,max(0,abs(y-180)-42.2))
  return r>46.26?.18:r>36.5?.206:.225
 }
 if(x>=119.16&&x<=153.585&&min(hypot(x-131.6,y-17.14),hypot(x-144.1,y-13.45))<2.12)return .187
 if(x>=119.16&&x<=153.585&&y>=9.54&&y<=21.325){
  const t=(x-119.16)/34.425
  return abs(y-officePathY(t))<=.78?.192-.022*max(0,1-t*18,(t-1)*18+1):.163
 }
 if(x>=149&&x<=153.585&&y>=21.325&&y<34.37||x>=147&&x<=153.585&&y>68.5&&y<=72)return .163
 if(x>154.32&&x<156&&y>9.54&&y<11.22&&hypot(x-154.32,y-11.22)>1.68)return .091
 if(x>=153.585&&x<156&&y>=9.54&&y<34.37)return x<=154.685&&min(abs(y-12),abs(y-19))<=.84?.178:.151
 if(x>=-62&&x<=-56&&y>=217&&y<=255.5)return .095
 if(y>185&&y<217&&x<11&&x>=-62){
  const stair=(run,n)=>.16*clamp(Math.ceil(run-1e-6),0,n)
  if(x<=-45&&y>=193&&y<200)return .095+stair((-45-x)/.5,12)
  if(x<=-56&&y>=200)return 2.015+stair((y-200)/.45,10)+stair((y-206.5)/.45,10)
  if(abs(x+28)<=12.5&&y>=190.5)return y<191.06?.215:.335
  if(y>=185.53)return .095
 }
 if(x>=20.1&&x<=22&&abs(y-212.12)<=3.05){
  const levels=min(Math.floor((x-20.1)/.44),Math.floor((3.05-abs(y-212.12))/.095))
  return .18+.12*clamp(levels,0,3)
 }
 const u=abs(x)
 if(x>=156&&x<=164&&y>=-2.15&&y<=281.5)return .127
 if(x>164&&x<169&&y>=107.39&&y<=116.55)return .123
 if(x>=72&&x<156&&y>=-3.32&&y<=9.54)return .084
 if(x>164&&x<322&&y>=-2.15&&y<7.25)return .084
 if(x>=72&&x<80&&y>9.54&&y<106)return abs(y-53)<3.5?.078:.073
 if(x>=60.5&&x<72&&y>=-3.32&&y<=7.42)return .078+.006*(x-60.5)/11.5
 if(x>=-68.24&&x<72&&y>=-14&&y<49.5){
  if(y< -5&&u<=16)return .078+1.026*(y+14)/9
  if(y>=-5&&y<=7.42&&(u<=34.5||y>=-3.32))return 1.104-1.026*clamp((u-34.5)/26,0,1)
  if(y>7.42&&u<62){
   if(u>=18&&y<=37){
    const z=sideFlight(u,y)
    if(z!==undefined)return z
    const lawn=stairGarden(u,y)
    if(lawn!==undefined)return lawn
   }
   if(u<=7.3){
    if(y<10.44)return 1.114
    if(y<13.38)return .962-.146*Math.floor((y-10.44)/.42)
    if(u<2.03&&min(abs(y-15.25),abs(y-18.7))<1.34)return .354
   }else if(y<=14){
    if(u<=43.1-1.24*(y-7.42))return .265+.91*(14-y)/6.58
    return .078
   }else if(y<19.75&&u<43.1-1.24*(y-7.42))return .265
   else if(y>=19.75&&u<27.81&&y<min(25.42,20.23+.384*(u-7.3),7.42+(43.1-u)/1.24))return .265
   else if(u>38.8&&u<60.32&&y<48.45&&y>30.32-.77*(u-38.8))return .238
   else if(u>=32&&u<45&&y>34.7-.74*(u-32)&&y>30.1+2.66*(u-38.1)&&y<48.46)return .242
   return (x/35.8)**2+((y-49.5)/29.5)**2<1?.122:.084
  }
 }
 if(x>=80&&x<84.04&&y>=27.82&&y<=76.15){
   const t=clamp((x-80.16)/3.74,0,1)
   return .228+.797*t+.078*sin(pi*t)
 }
 if(u>=18.5&&u<=61.13&&y>=66&&y<=105)return u>=55.2?.134:.145
 if(u>61.13&&u<=(x>0?72:62.25)&&abs(y-85.46)<8.12)return .074
 if(x>=169&&x<194&&y>=81.52&&y<122.68)return y<=82.69?.207:.16
 if(x>=194&&x<=197.4&&y>=107.39&&y<=116.55)return .167
 if(x>=194&&x<197.2&&y>=81.52&&y<122.67)return .16
 if(x>=169&&x<=302&&y>=9&&y<=90.5){
  if(y<=76){
   if(x>=215.45)return 2.23
   if(x<=178&&y>=9.1&&y<=75.9)return 2.182
   return [184,196,208].some(a=>abs(x-a)<4.575)&&min(abs(y-26.5),abs(y-58.5))<=10.05?2.187:2.156
  }
  if(y>=81.52)return .175
  const rise=x>=194&&x<196.5?.165:.33
  return .175+rise*Math.ceil((81.52-y)*.165/(.46*rise))
 }

 if(y>=54.2&&y<66&&x>=-21.3&&x<=14)return entranceFloor(x,y)
 if(y>=105&&y<108.6&&abs(x)<8.64)return .046+.124*clamp(Math.ceil((108.59-y)/.36),0,3)
 if(x>=83.5&&x<=151&&y>=117&&y<=174)return gardenFloor(x,y)
 if(x>=80&&x<196&&y>=103&&y<126)return .09

 if(x>=192&&x<197&&y>=123&&y<237)return .153
 if(x>80&&x<168&&abs(y-180)<6.05)return .107
 if(x>=151&&x<167&&y>=7.25&&y<281&&!(x<156&&y<76.15))return .142
 if(y<2.5)return .08;
 if(x>=80&&x<91.45&&y>24.01&&y<27.8){
  if(x<84)return .156+.084*Math.floor((x-80)/.5)
  if(x<=87)return .754
  return max(.145,.75-.078*Math.floor((x-87)/.53))
 }
 if(x>=80&&x<=86&&y>76.15&&y<91.18)return clamp(.16+.1*Math.floor((x-80.025)/.51),.16,.86);
 if(x>=84&&x<=156.5&&y>=27.8&&y<=76.15){
  if(x>=153.3&&abs(y-55.055)<=1.765)return .7-.15*min(4,Math.floor((x-153.3)/.64))
  if(x<=86.88||x<=94.55&&y>63.86||abs(y-55.05)<1.64)return .85
  if(y>=35.8&&y<=68.5||x>=100&&x<=156&&y>=34.37&&y<=35.9)return .81
 }
 if(x>80&&x<156.5&&y>=9.5&&y<76.15){
  const length=hypot(9.4,6.4)
  const d=((27.8-y)*9.4-(x-101.5)*6.4)/length,u=((x-101.5)*9.4+(27.8-y)*6.4)/length
  const step=Math.ceil(max((d-3.285)/.7,(abs(u-4.51)-4.38)/.35)-1e-7)
  if(y>=25.885&&y<=27.375&&x>=95.6&&u<=.13)return .135+.655*min(16,1+Math.floor((x-95.6)/.24))/16
  if(d>=-.045&&step<=5)return .79-.117*max(0,step)
  return y>36?.2:.145
 }
 if(y>49.5&&y<56.6)return .078;

 if(abs(x)<62&&y<50&&y>2.5)return .067;
 if(y>115&&y<177&&abs(x)<68)return .103;
 if(abs(x-76)<4||abs(x+65.25)<3||abs(x-15)<3&&y>=180||abs(y-53)<4||abs(y-111)<4||abs(y-180)<4||abs(y-239)<2.3||abs(y-267)<3||abs(y-278)<3.5)return .076
 return .022
}
function canStep(a,b){
 if(!free(a,b))return false
 // The asphalt beside the west rail sits 15 mm below the rubber apron.
 if(a>=194&&a<=197.45&&b>81.24&&b<81.81)return abs(floorAt(a,b)-floorAt(x,y))<.35+h
 if(a>338||(a<22&&b>185)||(abs(a)<62&&b<32)||(a>79&&b<92)||(a>82&&a<152&&b>116&&b<175)||(a> -21&&a<15&&b>54&&b<66))return abs(floorAt(a,b)-floorAt(x,y))<.34+h
 return true
}
const key=c=>keys[c]||0;
let followDistance=0

function tick(dt){
 const smoothing=1-Math.exp(-dt*70)
 turnView(lookX,lookY,smoothing)
 lookX*=1-smoothing;lookY*=1-smoothing
 if(softLook)turnView(edgeX*2.24,edgeY*1.42,dt)
 const fast=running||key('ShiftLeft')||key('ShiftRight'),f=key('KeyW')-key('KeyS')+jy,r=key('KeyD')-key('KeyA')+jx;
 yaw+=(key('ArrowRight')-key('ArrowLeft'))*1.85*dt;pitch=clamp(pitch+(key('ArrowUp')-key('ArrowDown'))*dt*1.4,air?-1.548:third?-.98:-1.36,third&&!air?.54:1.33);
 let speed=air?(fast?105:45):motion.speed(dt,fast),dist=speed*dt/max(1,hypot(f,r)),sx=sin(yaw),sy=cos(yaw),dx=(f*sx+r*sy)*dist,dy=(f*sy-r*sx)*dist,oldX=x,oldY=y;
 if(air){
 const height=flyH-floorAt(x,y)
  const gain=localFlight?clamp(height/26,.17,1):1
  const fx=clamp(x+dx*gain,-198,431),fy=clamp(y+dy*gain,-191,405)
  // Slide along real facades and under galleries without projecting ground masks upwards.
  x+=(fx-x)*flightStep(fx-x,0,0)
  y+=(fy-y)*flightStep(0,fy-y,0)
  const vertical=(max(up,key('Space'),key('KeyE'))-max(dn,key('KeyQ')))*dt*(fast?86:34)
  moveVertical(vertical)
  cam.position.set(x,flyH,-y)
 }else{
 // Keep collision checks close together during fast movement at low frame rates.
 const steps=max(1,Math.ceil(hypot(dx,dy)/.2));
 for(let i=0;i<steps;i++){
  if(canStep(x+dx/steps,y))x+=dx/steps;
  if(canStep(x,y+dy/steps))y+=dy/steps;
 }
 h=max(0,h+vy*dt-5.5*dt*dt);vy=h?vy-11*dt:0
 }
 let travel=hypot(x-oldX,y-oldY),moving=travel>.0001&&!air;
 let ang=Math.atan2(x-oldX,y-oldY);
 if(moving)turn+=Math.atan2(sin(ang-turn),cos(ang-turn))*(1-Math.exp(-dt*16))
 const bob=air?0:motion.advance(dt,travel,h,time.value,third,contact),floor=floorAt(x,y);
 let followPitch=0
 if(air||!third)followDistance=0
 shadow.visible=kid.visible=!air&&third;
 if(!air){
 if(third){
 kid.position.set(x,floor+h,-y);kid.rotation.y=-turn;
 shadow.position.set(x,floor+.026,-y);shadow.material.opacity=.72/(1+2*h)
 let zoom=5.72;
 for(let j=.3;j<zoom;j+=.22)if(!free(x-sx*j,y-sy*j)){zoom=j;break}
 
 // Ease out after clearing a wall. Keep the feet above the controls at the gate.
 followDistance=!followDistance||zoom<followDistance?zoom:zoom+(followDistance-zoom)*Math.exp(-dt*8)
 zoom=followDistance
 followPitch=clamp(Math.atan2(1.67+.169*zoom,zoom)-.396,.082,.48)
 shadow.visible=kid.visible=zoom>1.16;
 cam.position.set(x-sx*zoom*cos(pitch),max(floor+.55,floor+1.67+h+zoom*(.169-sin(pitch))),-y+sy*zoom*cos(pitch))
 }else cam.position.set(x,1.65+h+floor+bob,-y)
 }
 if(!air&&underWing(cam.position.x,-cam.position.z))cam.position.y=min(2.65,cam.position.y)
 let near=air?clamp(flyH*.025,.13,8):.13;
 if(!air&&abs(hypot(cam.position.x-118,-cam.position.z-145.5)-19.45)<2.6&&cam.position.x>115&&cam.position.z< -142)cam.position.y=min(4.33,cam.position.y)
 if(!air&&cam.position.x>70&&cam.position.x<84&&cam.position.z< -201.6&&cam.position.z> -210.6)cam.position.y=min(4.92,cam.position.y)
 
 if(near!==cam.near){cam.near=near;cam.updateProjectionMatrix()}
 cam.rotation.set(pitch-followPitch,-yaw,0,'YXZ');sky.position.copy(cam.position);
 const arcAngle=Math.atan2(y-145.5,x-118)
 const eastName=x>=336.65?'东路花坡':x>308.6?'操场东路':
  x>294&&x<304&&y>84&&y<96?'东南升旗台':
  x>295.26&&x<303.8&&y>126&&y<232?'跳远区':
  x>220&&x<278&&y>107&&y<125?'铅球区':
  x>=156&&x<=164&&y>7.25&&y<278&&abs(y-180)>6?'体育中心南北路':
  x>168&&x<=322&&y>=-2.15&&y<7.25?'球场南路':
  x>=-67.8&&x<72&&y>1.2&&y<7.42&&abs(x)>6?'门卫北路':
  y>=20&&y<31.5&&(x/35.8)**2+((y-49.5)/29.5)**2<1?'红旗广场':
  x>232&&x<267&&y>91&&y<102&&cos(yaw)<-.7?'南侧看台':
  x> -10&&x<0&&y>143&&y<149?'北广场灯下':
  abs(x)>18.7&&abs(x)<55.3&&abs(y-85.46)<8.8?(x>0?'东院':'西院'):
  x>84.32&&x<85.5&&y>=76.15&&y<90.4?'科研楼平台':
  x>=84.32&&x<86.88&&y>36.26&&y<76.15?'楼间小花园':
  abs(x)<2.70&&y>13.4&&y<15.93?'显示屏背面':
  x>169&&x<194&&y>=81.52&&y<104?'操场卫生间':
  abs(x-169)<5&&y>=107.39&&y<=116.55?'球场西门':
  abs(x)<6&&y>=-2.4&&y<10.44?'校门内路':
  y>7.42&&y<31&&sideFlight(abs(x),y)!==undefined?(x>0?'广场东阶':'广场西阶'):
  abs(x)<6&&y>=10.44&&y<13.38?'广场台阶':
  x>80&&x<84&&abs(y-77.22)<.81?'科研楼铭文':
  abs(x)>18.5&&abs(x)<69&&y>65.8&&y<105.2?(y<76.65?'南翼架空层':y>94.32?'北翼架空层':x>0?'东侧连廊':'西侧连廊'):
  x>169&&x<302&&y>=9&&y<89?(y>76?'球场台阶':x<215?'羽毛球场':'篮球场'):
  abs(x)<12&&y>105.25&&y<138?'教学楼北门':
  onRamp(x,y)?'无障碍坡道':
  abs(x-118)<2.1&&y>170.8&&y<179.85?'环园北阶':
  (abs(x-144.75)<2.1||abs(x-85.75)<2.1)&&y>112.55&&y<120?'环园南阶':
  x>=158&&x<167.48&&abs(y-180)<3?'体育中心西门':
  x>192.46&&x<206&&abs(y-180)<5.1?'看台入口':
  x>145&&x<167.48&&abs(y-180)<6?'体育中心':
  x>90&&x<=145&&abs(y-180)<6?'公寓大道':
  x>=80&&x<=166&&y>=106&&y<117?'环园南路':
  x>10&&x<77&&y>=179.75&&y<197.5?'学生公寓①':
  x>=77&&x<90&&y>=179.75&&y<196.5||x>=90&&x<151&&y>=186&&y<196.5?'学生公寓②':
  abs(hypot(x-118,y-145.5)-19.45)<2.09&&arcAngle>-.135&&arcAngle<1.71?'石廊花架':null
 let place=air?'航拍 · '+Math.round(flyH)+' m':eastName??(y< -2.4?'南门外':x>194&&x<225&&y>112&&y<218?'体育看台':x>168?(y<68?'篮球场':'大操场'):y>150&&x<12?'学生餐厅':y>153&&x>=12&&(x<83||y>175)?'宿舍区':y>114?(x>80?'环形花园':'林荫广场'):x>70?(x>=84&&x<157&&y>36.26&&y<65.6?'楼间小花园':x>91&&x<119&&y<24?'办公楼门厅':y>49?'科研楼':'办公楼'):y>32?'主教学楼':'南门广场');
 atlas?.update(x,y,yaw)
 if($('location').textContent!==place)$('location').textContent=place
 const angle=(Math.round(yaw*180/pi)%360+360)%360
 const label=['北','东北','东','东南','南','西南','西','西北'][Math.round(angle/45)%8]+'  '+String(angle).padStart(3,'0')+'°'
 if($('bearing').textContent!==label){
  $('bearing').textContent=label
  $('needle').style.transform='rotate('+(-angle)+'deg)'
 }
 const pace=air?'航拍':fast?'快跑':third?'跟随':'步行'
 if($('pace').textContent!==pace)$('pace').textContent=pace

}
let updateMeadow
let last=0,lastReflection=-1e5,reflectionFrames=0;
function loop(t){
 adapt(t,t-last);let dt=clamp((t-last)*.001,0,.1);last=t;time.value+=min(dt,.08);
 tick(dt);climate(dt);updateMeadow(cam)
 for(const panel of interiorSigns){
  if(!panel.geometry.boundingSphere)panel.geometry.computeBoundingSphere()
  panel.visible=cam.position.distanceToSquared(panel.geometry.boundingSphere.center)<65**2
 }
 // Limit secondary passes by both render time and displayed frame count.
 const refresh=max(compact?96:50,frameTime*(compact?4:2.6))
 const movingMirror=abs(cam.position.x-mirror.position.x)+abs(cam.position.z-mirror.position.z)>.045||
  abs(cam.rotation.y-mirror.rotation.y)>.003||abs(cam.rotation.x+mirror.rotation.x)>.003||
  abs(cam.position.y+mirror.position.y-.2)>.05||cam.fov!==mirror.fov||cam.aspect!==mirror.aspect
 const delay=movingMirror||dayProgress<1||wxProgress<1?refresh:max(390,refresh)
 if(wet.value>.001&&cam.position.y<39&&t-lastReflection>=delay&&++reflectionFrames>=(frameTime>32?4:2)){
  lastReflection=t;reflectionFrames=0
  const a=flake.visible,b=drop.visible;flake.visible=drop.visible=false;reflect();drop.visible=b;flake.visible=a
 }
 R.render(scene,cam);requestAnimationFrame(loop)
}
async function start(){
 $('info').textContent='正在载入校园材质…'
 await loadSurfaces(compact||R.capabilities.maxTextureSize<4096)
 const raw=atob("MODEL_GZIP"),buf=new Uint8Array(raw.length)
 for(let i=0;i<raw.length;i++)buf[i]=raw.charCodeAt(i)
 let bytes=await new Response(new Blob([buf]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
 let gltf=await new GLTFLoader().parseAsync(bytes,'');obtain(gltf.scene);terrain()
 updateMeadow=meadow(scene,compact,time,packSnow,night,wet)
 updateMeadow(cam)
 atlas=setupMap({spots,trees:treeLoc,free,release(){
  releaseView();stopInputs()
 },move(dest){
  if(dest.index!=null)visit(dest.index)
  else {
   x=dest.x;y=dest.y;turn=yaw;pitch=.08;h=vy=0;air=localFlight=false
   setView();steps.clear()
  }
  say('已抵达 · '+dest.name)
 }})
 returnToGate();tick(0);climate(0)
 // Prepare the mirror target, particles, bare twigs and footprint shader
 // behind the loading cover rather than on the first rain or snow frame.
 $('info').textContent='正在准备光照与天气…'
 const sample=new T.Mesh(footprint,sole)
 sample.frustumCulled=false;steps.add(sample)
 for(const update of seasons)update(.0001)
 flake.visible=drop.visible=true
 await R.compileAsync(scene,cam)
 R.render(scene,cam)
 flake.visible=drop.visible=false
 captureCampus(R,scene,sky,compact)
 reflect()
 for(const update of seasons)update(0)
 steps.remove(sample)
 const splash=$('wait')
 $('info').textContent='点击任意处进入'
 splash.classList.add('ready')
 const refreshIntro=()=>{resize();R.render(scene,cam)}
 refreshIntro()
 window.addEventListener('resize',refreshIntro)
 splash.addEventListener('click',()=>{
  window.removeEventListener('resize',refreshIntro)
  stopInputs();splash.hidden=true;document.body.classList.remove('starting')
  last=performance.now();qualityStamp=last+800
  requestAnimationFrame(loop)
 },{once:true})
}start().catch(e=>{console.error(e);$('info').textContent=e.message})
