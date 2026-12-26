const $ = selector => document.querySelector(selector);
const $$ = selector => [...document.querySelectorAll(selector)];
const mobile = matchMedia('(max-width:680px)');
const reduced = matchMedia('(prefers-reduced-motion:reduce)');
const github = 'https://github.com/s-pushpahasini27/';
const linkedin = 'https://www.linkedin.com/in/pushpa-hasini-somisetty-41965232b/';
const email = 'somisettypushpahasini07@gmail.com';
const award = 'Hacktoberfest Hack Day Chennai × CodeYGen';
const projects = [
  {
    name:'TraceON', id:'trace', repo:'TraceON', accent:'#ed352c',
    title:'FOLLOW<br>THE BUG.',
    stack:'TypeScript · Electron · Node.js · Python · Gemini',
    intro:'A broken sign-up form might start with a tap on a phone and end in a database error. I wanted to see that whole path in one timeline.',
    detail:'TraceON connects browser actions to requests, server functions and database operations. Select a failure to inspect the evidence. The desktop app can test a proposed change in a separate workspace before you decide whether to apply it.',
    spot:[11,20,-12,24,10],
    logo:'<path fill="#f02f28" d="M12 75L34 68L15 42L58 48L55 17L85 36L101 6L125 33L150 3L162 32L197 10L191 39L227 22L212 52L246 47L225 70L249 87L223 92L227 130L20 137Z"/><path d="M48 119L206 114M118 51l-8-14m31 14 7-15m-54 17-14-9m87 7 14-10" stroke="#201819" stroke-width="3"/><text x="127" y="105" font-size="49" font-weight="850" fill="white" transform="rotate(-2 127 105)">TraceON</text>',
    art:'<svg class="visual" viewBox="0 0 300 250">'+Array.from({length:22},(_,i)=>'<path d="M0 '+(210+i*2)+'Q105 205 114 '+(97+i*5)+'T320 '+(25+i*5)+'" fill="none" stroke="hsl('+(5+i)+',100%,60%)" stroke-width="1.6"/>').join('')+'</svg>'
  },
  {
    name:'PocketDirector AI', id:'pocket', repo:'pocket-director-ai', live:'https://pocket-director-ai.vercel.app/',accent:'#ffbd0e',
    title:'One story.<br>Every angle.',
    stack:'JavaScript · Vite · IndexedDB · WebGL',
    intro:'Three people film the same event. Their recordings start at different times. How do you cut between them without losing the moment?',
    detail:'Our Team ULTRON demo for the iQOO Builders Cup uses shared audio to align the clips. It samples frames to suggest camera angles, then lets the editor swap shots, trim the cut and reframe it for a phone. The edit runs in the browser.',
    spot:[88,17,10,76,10],
    logo:'<ellipse cx="130" cy="73" rx="124" ry="64" fill="#ffc61a"/><path d="M44 42Q12 78 43 101M216 42Q246 79 218 101M88 25h31m19 95h40" fill="none" stroke="#2b1d0f" stroke-width="3"/><text x="130" y="66" font-family="Marker" font-size="36">Pocket</text><text x="130" y="100" font-size="34" font-weight="900">Director AI</text><text x="184" y="38" font-size="30">✦</text>',
    art:''
  },
  {
    name:'NEXOVIA', id:'nexo', repo:'NEXOVIA', live:'https://nexovia-tau.vercel.app/',accent:'#2348ed',
    title:'A week<br>of study,<br>sorted.',
    stack:'React · TypeScript · Python · Starlette · SQLite · Gemini',
    intro:'A timetable on paper rarely survives a busy week. I built NEXOVIA to turn deadlines, available hours and a list of topics into a study plan I can actually change.',
    detail:'The Python scheduler fits sessions around deadlines and daily limits. In the React workspace, a student can open a session, ask a tutor about a PDF, make flashcards and check their progress. The tutor can also look up the next task in the saved plan.',
    spot:[11,68,9,24,78],
    logo:'<rect x="19" y="27" width="233" height="106" rx="10" fill="#1724a9"/><rect x="5" y="9" width="234" height="109" rx="10" fill="#2b54f5"/><path d="M12 37h220M27 23h48" stroke="white" stroke-width="2"/><path d="M180 23h.1m17 0h.1m17 0h.1" stroke="white" stroke-width="9" stroke-linecap="round"/><text x="121" y="89" font-size="42" font-weight="800" font-style="italic" fill="white">NEXOVIA</text><path d="M197 94l5 24 5-9 10 9 3-4-10-8 11-2Z" fill="white"/>',
    art:'<svg class="visual" viewBox="0 0 220 215"><rect x="15" y="20" width="190" height="181" rx="15" fill="#fff"/><path stroke="#151051" stroke-width="8" stroke-linecap="round" d="M51 11v22M167 11v22"/><text x="33" y="64" font-family="Outfit" font-weight="700" font-size="18" fill="#112f83">My study plan</text>'+['Graph theory','Linear algebra','Quiz practice'].map((value,i)=>'<g transform="translate(29 '+(78+i*38)+')"><rect width="162" height="32" rx="8" fill="'+['#c3f1c2','#fce5ab','#daddff'][i]+'"/><circle cx="17" cy="16" r="7" fill="white"/><text x="34" y="21" font-family="Outfit" font-size="13">'+value+'</text></g>').join('')+'</svg>'
  },
  {
    name:'SmartNest India', id:'nest', repo:'smartnest',accent:'#ff762f',
    title:'A place<br>to call<br>yours.',
    stack:'Python · Flask · HTML · CSS · JavaScript',
    intro:'A home search starts with a price tag but quickly turns into a question about the monthly payment. I built a sample property catalogue that lets you explore both together.',
    detail:'Filter 45 sample homes by city, budget or bedrooms, save a shortlist and compare neighbourhoods. Change the down payment or loan term on a listing to see how the monthly estimate changes. Search links preserve filters when shared.',
    spot:[87,69,-11,76,78],
    logo:'<path d="M18 68L107 9Q128 -4 146 8L247 67Q255 79 239 89L146 137Q126 145 109 135L15 87Q1 78 18 68Z" fill="#ff782c"/><path d="M81 44L127 19L172 44M90 105l37 18 39-19" stroke="#191718" stroke-width="3" fill="none"/><text x="130" y="86" font-size="38" font-weight="800" letter-spacing="-1" fill="white">SmartNest</text>',
    art:'<svg class="visual" viewBox="0 0 240 200"><circle fill="#ff8d3a" cx="137" cy="65" r="63"/><path fill="#bd4d22" d="M7 109L98 63l138 60v77H7Z"/><path fill="#fffbeb" d="M91 199V93l70-59 70 59v106M42 199v-71H4v71"/><path fill="#8e421c" d="M89 93L155 27H84L18 92ZM3 127h155l-9-23H27Z"/><path fill="#273535" d="M47 200v-69h24v69m42 0v-50a16 16 0 1 1 32 0v50m29-63h38v33h-38z"/><circle fill="#38261e" cx="160" cy="84" r="12"/></svg>'
  }
];

