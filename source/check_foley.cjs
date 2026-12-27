// Monitor the same buffers and Web Audio graph used at runtime, without a mic.
const fs=require('node:fs')
module.exports=async page=>{
 const pcm=fs.readFileSync('textures/footsteps.bin')
 await page.addScriptTag({content:fs.readFileSync('footsteps.mjs','utf8').replace('export function','function')})
 const base64=await page.evaluate(async data=>{
  const ac=new OfflineAudioContext(1,24000*5,24000)
  const make=makeSteps(ac,ac.destination,new Int16Array(Uint8Array.from(atob(data),c=>c.charCodeAt(0)).buffer))
  const times=[.1,.58,1.06,1.54,2.02,2.35,2.68,3.01,3.34,3.67,4,4.33]
  const tasks=times.map((t,i)=>ac.suspend(t).then(()=>{
   make(i%2?1:-1,+(i>=4),false,1,i>=8?'grass':'paving',0,0,false)
   return ac.resume()
  }))
  const audio=await ac.startRendering();await Promise.all(tasks)
  let out=''
  for(const x of audio.getChannelData(0)){
   if(!isFinite(x)||Math.abs(x)>.998)throw Error('overload')
   const v=Math.round(x*32767)
   out+=String.fromCharCode(v&255,(v>>8)&255)
  }
  return btoa(out)
 },pcm.toString('base64'))
 const samples=Buffer.from(base64,'base64'),b=Buffer.alloc(44)
 b.write('RIFF');b.writeUInt32LE(samples.length+36,4);b.write('WAVEfmt ',8)
 b.writeUInt32LE(16,16);b.writeUInt16LE(1,20);b.writeUInt16LE(1,22);b.writeUInt32LE(24000,24);b.writeUInt32LE(48000,28);b.writeUInt16LE(2,32);b.writeUInt16LE(16,34);b.write('data',36);b.writeUInt32LE(samples.length,40)
 fs.writeFileSync('../preview/footsteps.wav',Buffer.concat([b,samples]))
}
