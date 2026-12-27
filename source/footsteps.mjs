// One short voice per contact. Keep the short sole scuffs in each recording.
export function makeSteps(ctx,bus,pcm){
 const sounds=[]
 for(let i=0;i<8;i++){
  const b=ctx.createBuffer(1,7200,24000),samples=b.getChannelData(0)
  for(let k=0;k<7200;k++)samples[k]=pcm[i*7200+k]/32768
  sounds.push(b)
 }
 let last=-1,previous=-1
 return function play(side,run,landing,strength,ground,wet,snow,indoor){
  let n
  do n=Math.floor(Math.random()*8);while(n===previous||n===last)
  previous=last;last=n
  const soft=ground==='grass',rubber=ground==='track'
  const rate=(.9+.16*run+.084*Math.random())*(landing?.83:1)
  const volume=(.32+.104*run)*(.73+.27*strength)*(landing?1.38:1)*(soft?.73:rubber?.84:1)
  const source=ctx.createBufferSource(),tone=ctx.createBiquadFilter(),level=ctx.createGain()
  source.buffer=sounds[n];source.playbackRate.value=rate
  tone.type='lowpass'
  tone.frequency.value=(soft?1650:rubber?2800:7200)*(1-.72*snow)
  tone.Q.value=.52
  level.gain.value=volume*(.92+Math.random()*.14)
  source.connect(tone).connect(level)
  if(ctx.createStereoPanner){
   const stereo=ctx.createStereoPanner()
   stereo.pan.value=side*.105
   level.connect(stereo).connect(bus)
  }else level.connect(bus)
  const t=ctx.currentTime
  source.start(t)
  // Softer ball-of-foot contact after heel loading. Shorter interval on a run.
  const pad=ctx.createBufferSource(),eq=ctx.createBiquadFilter(),g=ctx.createGain()
  pad.buffer=sounds[(n+3)%8];pad.playbackRate.value=.81+.21*run
  eq.type='lowpass';eq.frequency.value=soft?660:1180
  g.gain.value=volume*(landing?.52:.26-.095*run)
  pad.connect(eq).connect(g).connect(bus)
  pad.start(t+.059-.033*run+.009*Math.random())
  if(wet+snow>.05||soft){
   const scuff=ctx.createBufferSource(),band=ctx.createBiquadFilter(),gain=ctx.createGain()
   scuff.buffer=sounds[(n+5)%8];scuff.playbackRate.value=1.14+.46*wet-.4*snow
   band.type='highpass';band.frequency.value=soft?980:1570
   gain.gain.value=volume*(.52*wet+.83*snow+(soft?.28:0))
   scuff.connect(band).connect(gain).connect(bus)
   scuff.start(t+.037,.008)
  }
  if(indoor){
   const bounce=ctx.createDelay(.1),room=ctx.createGain()
   bounce.delayTime.value=.046;room.gain.value=.127
   level.connect(bounce).connect(room).connect(bus)
  }
 }
}