function poster(p) {
  return `<span class="poster ${p.id}" style="--accent:${p.accent}" aria-hidden="true">
    ${p.art}<b class="brand">${p.name}</b><span class="title">${p.title}</span></span>`;
}
function sticker(p,i,wall=false) {
  const [x,y,a,wx,wy]=p.spot;
  return `<button class="sticker" data-i="${i}" aria-label="${p.name}" style="--x:${x}%;--y:${y}%;--a:${a}deg;--wx:${wx}%;--wy:${wy}%">
    <svg viewBox="0 0 260 145" aria-hidden="true">
    <defs><filter id="cut${wall}${i}" x="-25%" y="-25%" width="150%" height="150%"><feMorphology in="SourceAlpha" operator="dilate" radius="6" result="edge"/><feFlood flood-color="#fffef5"/><feComposite in2="edge" operator="in"/><feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>
    <g filter="url(#cut${wall}${i})" text-anchor="middle" fill="#181413">${p.logo}</g></svg></button>`;
}

$('.wall').innerHTML=projects.map((p,i)=>sticker(p,i,true)).join('')+`<a class="blank" href="mailto:${email}?subject=Let%E2%80%99s%20collaborate"><span>+</span>YOUR LOGO HERE</a>`;
$('.flower').innerHTML=Array.from({length:5},(_,i)=>'<i style="rotate:'+i*72+'deg"></i>').join('');
const letters=[
  ['Chunk','#fff','#1434a1',12,'40%'],['Georgia','#ede8de','#111',-9],['Tall','#18171c','white',3],
  ['Chunk','#ffc621','#111',-8,'50%'],['Slab','#fff','#111',9,'45%'],['Chunk','#f34627','white',-3],
  ['Georgia','#fff9ec','#111',5],['Chunk','#fff','#151515',-4],['Chunk','#399d4b','white',4],
  ['Georgia','#fff','#111',9,'50%'],['Chunk','#fff','#ee421e',5],['Georgia','#111','white',-4]
];
$('#work-title').innerHTML=[...'SeLecTedWork'].map((l,i)=>{
  const [font,bg,fg,r,radius]=letters[i];
  return `<span aria-hidden="true" style="--type:${font};--fg:${fg};--bg:${bg};--r:${r}deg;--radius:${radius||'.08em'};--delay:${i*32}ms">${l}</span>`;
}).join('');

