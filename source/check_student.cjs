const {chromium}=require(process.env.USERPROFILE+'/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright')
const {execFileSync}=require('node:child_process')
const path=require('node:path'),assert=require('node:assert/strict')
process.chdir(__dirname)
const script=execFileSync('../node_modules/@esbuild/win32-x64/esbuild.exe',['--bundle','--minify','--loader=js'],{input:`
import * as T from 'three'
import {createStudent} from './student.mjs'
import {pose} from './gait.mjs'
const scene=new T.Scene(),renderer=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true})
renderer.setSize(1200,640);document.body.append(renderer.domElement)
const camera=new T.OrthographicCamera(-1.875,1.875,1,-1,.1,15)
camera.position.set(0,1.22,6);camera.lookAt(0,.87,0)
scene.background=new T.Color(0xe5e9ed)
const sun=new T.DirectionalLight(0xfff3e0,2.1);sun.position.set(3,6,4)
const rim=new T.DirectionalLight(0xd2edff,1.9);rim.position.set(-2,4,-3)
scene.add(sun,rim,new T.HemisphereLight(0xf4f9ff,0xffedde,1.65))
for(const [x,angle,amount,run,phase] of [[-1.38,3.43,0,0,0],[-.46,.26,1,0,1.56],[.46,1.87,1,1,.97],[1.38,-.68,1,1,1.57]]){
 const student=createStudent()
 student.root.position.x=x;student.root.rotation.y=angle;scene.add(student.root)
 pose(student,phase,amount,run,0,0)
 const m=new T.Mesh(new T.CircleGeometry(1,48),new T.MeshBasicMaterial({color:0xcad2db}))
 m.position.set(x,0,0);m.scale.set(.39,.43,1);m.rotation.x=-Math.PI/2;scene.add(m)
}
renderer.render(scene,camera)`,encoding:'utf8',maxBuffer:4000000})
;(async()=>{
 const browser=await chromium.launch({channel:'chrome',headless:true,args:['--enable-unsafe-swiftshader']})
 const errors=[]
 try{
 const page=await browser.newPage({viewport:{width:1200,height:640}})
 page.on('pageerror',e=>errors.push(e.message.slice(0,200)))
 await page.setContent('<style>body{margin:0}</style>')
 await page.addScriptTag({content:script})
 await page.screenshot({path:'../preview/student.png'})
 await page.goto(require('node:url').pathToFileURL(path.resolve('../XTno.1East-CampusWalk.html')).href)
 await page.waitForSelector('#wait.ready',{timeout:90000})
 await page.locator('#wait').click()
 await page.waitForSelector('#wait',{state:'hidden'})
 await page.evaluate(()=>{
  window.hits=[]
  const start=AudioBufferSourceNode.prototype.start
  AudioBufferSourceNode.prototype.start=function(...args){if(this.buffer.length===7200)window.hits.push(this.context.currentTime);return start.apply(this,args)}
 })
 await page.locator('#audioToggle').click()
 await page.locator('#view').click()
 const frames=n=>page.evaluate(n=>new Promise(resolve=>{function next(){if(n--<=0)resolve();else requestAnimationFrame(next)}next()}),n)
 await page.waitForFunction(()=>document.querySelector("#msg").style.opacity==="0");await frames(4)
 await page.screenshot({path:'../preview/third.png'})
 await page.keyboard.down('w');await page.waitForFunction(()=>window.hits.length>=6);await frames(3)
 await page.screenshot({path:'../preview/walk.png'})
 await page.keyboard.down('Shift');await page.waitForFunction(()=>window.hits.length>=14);await frames(3)
 await page.screenshot({path:'../preview/run.png'})
 await page.keyboard.up('w');await page.keyboard.up('Shift');await frames(5)
 assert.equal(await page.locator('#view').getAttribute('aria-label'),'第一人称')
 const hits=await page.evaluate(()=>window.hits.length)
 assert(hits>=4,'Missing steps: '+hits)
 await frames(4)
 assert.equal(await page.evaluate(()=>window.hits.length),hits)
 await page.locator("#view").click()
 await page.evaluate(()=>[...document.querySelectorAll('#spots button')].find(b=>b.textContent.includes('科研楼铭文')).click())
 await page.waitForFunction(()=>document.querySelector('#msg').style.opacity==='0');await frames(4);await page.screenshot({path:'../preview/inscription.png'})
 console.log('Footstep voices',hits)
 assert.deepEqual(errors,[])
 await require('./check_foley.cjs')(page)
 console.log('Student turntable, third person, walk and sprint OK')
 }finally{await browser.close()}
})().catch(e=>{console.error(e.message.slice(0,360));process.exitCode=1})
