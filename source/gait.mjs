// Phase zero is right heel contact. Forward is -Z in the character's frame.
const {sin,cos,PI,atan2,acos,hypot,min,max,exp,floor}=Math, tau=2*PI
const mix=(a,b,k)=>a+(b-a)*k
export const legLength=.412,ankleHeight=.09
export const stride=[1.34,2.32],cycle=[.88,.605]
export const pace=r=>mix(stride[0],stride[1],r)/mix(cycle[0],cycle[1],r)

// Cyclic cubic curves, each key stores phase, value and tangent per cycle.
function curve(t,keys){
 let i=1
 while(t>keys[i][0])i++
 const [a,p,v]=keys[i-1],[b,q,w]=keys[i],u=(t-a)/(b-a)
 return mix(p,q,u*u*(3-2*u))+(b-a)*u*(1-u)*((1-u)*v-u*w)
}
const walkRoll=[[0,.23,-1.45],[.085,0,0],[.39,0,0],[.59,-.64,-3.2],[.642,-.75,0],[.79,-.1,3],[.94,.27,0],[1,.23,-1.45]]
const runRoll=[[0,.065,-1.25],[.067,0,0],[.155,0,0],[.34,-.75,-4],[.46,-1,0],[.77,-.12,2.1],[.93,.122,0],[1,.065,-1.25]]
const walkLift=[[.59,0,0],[.684,.073,.2],[.816,.04,-.12],[.94,.017,-.22],[1,0,0]]
const runLift=[[.34,0,0],[.516,.216,.15],[.686,.142,-.73],[.85,.062,-.33],[1,0,0]]
const walkSwing=[[.59,0,-1.34],[.644,-.517,0],[.81,-.052,3.83],[.957,.344,0],[1,.327,-1.34]]
const runSwing=[[.34,0,-2.32],[.429,-.638,0],[.63,-.242,3.67],[.83,.283,1.19],[.934,.356,0],[1,.29,-2.32]]
function travel(t,run){
 const swing=run?runSwing:walkSwing
 // Stance moves backwards at ground speed. Roll the shoe about heel, then toe.
 const path=t<=swing[0][0]?swing.at(-1)[1]-stride[run]*t:curve(t,swing)
 const roll=curve(t,run?runRoll:walkRoll)
 const pivot=roll>0?.077:-.19
 const clearance=t<=swing[0][0]?0:curve(t,run?runLift:walkLift)
 return [path+pivot*(cos(roll)-1)-ankleHeight*sin(roll),roll,clearance]
}
for(const [i,k] of [walkSwing,runSwing].entries())k[0][1]=k.at(-1)[1]-stride[i]*k[0][0]
const walkHip=[[0,.873,-.35],[.066,.861,0],[.292,.902,0],[.5,.873,-.35]]
const runHip=[[0,.85,-.85],[.142,.808,0],[.395,.869,0],[.5,.85,-.85]]
export function pose(rig,phase,amount,run,jump,time){
 const {hips,chest,head,limbs}=rig
 const t=(phase/tau)%1,weight=amount*(1-jump),roll=sin(phase-.21)
 const pelvis=cos(phase-.095)*(.079+.033*run)*weight
 hips.rotation.y=pelvis
 hips.position.x=(.025-.012*run)*roll*weight
 let height=mix(.91,mix(curve(t%.5,walkHip),curve(t%.5,runHip),run),weight)
 // Keep some bend in the supporting knee. Resolve both ankles before setting the pelvis.
 for(const l of limbs){
  const u=(t+(l.d<0?.5:0))%1
  const a=travel(u,0),b=travel(u,1)
  l.roll=mix(a[1],b[1],run)*weight
  l.f=mix(a[0],b[0],run)*weight+jump*(.04+.103*l.d)-l.d*.088*sin(pelvis)
  l.y=.09*cos(l.roll)+max(.077*sin(l.roll),-.19*sin(l.roll))+mix(a[2],b[2],run)*weight+jump*(.084+.038*l.d)
  height=min(height,l.y+Math.sqrt(max(0,.823**2-l.f*l.f)))
 }
 hips.position.y=height
 const turn=-cos(phase-.24)*(.091+.051*run)*weight
 const lean=-(.042+.113*run+.015*sin(phase*2-.54))*weight-.077*jump
 chest.rotation.set(lean,turn-pelvis,-roll*.033*weight,'YXZ')
 chest.scale.y=1+.003*sin(time*2.7)*(1-amount)
 head.rotation.set(-.71*lean-.009*weight*sin(phase*2-.4),-turn*.76,roll*.024*weight)
 for(const l of limbs){
  const {leg,knee,foot,arm,elbow,d}=l
  const down=height-l.y,bend=acos(min(1,hypot(down,l.f)/(2*legLength)))
  leg.rotation.set(atan2(l.f,down)+bend,-pelvis,-hips.position.x*.97,'YXZ')
  knee.rotation.x=-2*bend
  foot.rotation.set(l.roll-leg.rotation.x-knee.rotation.x,0,-leg.rotation.z,'ZXY')
  // Opposite arm leads. Elbows flex through the forward swing and relax on return.
  const swing=-d*cos(phase-.29)
  arm.rotation.x=-.083+weight*(swing*(.226+.152*run)-.265*run-.044*sin(phase*2))-.12*jump*d
  arm.rotation.z=d*(.067+.051*jump+.024*weight*(1+swing))
  arm.rotation.y=d*(.024+.135*run)*weight
  elbow.rotation.x=.158+weight*(.161+.684*run-(.088+.077*run)*d*cos(phase-.54))+.22*jump
 }
}
// A single clock for poses, snow prints and audio, driven by actual displacement.
export function createMotion(rig){
 let run,amount,progress,airborne
 function reset(){run=amount=0;progress=.55;airborne=false}
 reset()
 return {reset,
  speed(dt,fast){run+=(Number(!!fast)-run)*(1-exp(-dt*8));return pace(run)},
  advance(dt,travelled,height,time,show,contact){
   const ratio=min(1,travelled/max(.0001,pace(run)*dt))
   amount+=(Math.sqrt(ratio)-amount)*(1-exp(-dt*17))
   if(!height){
    if(airborne){progress=(floor(progress)+1)%2;contact(progress===0?1:-1,run,true,1)}
    else if(travelled>.0001){
     const next=progress+2*travelled/mix(stride[0],stride[1],run)
     if(floor(next)>floor(progress))contact(next>=2?1:-1,run,false,ratio)
     progress=next%2
    }else if(amount<.012)progress=floor(progress)+.55
   }
   airborne=height>0
   if(show)pose(rig,progress*PI,amount,run,min(1,height/.29),time)
   return amount*(1-min(1,height/.18))*(-.009*cos(progress*tau-.7))
  }
 }
}