// A single stamp opens a paper tray. Inert keeps hidden stamps out of the tab order.
const seal=$('.signature'), tray=$('#tray');
function menu(open){
  seal.setAttribute('aria-expanded',open);
  tray.inert=!open;
  $('header').classList.toggle('expanded',open);
}
seal.onclick=()=>menu(tray.inert);
document.addEventListener('pointerdown',event=>{
  if(!event.target.closest('nav'))menu(false);
});
document.addEventListener('focusin',event=>{
  if(!event.target.closest('nav'))menu(false);
});
tray.addEventListener('click',()=>menu(false));

// The eyes, orbital shapes and drawing layers share the same coordinates.
const hello=$('#hello'), face=$('#eyes'), art=face.getContext('2d');
const paper=$('#paper'), ctx=paper.getContext('2d'), paths=[];
let drawing=null, ink='#2347ef', width=5, erase=false;
let pointer=null, gaze=[[0,0],[0,0]], frame=0;
const shapes=[
  // position and radius as fractions of the face, colour, orbit, outline
  [.47,.53,.133,'#88efd1',.017],
  [.53,.76,.077,'#f72f49',.032],
  [.39,.835,.089,'#ffc134',.058],
  [.62,.645,.039,'#9d1648',.043],
  [.78,.707,.063,'#ff884d',.027],
  [.91,.582,.021,'#ffb91f',.04,true],
  [.21,.637,.031,'#8a1649',.052],
  [.095,.779,.057,'#355bf0',.041],
  [.345,.43,.016,'#ee3251',.025],
  [.48,.268,.059,'#3b5ee9',.037,true],
  [.43,.136,.021,'#a61546',.032],
  [.705,.155,.094,'#ff884d',.03],
  [.895,.206,.032,'#ffb92e',.036,true],
  [.3,.13,.045,'#ef3144',.032],
  [.14,.132,.064,'#375be8',.035],
  [.54,.33,.026,'#f02d4b',.034],
  [.43,.29,.031,'#ff8347',.026],
  [.29,.76,.014,'#294cde',.024,true],
  [.995,.448,.023,'#3e58d8',.026],
  [.668,.868,.021,'#f53451',.044]
].map(([x,y,r,color,orbit,ring])=>({x,y,r,color,orbit,ring,dx:0,dy:0}));
function blob(c,x,y,r,color,phase,ring=false,ratio=1){
  c.beginPath();
  for(let i=0;i<=64;i++){
    const a=i*Math.PI/32;
    const size=r*(1+.022*Math.sin(3*a+phase)+.019*Math.cos(4*a-phase));
    c.lineTo(x+Math.cos(a)*size,y+Math.sin(a)*size*ratio);
  }
  c.closePath();
  if(ring){
    c.strokeStyle=color;c.lineWidth=Math.max(2,r*.105);c.stroke();
  }else{
    c.fillStyle=color;c.fill();
  }
}
function renderFace(time){
  const w=face.clientWidth,h=face.clientHeight;
  art.clearRect(0,0,w,h);
  const compact=mobile.matches||matchMedia('(max-aspect-ratio:9/10)').matches;
  const side=Math.min(w*(compact? .91:.54),h*(compact? .46:.94));
  const left=w*(compact? .5:.706)-side*.5;
  const top=h*(compact? .30:.5)-side*.5;
  const t=reduced.matches?0:time*.001;
  art.save();
  art.translate(left,top);
  art.strokeStyle='rgba(66,48,38,.15)';
  art.lineWidth=1;
  for(const r of [.39,.605]){
    art.beginPath();
    art.arc(side*.505,side*.485,r*side,0,Math.PI*2);
    art.stroke();
  }
  const px=pointer?pointer[0]-left:side*.29;
  const py=pointer?pointer[1]-top:side*.47;
  shapes.forEach((shape,i)=>{
    const angle=t*(.32+i%5*.14)+i*4.65;
    const x=(shape.x+shape.orbit*Math.cos(angle))*side;
    const y=(shape.y+shape.orbit*Math.sin(angle))*side;
    const dx=x-px,dy=y-py,d=Math.max(1,Math.hypot(dx,dy));
    const push=pointer&&!reduced.matches?Math.max(0,(shape.r+.095)*side-d)*.6:0;
    shape.dx+=(dx/d*push-shape.dx)*.13;
    shape.dy+=(dy/d*push-shape.dy)*.13;
    blob(art,x+shape.dx,y+shape.dy,shape.r*side,shape.color,t+i,shape.ring);
  });
  for(let i=0;i<2;i++){
    const x=side*(i? .815:.161),y=side*(i? .389:.35),r=side*.142;
    const dx=px-x,dy=py-y,dist=Math.max(.15*side,Math.hypot(dx,dy));
    const targetX=pointer?dx/dist*.57:-.24,targetY=pointer?dy/dist*.57:.12;
    const speed=reduced.matches?1:.16;
    gaze[i][0]+=(targetX-gaze[i][0])*speed;
    gaze[i][1]+=(targetY-gaze[i][1])*speed;
    const blink=1-.94*Math.pow(Math.max(0,Math.cos(t*1.18+2)),310);
    art.save();art.translate(x,y);art.scale(1,blink);
    blob(art,0,0,r,'#fff',t*.57+i*3,false,1.02);
    blob(art,gaze[i][0]*r,gaze[i][1]*r,r*.265,'#08080a',t+i,false,1.05);
    art.restore();
  }
  art.restore();
}
function watch(e){
  const r=hello.getBoundingClientRect();
  pointer=[e.clientX-r.left,e.clientY-r.top];
  if(reduced.matches)renderFace(0);
}
hello.addEventListener('pointermove',watch);
hello.addEventListener('pointerdown',watch);
hello.onpointerleave=()=>{pointer=null};
function loop(time){
  frame=0;
  if(current!=='hello'||document.hidden)return;
  renderFace(time);
  if(!reduced.matches)frame=requestAnimationFrame(loop);
}
function startEyes(){
  if(!frame)frame=requestAnimationFrame(loop);
}
document.addEventListener('visibilitychange',startEyes);
reduced.addEventListener('change',startEyes);

