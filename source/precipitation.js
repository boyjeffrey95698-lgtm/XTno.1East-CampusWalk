// GPU-local weather. Seeds never change, so a moving camera crosses a
// stable volume of drops rather than dragging a sheet of rain along.
export function precipitation(T,snow,compact,rand,clock,night){
 const n=snow?(compact?2300:4400):(compact?3100:6000)
 const g=new T.InstancedBufferGeometry()
 g.setIndex([0,1,2,2,3,0])
 g.setAttribute('position',new T.Float32BufferAttribute([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3))
 const seeds=new Float32Array(n*4)
 for(let i=0;i<seeds.length;i++)seeds[i]=rand()
 g.setAttribute('seed',new T.InstancedBufferAttribute(seeds,4));g.instanceCount=n
 const mat=new T.ShaderMaterial({
  transparent:true,depthWrite:false,
  uniforms:{clock,night,strength:{value:0}},
  defines:snow?{FLAKES:1}:{},
  vertexShader:`
   uniform float clock,strength;
   attribute vec4 seed;
   varying float fade;
   varying vec2 uvDrop;
   void main(){
    float phase=seed.w*6.2831853;
    float weight=fract(seed.z*73.58);
    vec3 size=vec3(39.,25.,39.);
    vec3 p=seed.xyz*size;
    float gust=.72*sin(clock*.83+seed.x*2.1)+.28*sin(clock*1.96+seed.z*3.14);
    float gustRate=.5976*cos(clock*.83+seed.x*2.1)+.5488*cos(clock*1.96+seed.z*3.14);
    #ifdef FLAKES
     float drift=clock*(.37+.62*weight)+1.23*gust;
     float eddy=sin(clock*.56+phase+seed.y*5.);
     drift+=eddy*.51;
     p+=vec3(drift+.63*sin(phase+clock*1.37)+.32*gust,
             -clock*(.59+1.21*weight)+.17*sin(phase+clock*2.1)+.28*eddy,
             .33*drift+.58*cos(phase+clock*.92)+.31*gustRate);
    #else
     float speed=11.8+6.*weight;
     p+=vec3(.108*speed*clock+1.12*gust,-speed*clock,.035*speed*clock+.26*gust);
    #endif
    vec3 off=mod(p-cameraPosition+.5*size,size)-.5*size;
    vec3 world=cameraPosition+off;
    vec3 view=(viewMatrix*vec4(world,1.)).xyz;
    float depth=-view.z;
    fade=smoothstep(.42,1.9,depth)*(1.-smoothstep(13.,19.45,length(off.xz)))*(1.-smoothstep(9.,12.49,abs(off.y)));
    fade*=strength*smoothstep(0.,.32,strength*1.32-fract(seed.y*130.17));
    float x=abs(world.x),y=-world.z;
    bool wing=x>18.5&&x<61.5&&y>65.6&&y<105.4&&(y<76.5||y>94.4||x>55.45);
    bool entry=(x<10.75&&abs(y-62.6)<3.44-.029*x*x)||(x<8.3&&y>103.&&y<108.);
    bool stand=world.x>167.&&world.x<187.&&abs(y-180.)<28.;
    if((wing&&world.y<3.44)||(entry&&world.y<5.2)||(stand&&world.y<15.))fade=0.;
    uvDrop=position.xy;
    #ifdef FLAKES
     // Small bright crystals at distance, softer, tumbling clusters nearby.
     float spin=phase+clock*(.91+weight*.88);
     float blur=1.-smoothstep(.56,3.,depth);
     float radius=.009+.027*weight*weight+.019*blur;
     float swarm=.76+.24*sin(clock*.73+seed.x*5.4+seed.z*4.1);
     vec2 axis=vec2(cos(spin),sin(spin));
     vec2 shape=position.xy*vec2(.73+.27*abs(sin(spin*1.72)),1.);
     view.xy+=mat2(axis,vec2(-axis.y,axis.x))*shape*max(depth*.0018,radius);
     fade*=(.78+.21*weight)*(.9+.1*sin(phase+clock*3.1))*(1.-.64*blur)*(.53+.55*swarm);
    #else
     vec3 velocity=mat3(viewMatrix)*vec3(.108+1.12*gustRate/speed,-1.,.035+.26*gustRate/speed);
     vec2 dir=velocity.xy+view.xy*velocity.z/max(depth,.45);
     // Keep the projected strip front-facing even as the view rotates.
     vec2 across=vec2(dir.y,-dir.x)/max(length(dir),.001);
     view.xy+=position.y*dir*(.069+.128*weight)+across*position.x*max(.0048,depth*.00153);
     fade*=(.36+.34*weight)*(1.-.35*smoothstep(4.,16.,depth));
    #endif
    gl_Position=projectionMatrix*vec4(view,1.);
   }`,
  fragmentShader:`
   varying float fade;
   varying vec2 uvDrop;
   uniform float night;
   void main(){
    #ifdef FLAKES
     float d=length(uvDrop)*(1.+.107*sin(uvDrop.x*7.)*cos(uvDrop.y*8.));
     float a=1.-smoothstep(.23,1.,d);
     a*=.85+.15*(1.-smoothstep(.12,.38,min(abs(uvDrop.x),abs(uvDrop.y))));
     vec3 c=mix(vec3(.98,.995,1.),vec3(.51,.65,.86),night);
    #else
     float a=(1.-smoothstep(.0,1.,abs(uvDrop.x)))*smoothstep(-1.,-.68,uvDrop.y)*(1.-smoothstep(-.76,1.,uvDrop.y));
     a*=.67+.33*smoothstep(.12,.87,-uvDrop.y);
     vec3 c=mix(vec3(.78,.882,.99),vec3(.38,.48,.68),night);
    #endif
    gl_FragColor=vec4(c,a*fade);
    #include <colorspace_fragment>
   }`
 })
 const obj=new T.Mesh(g,mat)
 obj.frustumCulled=false;obj.renderOrder=4
 return obj
}
