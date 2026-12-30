// Campus coordinates in metres, north at the top. The base drawing is cached;
// the locator and view cone are the only things redrawn each frame.
const labels=[
 [0,84,'教学楼',1],[-39,85,'西院',35],[39,85,'东院',34],
 [0,33,'红旗广场',42],[0,1,'南门',30],[0,145,'林荫广场',4],
 [-26,224,'学生餐厅',7],[46,215,'公寓 ①',18],[117,215,'公寓 ②',19],
 [117,145,'环形花园',5],[116,86,'科研楼',2],[115,52,'小花园',12],[115,31,'办公楼',3],
 [180,178,'体育中心',15],[248,180,'大操场',8],[181,79,'卫生间',40],[169,112,'球场西门',41],[192,42,'羽毛球场',32],[256,42,'篮球场',9],[248,111,'铅球区',46],[299,197,'跳远区',47],[299,89,'升旗台',48],[328,138,'东路',49]
]
function drawBase(trees){
 const tile=document.createElement('canvas')
 tile.width=2160;tile.height=1600
 const c=tile.getContext('2d')
 c.setTransform(5,0,0,-5,385,1475)
 function rect(x,y,w,h,color,r=0){
  c.beginPath();c.roundRect(x,y,w,h,r);c.fillStyle=color;c.fill()
 }
 function line(points,w,color,closed=false){
  c.beginPath();points.forEach(([x,y])=>c.lineTo(x,y));if(closed)c.closePath()
  c.strokeStyle=color;c.lineWidth=w;c.stroke()
 }
 function disk(x,y,r,color){
  c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fillStyle=color;c.fill()
 }
 const white='#fffdf3',pale='#ede9d8',garden='#a4c797'
 rect(-77,-25,432,320,'#d2dfc9')
 rect(-69,-4,417,289,'#ebeedc',4)
 for(const [x,y,w,h] of [[-68.25,0,6,270],[72,0,8,270],[156,-2,8,283.5],[322,-2.15,12,283.65],[12,180,6,87],[-65,49.5,141,7],[-65,107,229,9],[-65,175,232,10],[-68,-3.32,144,10.74],[72,-3.32,84,12.86],[155,-2.15,167,9.4],[15,236.7,145,4.6],[-65,264,225,6],[160,274.5,162,7],[-16,-20,32,20]])rect(x,y,w,h,white,1)
 rect(-62,7.42,124,42,garden,3)
 c.fillStyle=pale;c.beginPath();c.ellipse(0,49.5,35.8,29.5,0,Math.PI,2*Math.PI);c.fill()
 rect(-7.3,7.4,14.6,15,white)
 for(const d of [-1,1]){
  c.fillStyle=white;c.beginPath()
  for(const [x,y] of [[43.1,7.42],[60.5,7.42],[60.5,16.658],[50.55,16.658],[27.77,30.92],[20.78,25.42]])c.lineTo(x*d,y)
  c.closePath();c.fill()
  for(let t of [3.6,6.94,10,12.78,15.28]){
   const x=43.1-1.24*t,y=7.42+t,v=7.45-.12*t
   line([[d*x,y],[d*(x+v),y+1.24*v]],.56,'#b6b6a9')
  }
  line([[d*12,16],[d*28,16]],1.24,'#b15f52')
 }
 for(const y of [15.25,18.7])rect(-2,y-1.3,4,2.6,garden)
 disk(0,45.9,2.2,'#c17158')
 rect(-63,115,132,60,'#e4ddca',4)
 rect(83,117,68,57,garden,2);disk(118,145,20.6,white);disk(118,145,18.6,'#87b188')
 line([[86,116],[86,126],[102,134]],2,white);line([[145,116],[145,126],[134,134]],2,white)
 line([[118,165],[118,175]],2,white)
 rect(84,40,72,28,garden)
 rect(119.16,9.54,34.425,11.79,garden)
 rect(149,21.32,4.585,13.05,garden)
 rect(147,68.5,6.585,3.5,garden)
 line(Array.from({length:97},(_,i)=>{
  const t=i/96,k=Math.max(0,Math.min(1,(t-.82)/.18)),mix=k*k*(3-2*k)
  return [119.16+t*34.425,(14.89+1.46*Math.sin(3*Math.PI*t)*Math.sin(Math.PI*t))*(1-mix)+15.3*mix]
 }),1.56,white)
 rect(80,28,4,48,'#659655')
 rect(80,37,4,5,'#926557')
 rect(80,76,6,14,white)
 rect(169,81,28.2,42,'#c6c8be')
 rect(164,107.39,33.4,9.16,white)

 line([[85,27],[85,77]],2.7,white);line([[85,55],[156,55]],3,white)
 line([[106,42],[106,46],[121,46],[127,45],[127,55]],1.8,white)
 rect(169,9,133,68,'#d39077',1)
 for(let i=0;i<5;i++)for(let y of [26.5,58.5]){
  let x=224.2+i*17.18
  rect(x-7.5,y-14,15,28,i<2&&y>40?'#74b5a0':'#dca693')
  line([[x-7.5,y-14],[x+7.5,y-14],[x+7.5,y+14],[x-7.5,y+14]],.48,white,true)
  line([[x-7.5,y],[x+7.5,y]],.42,white)
 }
 for(let x of [184,196,208])for(let y of [26.5,58.5]){
  rect(x-4.575,y-10.05,9.15,20.1,'#efc2a6')
  line([[x-4.735,y],[x+4.735,y]],.55,white)
 }
 rect(169,9.1,9,66.8,'#c6a97f')
 rect(179.54,71.2,8.92,4,'#258aca',.35)
 rect(61,77.4,11,16.2,white)
 rect(-62.25,77.4,1.25,16.2,white)
 for(let x of [204,229,254,279,296])rect(x-2,76,4,6,white)
 for(let [a,b] of [[9,107.39],[116.55,123]])line([[169,a],[169,b]],1.06,'#996858')
 rect(197.2,81.52,106.66,189.14,'#99c7b3',.5)
 line([[197.26,236.96],[197.26,270.60],[303.8,270.60],[303.8,245.06]],1.06,'#627d77')
 for(let [x,w,c] of [[194,10,'#68b1d3'],[204,25,'#e1c681'],[229,25,'#68b1d3'],[254,25,'#84c6b3'],[279,17,'#e1c681'],[296,6,'#84c6b3']])rect(x,76,w,5.52,c)
 for(let [a,b] of [[83.12,107.39],[116.55,124.18]])line([[197.2,a],[197.2,b]],.76,'#627d77')
 for(let [a,b] of [[197.2,202],[206,227],[231,252],[256,277],[281,294]])line([[a,83.12],[b,83.12]],.76,'#627d77')
 rect(202.7,91.5,92.6,177,'#cb856e',46)
 rect(212.5,101.3,73,157.4,'#d88b76',36.5)
 for(let i=1;i<5;i++){
  let r=46.3-i*1.95
  c.beginPath();c.roundRect(249-r,137.8-r,r*2,84.4+r*2,r);c.strokeStyle='#efc1ab';c.lineWidth=.38;c.stroke()
 }
 rect(215,127.5,68,105,'#6fa37c',.5)
 for(const d of [-1,1]){
  const x=249+d*26.2
  c.beginPath();c.moveTo(x,123.82)
  for(let j=0;j<=18;j++)c.lineTo(x-d*24.25*Math.cos(.6095*j/18),123.82-24.25*Math.sin(.6095*j/18))
  c.fillStyle='#828e56';c.fill();disk(x,123.82,1.1,white)
 }
 for(const [x,a,b] of [[297.39,144,215],[301.17,137,222]]){
  rect(x-.66,a,1.32,b-a,'#bf6754')
  for(const y of [a-7.7,b])rect(x-1.58,y,3.16,7.7,'#ffe09f')
 }
 for(let j=0;j<9;j++)rect(304.1,101+16*j,4.5,16,['#7ecddd','#f2c46a','#c7e8b0'][j%3])
 line([[296.5,87.2],[301.7,92.4]],2.96,'#89444b')
 rect(308.61,7.3,13.39,267,garden)
 for(const [a,b] of [[8,93],[99,274]])line(Array.from({length:b-a},(_,k)=>[315.4+.81*Math.sin(.19*(a+k))+.44*Math.sin(.438*(a+k)),a+k]),2.6,'#d379a4')
 rect(303.86,93.5,18.14,5,white)
 rect(334,0,14,284,garden);rect(345,0,2.45,284,white)
 rect(336.65,0,2,284,'#d68770')
 for(const [a,b] of [[0,93],[99,236],[244,284]]){
  line(Array.from({length:b-a},(_,i)=>[341.63+.98*Math.sin(.176*(i+a))+.34*Math.sin(.365*(i+a)),i+a]),2.6,'#d379a4')
 }
 rect(334,236.5,11,7,white);rect(334,93.5,11,5,white)
 line([[215,127.5],[283,127.5],[283,232.5],[215,232.5]],.65,white,true)
 line([[215,180],[283,180]],.63,white);c.beginPath();c.arc(249,180,9.15,0,6.3);c.stroke()
 for(const [x,y] of trees)disk(x,y,x<70&&y>115&&y<176?1.37:1.96,'#629c788c')
 for(let [x,y,w,h] of [[-61,66,122,11],[-61,94,122,11],[-18,64,36,42],[-61,77,5,17],[56,77,5,17],
 [-56,200.5,66,55],[-62,193,6,24],[-56,193,11,7.5],[-45,192,28.5,8.5],[21,198,50,35],[83,196,68,37],[27,241,40,20],[168,123,24,114],[169,76,25,5.5],
 [94,68,52,12],[86,75,9,6],[81.85,90.9,62.15,11.3],[86,80,8,10],[136,80,9,10],[86,27,22,14],[108,21,41,14],[-22.35,-3.9,6.5,4.6],[15.85,-3.9,6.5,4.6]]){
  rect(x+.55,y-1.24,w,h,'#738887',1.1);rect(x,y,w,h,'#a5afa9',1.1)
  rect(x+1,y+1,w-2,h-2,'#b5beb6',.7)
 }
 for(const d of [-1,1]){
  rect(19.12*d-3.57,-4.23,7.14,5.24,'#b96858',.4)
  for(const x of [15.05,10.96])disk(x*d,-3.64,.78,'#887666')
  for(const x of [3.04,7.45,11.86])rect(x*d-1.83,-14.91,3.66,.52,'#d7a33d')
 }
 rect(-10.72,-4.01,21.44,.62,'#6e706f')
 rect(-8,65,16,40,'#89a8aa',2);rect(168,153,23,54,'#83aab4',1)
 line([[-21.2,59.56],[-13.43,59.56],[-9,63.05]],1.81,'#bb5e56')
 return tile
}
const tags=['全部','教学','生活','运动','风景']
function category(i){
 if([8,9,11,15,16,21,31,32,37,41,43,44,46,47,48].includes(i))return '运动'
 if([6,7,14,18,19,40].includes(i))return '生活'
 if([1,2,3,13,22,23,26,27,28,29,33,34,35,38].includes(i))return '教学'
 return '风景'
}
export function setupMap({spots,trees,free,move,release}){
 const $=id=>document.getElementById(id),mini=$('mini'),map=$('campus'),modal=$('atlas')
 const base=drawBase(trees),clamp=(x,a,b)=>Math.max(a,Math.min(x,b))
 let zoom=1,cx=139,cy=135,k=1,categoryFilter='全部',selection=null,active=null,last='',drag=null,markers=[]
 let player={x:0,y:0,a:0}
 function draw(canvas,small){
  const width=canvas.clientWidth,height=canvas.clientHeight
  if(!width||!height)return
  let dpi=Math.min(2,devicePixelRatio||1)
  if(canvas.width!==Math.round(width*dpi)||canvas.height!==Math.round(height*dpi)){
   canvas.width=Math.round(width*dpi);canvas.height=Math.round(height*dpi)
  }
  const c=canvas.getContext('2d')
  c.setTransform(dpi,0,0,dpi,0,0)
  const scale=small?width/157:Math.min(width/432,height/320)*zoom
  let x=small?player.x:cx,y=small?player.y:cy
  let X=a=>width/2+(a-x)*scale,Y=b=>height/2+(y-b)*scale
  c.fillStyle='#d2dfc9';c.fillRect(0,0,width,height)
  c.drawImage(base,X(-77),Y(295),432*scale,320*scale)
  if(!small){
   k=scale;markers=[];c.textBaseline='middle';c.textAlign='center'
   const size=width<450?10:width<675?11:13
   c.font='600 '+size+'px system-ui, Microsoft YaHei'
   for(const [u,v,title,index] of labels){
    const px=X(u),py=Y(v),w=c.measureText(title).width+size,h=size+8
    if(categoryFilter!=='全部'&&category(index)!==categoryFilter)continue
    if(scale<1.11&&[34,35,15,32,30,47,48,49].includes(index))continue
    const selected=selection?.index===index
    c.fillStyle=selected?'#105c54':'rgba(255,255,249,.95)'
    c.shadowBlur=4;c.shadowColor='#21373255';c.beginPath();c.roundRect(px-w/2,py-h/2,w,h,h/2);c.fill();c.shadowBlur=0
    c.fillStyle=selected?'#fff':'#234945';c.fillText(title,px,py+.5)
    markers.push({px,py,w,h,index})
   }
   if(selection){
    c.save();c.translate(X(selection.x),Y(selection.y));c.fillStyle='#dd582e';c.strokeStyle='#fff';c.lineWidth=2
    c.beginPath();c.moveTo(0,0);c.lineTo(-7,-11);c.arc(0,-15,8,2.62,6.81);c.closePath();c.fill();c.stroke()
    c.fillStyle='white';c.beginPath();c.arc(0,-15,3,0,6.29);c.fill();c.restore()
   }
  }
  const px=clamp(X(player.x),9,width-9),py=clamp(Y(player.y),9,height-9)
  c.save();c.translate(px,py);c.rotate(player.a)
  const r=small?31:45
  let grad=c.createRadialGradient(0,0,2,0,0,r);grad.addColorStop(0,'#006bd5ae');grad.addColorStop(1,'#168fff00')
  c.fillStyle=grad;c.beginPath();c.moveTo(0,0);c.arc(0,0,r,-2.15,-.99);c.fill()
  c.fillStyle='#096ed1';c.lineWidth=2;c.strokeStyle='white';c.shadowColor='#12375299';c.shadowBlur=4
  c.beginPath();c.moveTo(0,-10);c.lineTo(7,7);c.lineTo(0,4);c.lineTo(-7,7);c.closePath();c.fill();c.stroke();c.restore()
 }
 function refresh(){if(!modal.hidden)draw(map,false)}
 function pick(x,y,name,index){
  selection={x,y,name,index}
  $('pinTitle').textContent=name
  $('go').disabled=false
  if(active)active.classList.remove('picked')
  active=$('points').querySelector('[data-place="'+index+'"]')
  if(active)active.classList.add('picked')
  if(Math.abs(x-cx)*k>map.clientWidth*.46||Math.abs(y-cy)*k>map.clientHeight*.42){cx=x;cy=y}
  refresh()
 }
 function choose(i){const [name,x,y]=spots[i];pick(x,y,name,i)}
 function selectPoint(px,py){
  const marker=markers.find(m=>Math.abs(m.px-px)<m.w/2&&Math.abs(m.py-py)<m.h/2)
  if(marker)return choose(marker.index)
  const x=cx+(px-map.clientWidth/2)/k,y=cy-(py-map.clientHeight/2)/k
  const clear=(a,b)=>free(a,b)&&[[.46,0],[-.46,0],[0,.46],[0,-.46]].every(([du,dv])=>free(a+du,b+dv))&&
   !(a>83&&a<151.5&&b>116.75&&b<174.3&&(Math.abs(a-83.5)<.6||Math.abs(a-151)<.6))
  if(x>=-68&&x<=347&&y>=-17&&y<=284){
   if(clear(x,y))return pick(x,y,'自选位置')
   for(let d=.7;d<18;d+=.7)for(let j=0;j<32;j++){
    let a=x+d*Math.cos(Math.PI*j/16),b=y+d*Math.sin(Math.PI*j/16)
    if(clear(a,b))return pick(a,b,'已移至附近空地')
   }
  }
  selection=null;$('pinTitle').textContent='此处无法落脚，请重新选点';$('go').disabled=true;refresh()
 }
 function list(){
  const q=$('find').value.trim(),root=$('points');root.replaceChildren()
  spots.forEach(([name],i)=>{
   if((categoryFilter==='全部'||category(i)===categoryFilter)&&name.includes(q)){
    let b=document.createElement('button');b.dataset.place=i;b.textContent=name;b.onclick=()=>choose(i)
    if(selection?.index===i){b.className='picked';active=b}
    root.append(b)
   }
  })
  if(!root.children.length)root.textContent='没有匹配的地点'
  root.scrollTop=0
  refresh()
 }
 for(let tag of tags){
  let btn=document.createElement('button');btn.textContent=tag;btn.setAttribute('aria-pressed',String(categoryFilter===tag))
  btn.onclick=()=>{categoryFilter=tag;for(let el of $('filters').children)el.setAttribute('aria-pressed',String(el===btn));list()}
  $('filters').append(btn)
 }
 function reset(){zoom=1;cx=139;cy=135;refresh()}
 function toggle(open=modal.hidden){
  release();modal.hidden=!open
  if(open){
   $('panel').hidden=true;selection=null;$('go').disabled=true;$('pinTitle').textContent='点击地图选点，或选择地点'
   $('find').value='';$('filters').firstChild.click();reset()
  }else $('screen').focus()
 }
 $('home').onclick=()=>toggle();$('exitMap').onclick=()=>toggle(false)
 $('find').oninput=list
 $('go').onclick=()=>{if(selection){toggle(false);move(selection)}}
 $('whole').onclick=reset
 $('locate').onclick=()=>{cx=player.x;cy=player.y;zoom=2.3;refresh()}
 function scaleBy(f,px=0,py=0){
  const prev=zoom;zoom=clamp(zoom*f,1,5)
  if(zoom===1)return reset()
  cx+=px/k*(1-prev/zoom);cy-=py/k*(1-prev/zoom);refresh()
 }
 $('plus').onclick=()=>scaleBy(1.4);$('minus').onclick=()=>scaleBy(1/1.4)
 map.onwheel=e=>{e.preventDefault();scaleBy(e.deltaY>0?.84:1.2,e.offsetX-map.clientWidth/2,e.offsetY-map.clientHeight/2)}
 map.onpointerdown=e=>{
  if(drag)return
  map.setPointerCapture(e.pointerId);drag={id:e.pointerId,x:e.clientX,y:e.clientY,cx,cy,moved:false}
 }
 map.onpointermove=e=>{
  if(drag?.id!==e.pointerId)return
  const rotated=document.body.classList.contains('rotated')
  const dx=rotated?e.clientY-drag.y:e.clientX-drag.x,dy=rotated?drag.x-e.clientX:e.clientY-drag.y
  if(Math.hypot(dx,dy)>5)drag.moved=true
  if(drag.moved&&zoom>1){cx=clamp(drag.cx-dx/k,-68,347);cy=clamp(drag.cy+dy/k,-17,284);refresh()}
 }
 map.onpointerup=e=>{
  if(drag?.id!==e.pointerId)return
  if(!drag.moved){
   const rect=map.getBoundingClientRect(),rot=document.body.classList.contains('rotated')
   const px=rot?e.clientY-rect.top:e.clientX-rect.left,py=rot?rect.right-e.clientX:e.clientY-rect.top
   $('find').blur();selectPoint(px,py)
  }
  drag=null
 }
 map.onlostpointercapture=e=>{if(drag?.id===e.pointerId)drag=null}
 new ResizeObserver(()=>{last='';refresh()}).observe(map)
 return {toggle,update(x,y,a){
  const key=[x.toFixed(2),y.toFixed(2),a.toFixed(3),mini.clientWidth].join(':')
  if(key===last)return
  last=key;player={x,y,a};draw(mini,true);refresh()
 }}
}