function paint(){
  const w=paper.clientWidth,h=paper.clientHeight;
  ctx.clearRect(0,0,w,h);
  ctx.lineCap=ctx.lineJoin='round';
  for(const path of paths){
    ctx.globalCompositeOperation=path.erase?'destination-out':'source-over';
    ctx.strokeStyle=path.color;ctx.lineWidth=path.width;
    ctx.beginPath();
    const [firstX,firstY]=path.points[0];
    ctx.moveTo(firstX*w-.01,firstY*h);
    for(const [x,y] of path.points)ctx.lineTo(x*w,y*h);
    ctx.stroke();
  }
}
function sizeCanvas(){
  const ratio=Math.min(2,devicePixelRatio);
  for(const canvas of [paper,face]){
    canvas.width=canvas.clientWidth*ratio;
    canvas.height=canvas.clientHeight*ratio;
    canvas.getContext('2d').setTransform(ratio,0,0,ratio,0,0);
  }
  paint();renderFace(performance.now());
}
function palette(open){
  hello.classList.toggle('drawing',open);
  $('#palette').hidden=!open;
  $('.draw').setAttribute('aria-expanded',open);
  if(!open)drawing=null;
}
function addPoint(e){
  const rect=paper.getBoundingClientRect();
  drawing.points.push([(e.clientX-rect.left)/rect.width,(e.clientY-rect.top)/rect.height]);
  paint();
}
paper.onpointerdown=e=>{
  if(!e.isPrimary||e.button!==0||(e.pointerType==='touch'&&$('#palette').hidden))return;
  palette(true);
  drawing={color:ink,width:erase?Math.max(16,width*3):width,erase,points:[]};
  paths.push(drawing);
  paper.setPointerCapture(e.pointerId);
  addPoint(e);
};
paper.onpointermove=e=>{if(drawing&&e.isPrimary)addPoint(e)};
paper.onlostpointercapture=()=>drawing=null;
function erasing(value){
  erase=value;
  $('#eraser').setAttribute('aria-pressed',erase);
  $$('[data-ink]').forEach(b=>b.setAttribute('aria-pressed',!erase&&ink===b.dataset.ink));
}
$$('[data-ink]').forEach(b=>{
  b.style.background=b.dataset.ink;
  b.onclick=()=>{ink=b.dataset.ink;erasing(false)};
});
$$('[data-width]').forEach(b=>{
  b.style.setProperty('--dot',(+b.dataset.width+2)+'px');
  b.onclick=()=>{
    width=+b.dataset.width;
    $$('[data-width]').forEach(a=>a.setAttribute('aria-pressed',a===b));
  };
});
$('#eraser').onclick=()=>erasing(!erase);
$('#undo').onclick=()=>{paths.pop();paint()};
$('#clear').onclick=()=>{paths.length=0;paint()};
$('#save').onclick=()=>{
  const out=document.createElement('canvas'),c=out.getContext('2d');
  out.width=paper.width;out.height=paper.height;
  c.fillStyle='#eeecec';c.fillRect(0,0,out.width,out.height);
  const step=17*paper.width/paper.clientWidth;
  c.fillStyle='#776a5511';
  for(let x=0;x<out.width;x+=step)c.fillRect(x,0,1,out.height);
  for(let y=0;y<out.height;y+=step)c.fillRect(0,y,out.width,1);
  c.drawImage(face,0,0);c.drawImage(paper,0,0);
  const link=document.createElement('a');
  link.href=out.toDataURL();link.download='my-doodle.png';link.click();
};
$('#done').onclick=()=>palette(false);
$('.hint').onclick=()=>palette(true);
$('.draw').onclick=()=>{
  navigate('hello',true,true);
  palette($('#palette').hidden);
};
new ResizeObserver(sizeCanvas).observe(paper);

