// Extract eight separate mono shoe impacts from the original stereo foley.
// 24 kHz signed PCM, independent envelopes and balanced impact levels.
import {readFileSync,writeFileSync} from 'node:fs'
const input=readFileSync(new URL('audio/music-7s-f99122a1f18f.wav',import.meta.url))
if(input.readUInt32LE(24)!==48000||input.readUInt16LE(22)!==2)throw Error('Expected stereo 48k PCM')
const pcm=Buffer.alloc(8*7200*2)
for(const [n,s] of [.22,1.17,2.09,2.93,3.82,4.78,5.73,6.63].entries()){
 const data=new Float32Array(7200)
 let low=0,peak=0,energy=0
 for(let i=0;i<data.length;i++){
  const k=44+(Math.round(s*48000)-576+i*2)*4
  const x=(input.readInt16LE(k)+input.readInt16LE(k+2)+input.readInt16LE(k+4)+input.readInt16LE(k+6))*.25
  low+=(x-low)*.011
  data[i]=(x-low)*Math.min(1,i/180,(7199-i)/1700)
  peak=Math.max(peak,Math.abs(data[i]));energy+=data[i]**2
 }
 const gain=Math.min(25200/peak,1430/Math.sqrt(energy/data.length))
 for(let i=0;i<data.length;i++)pcm.writeInt16LE(Math.round(data[i]*gain),2*(n*7200+i))
}
writeFileSync(new URL('textures/footsteps.bin',import.meta.url),pcm)
