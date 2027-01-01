const $=q=>document.querySelector(q),canvas=$('canvas'),c=canvas.getContext('2d')
c.scale(2,2)
const white='#fffbea',yellow='#ffe052',ink='#100929',pink='#ff3676',cyan='#5af7ff'
let mode='home',s=fresh(),lane=0,x=200,time=0,road=0,sound=false,ctx,last=0,stats={},flash=9
function box(x,y,w,h,f,r=0){
 c.fillStyle=f
 if(!r)return c.fillRect(x,y,w,h)
 c.beginPath();c.roundRect(x,y,w,h,r);c.fill()
}
function path(f,...a){
 c.fillStyle=f;c.beginPath()
 for(let i=0;i<a.length;i+=2)c.lineTo(a[i],a[i+1])
 c.fill()
}
function txt(t,x,y,size,f=white,max=370,bold=800){
 c.fillStyle=f;c.font=bold+' '+size+'px Arial, sans-serif';c.textAlign='center';c.textBaseline='middle'
 c.fillText(t,x,y,max)
}
function grad(y,h,...a){
 const g=c.createLinearGradient(0,y,0,y+h)
 a.forEach((v,i)=>g.addColorStop(i/(a.length-1),v));return g
}
function scene(){
 box(0,0,400,400,grad(0,392,'#0b0621','#241053','#8135ad','#ff537d','#ffb653'))
 for(let i=0;i<85;i++){
 const a=i*131%400,b=i*i*23%290
 box(a,b,1.6,1.6,'#ffffff99')
 if(i%9===3){box(a-3,b,8,1,white);box(a,b-3,1,8,white)}
 }
 const sun=grad(240,150,'#fff69a','#ff9c32','#ff2067')
 for(let j=-78;j<78;j++){
 let w=Math.sqrt(78**2-j*j)
 if(j<0||j%10>j/17)box(200-w,318+j,w*2,1.2,sun)
 }
 for(let side of [-1,1]){
 c.save();c.translate(200,386);c.scale(side,1)
 for(let k=0;k<3;k++)for(let i=0;i<12;i++){
 let a=22+k*20+i*15,b=(a*.48+((i+3)*(k+7)*17%69))*(k+1)*.48
 box(a,-b,20,b+2,['#a9348c','#4a196e','#1a0e40'][k])
 box(a,-b,2,b,pink);box(a+8,-b-13,1,15,'#562173')
 for(let j=5;j<b;j+=7)if((j+i)%3)box(a+5,-b+j,8,2,i%2?'#fe7284':'#9869ff')
 }
 c.restore()
 }
 box(0,386,400,414,grad(386,414,'#472780','#21134e','#0c0825'))
 for(let j=-10;j<=10;j++)path('#613398',200+j*15,386,200+j*15+1,386,200+j*250+3,800,200+j*250,800)
 for(let j=0;j<12;j++){
 let d=((j+road)%12/12)**3
 box(0,386+d*414,400,1+2*d,'#54308c')
 }
 for(let a of [-1,1]){
 path(pink,200+a*32,386,200+a*36,386,200+a*469,800,200+a*452,800)
 path(cyan,200+a*28,386,200+a*30,386,200+a*447,800,200+a*440,800)
 }
 for(let j=0;j<10;j++){
 let d=((j+road)%10/10)**3
 box(199-d*4,386+d*414,2+d*8,3+42*d,'#ede4ff')
 }
}
function car(x,y,z){
 c.save();c.translate(x,y);c.scale(z,z)
 box(-66,-4,132,10,'#08051e',6)
 for(let k of [-1,1]){
 c.save();c.scale(k,1)
 path('#ff2b7644',32,-12,53,-12,68,74,42,74)
 path('#ff5d92',36,-10,43,-10,52,73)
 box(39,-30,22,32,'#09061c',4)
 path('#ff4765',-1,-64,34,-64,51,-42,66,-37,63,-9,-1,-9)
 path('#ffab86',-1,-64,34,-64,50,-43,31,-60,-1,-60)
 path('#170f39',-1,-59,30,-59,40,-42,-1,-42)
 path('#584ca7',1,-57,27,-57,37,-45,29,-45)
 for(let i=0;i<3;i++)box(-1,-54+i*5,32+i*2,1.6,'#9470ec')
 path('#bf104b',-1,-35,66,-37,63,-9,-1,-9)
 path('#160922',-1,-31,62,-33,59,-14,-1,-14)
 box(42,-43,6,11,ink);box(-1,-47,67,6,ink);box(-1,-47,67,2,'#ff9f79')
 c.shadowColor='#ff154a';c.shadowBlur=16
 for(let i=0;i<3;i++)box(24+11*i,-28,9,8,'#ff3d57',2)
 c.shadowBlur=0;box(24,-27,30,2,'#ffdf9f')
 box(23,-11,12,5,'#bbb0eb',2);box(25,-10,8,3,ink)
 c.restore()
 }
 box(-15,-25,30,13,yellow,2);txt('2026',0,-18,10,ink)
 c.restore()
}
function portal(g,p,home=false){
 const gold=g.tier==='gold',f=gold?yellow:g.loss?'#ff687b':cyan
 for(let l=0;l<2;l++){
 const selected=!home&&lane===l
 let w=home?137:149+p*36,h=home?76:84+p*23,a=200+(l?1:-1)*(w/2+5),b=home?405:388+157*p-h
 c.save();c.translate(a,b)
 c.shadowBlur=selected?30:12;c.shadowColor=f
 box(-w/2,0,w,h,selected?white:f,7);c.shadowBlur=0
 box(3-w/2,4,w-6,h-4,grad(0,h,gold?'#bf6d0d':g.loss?'#cc1c59':'#195ae4','#151037ee'),4)
 box(7-w/2,8,w-14,2,f)
 txt(g.options[l],0,h*.49,g.values?34:24,white,w-20,900)
 if(selected)path(yellow,-10,h-17,10,h-17,0,h-7)
 box(-w/2,h-3,w,3,selected?yellow:f)
 c.restore()
 }
}
function button(t,y,fill=yellow){
 box(40,y+5,320,60,fill===yellow?'#e77029':'#432677',13)
 box(40,y,320,60,fill,13);txt(t,200,y+31,22,fill===yellow?ink:white)
}
function home(){
 txt('T E C H   /   B U S I N E S S',200,44,12,cyan)
 c.save();c.translate(200,130);c.transform(1,-.055,-.19,1,0,0)
 for(let [off,f] of [[9,'#130b3a'],[5,'#ef2369'],[0,white]]){
 txt('PLOT TWIST',0,off,70,f,351,900)
 txt('2026',0,off+63,84,off?f:yellow,250,900)
 }
 c.restore()
 box(57,249,286,34,ink,17);txt('Turn $100M into a unicorn.',200,267,18)
 portal(gate(0,100),0,true)
 car(200,565,1.19)
 box(49,586,302,37,ink,17);txt('Tap a lane, drag or use ← →',200,605,17)
 button('START RUN   ►',640)
 txt('16 GATES     /     53 SEC     /     Q1 – Q4',200,724,12,cyan)
 txt('High scores   ·   Sources',200,759,15)
}
function race(){
 const i=Math.min(15,s.i),g=gate(i,s.v),gold=g.tier==='gold',news=i%2,p=Math.min(1,time/(news?3.6:1.6))
 txt('VALUATION',200,24,12,cyan);txt(money(s.v),200,60,44)
 txt(s.combo+' streak',54,48,15,yellow)
 for(let j=0;j<4;j++){
 let a=18+j*93
 txt('Q'+(j+1),a+42,107,15,j===i>>2?yellow:white)
 box(a,121,85,5,'#645383')
 box(a,121,85*Math.max(0,Math.min(1,(i+p)/4-j)),5,yellow)
 }
 if(s.i<16&&time>=0){
 txt(gold?'GOLDEN ALPHA  •  NO DOWNSIDE':news?'P L O T   T W I S T':g.loss?'DAMAGE CONTROL':'M A T H   G A T E',200,163,14,gold?yellow:g.loss?'#ff8992':cyan)
 txt(g.headline,200,202,26)
 portal(g,news?.35*(1-(1-p)**4)+.65*p**3:p)
 box(138,651,124,30,ink,12);txt('GATE '+(i+1)+' / 16',200,667,14,white)
 box(40,691,320,6,'#564079',3);box(40,691,320*(1-p),6,gold?yellow:cyan,3)
 for(let l=0;l<2;l++){
 box(16+188*l,721,180,57,l===lane?yellow:'#382566',12)
 txt(l?'RIGHT  →':'←  LEFT',106+l*188,750,17,l===lane?ink:white)
 }
 }
 if(flash<1.25&&s.history.length){
 const r=s.history.at(-1),f=r.ok?cyan:r.tier==='gold'?yellow:'#ff8798'
 if(time<0){
 txt(r.ok?'NICE PICK':r.tier==='gold'?'FREE PASS':'MISSED IT',200,172,18,f)
 txt(r.receipt||'Best lane  '+r.options[r.correct],200,211,22)
 }
 for(let k=0;k<35;k++)box(x+Math.sin(k*5)*flash*185,540-Math.abs(Math.cos(k))*340*flash+260*flash*flash,5,8,k%2?f:yellow)
 box(13,641,374,89,ink,14)
 txt((r.delta<0?'−':'+')+money(Math.abs(r.delta)),200,667,28,f)
 txt(r.receipt||'Best lane  '+r.options[r.correct],200,706,18)
 }
 car(x,601,Math.min(1.39,.68+.13*Math.log10(s.v))+(flash<.25?.15:0))
}
function summary(){
 const miss=s.history.filter(r=>r.receipt&&!r.ok).sort((a,b)=>b.stake-a.stake)[0]
 const rank=1+cut.filter(v=>v>s.v).length
 const title=rank<=5?'Macro Oracle':rank<=25?'Deal Whisperer':rank<=55?'Market Surfer':'Survived on Vibes'
 return {miss,rank,title}
}
function end(){
 box(0,0,400,800,'#0b0721aa')
 const {miss,rank,title}=summary()
 box(19,35,362,493,'#1d103ef5',22)
 txt('PLOT TWIST   /   2026',200,77,19,cyan)
 txt('31 DEC   •   FINAL VALUATION',200,123,13)
 txt(money(s.v),200,180,62,yellow,337)
 txt(title,200,237,28)
 txt(rank===100?'Bottom 1% of 40,000 simulated runs':'Top '+rank+'% of 40,000 simulated runs',200,275,15,cyan)
 for(let i=0;i<4;i++){
 txt('Q'+(i+1),75+i*83,322,15)
 for(let j=0;j<4;j++)box(44+i*83+j*16,341,13,16,s.history[i*4+j].ok?'#50ffc3':pink,3)
 }
 txt(s.history.filter(r=>r.ok).length+' / 16 best picks',200,384,15)
 txt(miss?'BIGGEST BLIND SPOT':'PERFECT NEWS RUN',200,431,13,yellow)
 txt(miss?.headline||'All eight twists nailed.',200,464,19,white,331)
 txt(miss?.receipt||'Try for a perfect 16.',200,492,16,cyan,330)
 button('COPY RESULT',560);button('PLAY AGAIN',640,'#6942da')
 txt('High scores   ·   Review answers',200,757,16)
}
function draw(){
 c.save()
 if(mode==='race'&&flash<.15)c.translate(3*Math.sin(110*flash),0)
 scene()
 if(mode==='home')home()
 else if(mode==='race')race()
 else end()
 c.restore()
 box(342,16,47,46,ink,13);txt(sound?'♫':'♫ ×',365,40,18,sound?yellow:white)
}
function save(){try{localStorage.setItem('twist26-v1',JSON.stringify(stats))}catch{}}
function track(event){stats[event]=(stats[event]||0)+1;save()}
function beep(ok){
 if(!sound||!ctx)return
 for(let n=0;n<2;n++){
 const o=ctx.createOscillator(),a=ctx.createGain(),t=ctx.currentTime+n*.08
 o.frequency.value=ok?(450+s.combo*45)*(1+.5*n):220-90*n
 a.gain.setValueAtTime(.08,t);a.gain.exponentialRampToValueAtTime(.001,t+.19)
 o.connect(a);a.connect(ctx.destination);o.start(t);o.stop(t+.2)
 }
}
function start(){
 if(mode==='race')return
 if(mode==='end')track('Replay')
 s=fresh();mode='race';time=0;flash=9;lane=0;x=200;last=0
 for(const el of ['#primary','#copy','#more'])$(el).hidden=true
 track('Started');track('Q1');beep(true)
}
function update(dt){
 road+=dt*(mode==='race'?s.i%2&&time<3?1.3:5:1)
 if(mode!=='race')return
 flash+=dt;time+=dt;x+=((lane?299:101)-x)*(1-Math.exp(-dt*20))
 if(s.i===16){
 if(time>=0){
 mode='end';track('Completed')
 stats.scores=[...(stats.scores||[]),s.v].sort((a,b)=>b-a).slice(0,10);save()
 for(const el of ['#primary','#copy','#more'])$(el).hidden=false
 $('#primary').ariaLabel='Play again'
 }
 }else if(time>=(s.i%2?3.6:1.6)){
 time-=s.i%2?3.6:1.6
 hit(s,lane);const r=s.history.at(-1)
 flash=0;time-=s.i===16?1.25:.65;beep(r.ok)
 track('Gate '+s.i);if(r.ok)track('Correct '+s.i)
 if(s.i%4===0&&s.i<16)track('Q'+(1+s.i/4))
 }
}
function frame(t){
 if(!document.hidden){update(last?Math.min(.15,(t-last)/1000):0);draw()}
 last=t;requestAnimationFrame(frame)
}
function steer(e){
 if(mode!=='race')return
 const b=canvas.getBoundingClientRect()
 lane=+(e.clientX>b.left+b.width/2)
}
canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);steer(e)}
canvas.onpointermove=e=>{if(e.buttons||e.pointerType==='mouse')steer(e)}
document.onkeydown=e=>{
 if($('dialog').open)return
 if(e.key==='ArrowLeft'||e.key==='ArrowRight')lane=+(e.key==='ArrowRight')
 if((e.key==='Enter'||e.key===' ')&&e.target===document.body)start()
}
$('#primary').onclick=start
$('#audio').onclick=()=>{
 sound=!sound
 if(sound){ctx??=new (window.AudioContext||window.webkitAudioContext)();ctx.resume();beep(true)}
}
$('#copy').onclick=async()=>{
 track('Copy')
 const grid=[0,1,2,3].map(i=>'Q'+(i+1)+' '+s.history.slice(i*4,i*4+4).map(r=>r.ok?'🟩':'🟥').join('')).join('\n')
 const result='Plot Twist 2026 • '+money(s.v)+' • '+summary().title+'\n'+grid+'\nCan you beat my valuation? '+(location.protocol.startsWith('http')?location.origin+location.pathname:'')
 try{await navigator.clipboard.writeText(result);$('#copy').style.background='#ffe052';$('#copy').style.color=ink;$('#copy').textContent='Copied!'
 setTimeout(()=>{$('#copy').textContent='';$('#copy').style.background=''},1500)}
 catch{$('section').innerHTML='<p>Copy your result</p><textarea readonly></textarea>';$('textarea').value=result;$('dialog').showModal();$('textarea').select()}
}
$('#more').onclick=()=>{
 let html='<h2>Best runs on this device</h2>'+((stats.scores||[]).map((v,i)=>'<p>#'+(i+1)+'　'+money(v)+'</p>').join('')||'Finish a run to set your first score.')
 html+='<h2>How to play</h2><p>Steer before the gates reach your car. Pick the bigger valuation or the true story. News streaks boost gains. Gold misses cost nothing. M means million, B means billion.</p>'
 const list=s.history.length?s.history:deck
 html+='<details><summary>Answers and sources</summary>'+list.map((r,i)=>'<p>'+(i+1)+'. '+r.headline+'<br>'+(r.lane!=null?'Picked '+r.options[r.lane]+' · ':'')+'Best '+r.options[r.correct]+(r.source?'<br><a target="_blank" rel="noopener" href="'+r.source+'">'+r.receipt+'</a>':'')+'</p>').join('')+'</details>'
 html+='<details><summary>Local analytics</summary>'+['Loads','Started','Q1','Q2','Q3','Q4','Completed','Copy','Replay'].map(k=>k+' '+(stats[k]||0)).join('<br>')
 for(let i=1;i<=16;i++)html+='<br>Gate '+i+' correct　'+(stats['Correct '+i]||0)+' / '+(stats['Gate '+i]||0)
 $('section').innerHTML=html+'</details>';$('dialog').showModal()
}
try{stats=JSON.parse(localStorage.getItem('twist26-v1'))||{}}catch{}
track('Loads');requestAnimationFrame(frame)