const files=$('#files');
files.innerHTML=projects.map((p,i)=>`<button class="file" data-project="${i}" style="--accent:${p.accent};--order:${i}" aria-label="Open ${p.name}">
  <span class="tab"><b>0${i+1}</b> ${p.name}</span>
  ${poster(p)}
  <span class="file-line">${['Execution tracing','Multicam editor','AI study planner','Property search'][i]} <i>↗</i></span>
</button>`).join('');
$$('.file').forEach((button,i)=>button.onclick=()=>openProject(i));

// Reposition the logo stickers within the contact sheet.
const wallStickers=$$('.wall .sticker');
wallStickers.forEach((button,i)=>{
  let drag=null, moved=false;
  button.onpointerdown=e=>{
    if(!e.isPrimary||e.button!==0)return;
    button.setPointerCapture(e.pointerId);
    const box=button.getBoundingClientRect();
    drag={x:e.clientX,y:e.clientY,box,limits:$('.wall').getBoundingClientRect(),
      left:parseFloat(button.style.left)||0,top:parseFloat(button.style.top)||0};
    moved=false;
  };
  button.onpointermove=e=>{
    if(!drag||!e.isPrimary)return;
    const {x,y,box,limits,left,top}=drag;
    if(Math.hypot(e.clientX-x,e.clientY-y)<6&&!moved)return;
    moved=true;
    button.classList.add('dragged');
    button.style.left=left+Math.min(limits.right-box.right,Math.max(limits.left-box.left,e.clientX-x))+'px';
    button.style.top=top+Math.min(limits.bottom-box.bottom,Math.max(limits.top-box.top,e.clientY-y))+'px';
  };
  button.onlostpointercapture=()=>{drag=null;button.classList.remove('dragged')};
  button.onclick=e=>{if(!moved||!e.detail)openProject(i)};
});
new ResizeObserver(()=>wallStickers.forEach(b=>{b.style.left=b.style.top=''})).observe($('.wall'));

let current='';
function mark(id){
  if(id===current)return;
  current=id;
  if(id!=='hello')palette(false);else startEyes();
  $$('nav a:not(.signature)').forEach(a=>{
    if(a.hash==='#'+id)a.setAttribute('aria-current','location');
    else a.removeAttribute('aria-current');
  });
  $('#work').classList.toggle('reveal',id==='work');
}
function navigate(id,write=true,instant=false){
  const target=document.getElementById(id);
  if(!target?.matches('section'))return;
  if(write&&location.hash!=='#'+id)history.pushState(null,'','#'+id);
  menu(false);
  mark(id);
  target.scrollIntoView({behavior:reduced.matches||instant?'instant':'smooth'});
}
const sections=$$('main section');
function observeScroll(){
  const active=sections.reduce((best,section)=>{
    const r=section.getBoundingClientRect(),h=Math.min(innerHeight,r.bottom)-Math.max(0,r.top);
    return h>best.h?{h,id:section.id}:best;
  },{h:-1,id:'hello'});
  mark(active.id);
  const book=$('.book');
  const remaining=$('#diary').getBoundingClientRect().top;
  const progress=reduced.matches?1:Math.min(1,Math.max(0,(innerHeight-remaining)/(.87*innerHeight)));
  book.style.setProperty('--enter',progress);
  book.style.setProperty('--angle',((1-progress)*-12)+'deg');
  book.style.setProperty('--rise',((1-progress)*105)+'px');
  book.style.setProperty('--scale',.76+.24*progress);
  $('#diary').classList.toggle('arrived',progress>.61);
}
addEventListener('scroll',observeScroll,{passive:true});
addEventListener('popstate',()=>navigate(location.hash.slice(1)||'hello',false));
observeScroll();addEventListener('resize',observeScroll);

// Diary entries, dial and page turns
const entries=[
  ['Pushpa Hasini','AI development<br>Nellore, India','I study CSE (AI) at Narayana Engineering College, Nellore.','My study planner started with a question. What can I finish before Friday?'],
  ['Achievements','Third place · VIT Chennai<br>Hacktoberfest Hack Day', 'I took third place at Hacktoberfest Hack Day Chennai × CodeYGen at VIT Chennai.','Back home in Nellore, my average GPA across my first four semesters was 9.60 out of 10.'],
  ['Build notes','PocketDirector AI<br>Team ULTRON','Two phones. One event. The cameras start recording a few seconds apart. How would you line up the footage?','For our iQOO Builders Cup demo, we used the sound both phones picked up to find the matching moment.']
];
let page=0,channel=0;
function tune(n){
  channel=n%4;
  const tv=$('#tv');
  tv.innerHTML=['<span>Try changing<br>the channel →</span>','<b>3rd place</b><strong>VIT CHENNAI</strong>',poster(projects[1]),poster(projects[2])][channel];
  tv.classList.remove('tune');void tv.offsetWidth;tv.classList.add('tune');
  tv.setAttribute('aria-label',['Change TV channel','Third place, VIT Chennai. Change channel','PocketDirector AI. Change channel','NEXOVIA. Change channel'][channel]);
}
$('#tv').onclick=$('#dial').onclick=()=>tune(channel+1);
function turn(index,init=false){
  const book=$('.spread');
  book.classList.remove('turn','reverse');
  if(!init&&!reduced.matches){
    void book.offsetWidth;
    book.classList.toggle('reverse',index<page);
    book.classList.add('turn');
  }
  page=(index+entries.length)%entries.length;
  const [title,sub,a,b]=entries[page];
  $('.book-left').innerHTML=`<h2>${title}</h2><p>${sub}</p>`;
  $('.book-right').innerHTML=`<p>${a}</p><p>${b}</p>`;
  $$('[data-page]').forEach((el,i)=>el.setAttribute('aria-pressed',i===page));
  tune(page);
}
$$('[data-page]').forEach(el=>el.onclick=()=>turn(+el.dataset.page));
$('#next').onclick=$('.page-next').onclick=()=>turn(page+1);
$('#back').onclick=()=>turn(page-1);
turn(0,true);

const dialog=$('#details');
function show(html){
  $('article').innerHTML=html;
  dialog.showModal();
  dialog.scrollTop=0;
  $('.dismiss').focus();
}
function openProject(i){
  const p=projects[i];
  wallStickers[i].classList.add('seen');
  show(`${poster(p)}<div class="copy">
    <h2 id="modal-title">${p.name}</h2>
    <p class="meta">${p.stack}</p>
    <p>${p.intro}</p><p>${p.detail}</p>
    <div class="links"><a href="${github+p.repo}" target="_blank" rel="noopener">GitHub ↗</a>
    ${p.live?'<a href="'+p.live+'" target="_blank" rel="noopener">Live demo ↗</a>':''}
    <button id="another">Next project →</button></div></div>`);
  $('#another').onclick=()=>openProject((i+1)%projects.length);
}
$('.photos').onclick=()=>show(`<div class="copy"><h2 id="modal-title">Diary Polaroids</h2>
<div class="photo-zoom"><img src="assets/binder.png" alt="Illustrations of a sunny campus and a desk after dark"></div><p>Campus by day, code by night. Two illustrations for my diary.</p></div>`);
$$('[data-resume]').forEach(btn=>btn.onclick=()=>{
  show(`<div class="copy">
    <h2 id="modal-title">Somisetty Pushpa Hasini</h2>
    <p class="meta">AI development · Nellore, India</p>
    <p><a href="mailto:${email}">${email}</a> · <a href="${github}">GitHub</a> · <a href="${linkedin}">LinkedIn</a></p>
    <h3>Education</h3><p>B.Tech in Computer Science and Engineering (Artificial Intelligence), Narayana Engineering College, Nellore · Expected 2028<br>Average GPA across the first four semesters · 9.60/10</p>
    <h3>Achievements</h3><p>Third place · ${award} · VIT Chennai</p>
    <h3>Selected work</h3>
    ${['Connected browser events to backend calls and database failures in a desktop debugger with a paired web inspector.','Worked on an in-browser multi-camera video editor with Team ULTRON for the iQOO Builders Cup.','Built a Python scheduler and React study workspace with AI tutoring, practice quizzes and flashcards.','Built a Flask catalogue for 45 sample homes with saved shortlists and a monthly loan calculator.'].map((line,i)=>'<p><a href="'+github+projects[i].repo+'">'+projects[i].name+'</a> — '+line+'</p>').join('')}
    <h3>Tools</h3><p>Python, JavaScript, TypeScript, React, Flask, Starlette, SQLite, Gemini API, Git</p>
    <div class="links"><button id="print">Print / Save PDF</button><button id="award">See my diary →</button></div>
  </div>`);
  $('#print').onclick=()=>window.print();
  $('#award').onclick=()=>{dialog.close();turn(1);navigate('diary')};
});
$('.dismiss').onclick=()=>dialog.close();
dialog.onclick=e=>{if(e.target===dialog)dialog.close()};
addEventListener('keydown',e=>{
  if(dialog.open)return;
  if(e.key==='Escape'){
    if(!tray.inert){menu(false);seal.focus()}
    else if(!$('#palette').hidden)palette(false);
    else if(current==='work')navigate('hello');
  }
  if(current==='diary'&&['ArrowLeft','ArrowRight'].includes(e.key))turn(page+(e.key==='ArrowLeft'?-1:1));
});
