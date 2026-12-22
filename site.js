const el=id=>document.getElementById(id);
const menu=el('menu'),nav=el('nav'),query=el('query'),year=el('year');
function toggle(open){
 nav.classList.toggle('show',open);
 menu.setAttribute('aria-expanded',open);
 menu.textContent=open?'Close ×':'Menu ☰';
}
menu.onclick=()=>toggle(!nav.classList.contains('show'));
nav.onclick=()=>toggle(false);
document.onkeydown=e=>{if(e.key==='Escape')toggle(false)};
function reveal(){
 const node=el(location.hash.slice(1));
 if(node?.tagName==='DETAILS')node.open=true;
}
window.addEventListener('hashchange',reveal);
reveal();
if(query){
for(const y of new Set(papers.map(p=>p[1]).sort().reverse()))year.add(new Option(y,y));
const counts={};
for(const [,y] of papers)counts[y]=(counts[y]||0)+1;
for(const [y,n] of Object.entries(counts)){
 const bar=document.createElement('button');
 bar.value=y;
 bar.setAttribute('aria-label',y+' · '+n+' publications');
 bar.innerHTML=n+'<i style="height:'+Math.round(110*n/Math.max(...Object.values(counts)))+'px"></i>'+y;
 bar.onclick=()=>{query.value='';year.value=year.value===y?'':y;render()};
 el('chart').append(bar);
}
el('chart').scrollLeft=el('chart').scrollWidth;
let limit=5;
function render(reset=true){
 if(reset)limit=5;
 for(const button of document.querySelectorAll("[data-search]"))button.setAttribute("aria-pressed",query.value===button.dataset.search);
 for(const bar of el('chart').children)bar.setAttribute('aria-pressed',bar.value===year.value);
 const words=query.value.trim().toLowerCase().split(/\s+/);
 const list=papers.filter(([id,y,title,authors,doi,journal])=>(!year.value||y===year.value)&&words.every(w=>([title,authors,doi,journal].join(' ')).toLowerCase().includes(w)));
 el('count').textContent=list.length?'Showing '+Math.min(limit,list.length)+' of '+list.length+' publications':'No matches. Try a shorter term or reset filters.';
 el('more').hidden=limit>=list.length;
 el('results').replaceChildren(...list.slice(0,limit).map(([id,y,title,names,doi,journal])=>{
 const a=document.createElement('a');
 a.className='cite';
 a.innerHTML='<span></span><div></div><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M2 14 14 2M3 2h11v11"/></svg>';
 a.firstChild.textContent=y;
 const body=a.children[1];
 const heading=document.createElement('strong');
 heading.textContent=title;
 const authors=document.createElement('small');
 authors.textContent=journal?journal+" · "+names:names;
 body.append(heading,authors);

 a.href=doi?'https://doi.org/'+doi:'https://scholar.google.com/scholar?q='+encodeURIComponent('Bishweshwar Pant '+title.split(/[.:]/)[0].slice(0,125));
 a.title=doi?'Open publication':'Find article on Google Scholar';
 return a;
 }));
}
query.oninput=year.onchange=()=>render();
el('more').onclick=()=>{limit+=10;render(false)};
function filter(term){
 query.value=term;year.value='';render();
}
el('clear').onclick=()=>{filter('');query.focus()};
const topic=new URLSearchParams(location.search).get('q');
filter(topic||'');
if(topic&&!location.hash)el('filters').scrollIntoView();
}
// Draw three conceptual materials studies, with deterministic geometry.
document.querySelectorAll('canvas').forEach((canvas,k)=>{
 canvas.width=900;canvas.height=440;
 const c=canvas.getContext('2d');
 let seed=125;
 const rand=()=> (seed=seed*16807%2147483647)/2147483647;
 const color=['#53b2fa','#48e1db','#c6a3ff'][k];
 const g=c.createRadialGradient(550,220,0,450,220,520);
 g.addColorStop(0,color+'66');g.addColorStop(1,'#031327');
 c.fillStyle=g;c.fillRect(0,0,900,440);
 function particle(x,y,r,shade){
 const grad=c.createRadialGradient(x-r*.32,y-r*.47,0,x,y,r);
 ['#fff',shade,'#0c263a',shade].forEach((v,i)=>grad.addColorStop([0,.26,.86,1][i],v));
 c.fillStyle=grad;c.beginPath();c.arc(x,y,r,0,7);c.fill()
 }
 if(k===0){
 for(let l=0;l<3;l++){
 for(let i=0;i<18;i++)for(let j=0;j<28;j++){
 let x=40*j-90+i*9,y=130*l+13*i+50*Math.sin(x/160+i/9)-90;
 c.globalAlpha=(.28+i/26);
 c.strokeStyle=color;c.lineWidth=2;c.beginPath();c.moveTo(x,y);c.lineTo(x+40,y+12*Math.cos(x/160+i/9));c.lineTo(x+49,y+17+12*Math.cos(x/160+i/9));c.stroke();
 particle(x,y,5+i/4,color);
 if(rand()<.045)particle(x,y-30,15,'#ffb34d');
 }}
 }else if(k===1){
 for(let i=0;i<120;i++){
 c.globalAlpha=.15+i/150;c.strokeStyle=color;c.lineWidth=1.5;c.beginPath();
 for(let x=0;x<910;x+=3)c.lineTo(x,265+i*1.65+70*Math.sin(x/140+i*.019)+25*Math.sin(x/60+i*.02));
 c.stroke();
 }
 for(let i=0;i<55;i++){
 c.globalAlpha=.3+rand()*.7;
 particle(rand()*900,rand()*370,rand()**4*35+3,color)
 }
 c.globalAlpha=1;particle(460,145,83,color);particle(388,192,44,'#ffd08e');particle(533,201,44,'#ffd08e');
 }else{
 for(let i=0;i<80;i++){
 c.globalAlpha=.1+i/90;
 const y=rand()*920-220,z=rand()*920-220;
 for(let j=0;j<4;j++){
 c.beginPath();c.moveTo(-10,y+j*2);c.bezierCurveTo(380,y-220+j*2,500,z+130+j*2,920,z+j*2);
 c.lineWidth=[14,9,5,2][j];c.strokeStyle=['#140f30','#766db1',color,'#ede5ff'][j];c.stroke()
 }
 if(i%3===0)particle(450,(y+z)/2-32,rand()*20+6,'#ffd49b')
 }
 }
});
// Keep bookmarks from the one-page site working.
function followOldBookmark(){
 if(!document.querySelector('.hero'))return;
 const key=location.hash.slice(1);
 if(key==='publications')location.replace('publications.html');
 if(['about','impact','grant','patent'].includes(key))location.replace('profile.html#'+key);
}
followOldBookmark();
window.addEventListener('hashchange',followOldBookmark);
if(el('journal')){
 const rows=[...document.querySelectorAll('.journals li')];
 function findJournal(){
  const word=el('journal').value.trim().toLowerCase();
  for(const row of rows)row.hidden=!row.textContent.toLowerCase().includes(word);
  el('total').textContent=rows.filter(r=>!r.hidden).length+' journals';
 }
 el('journal').oninput=findJournal;
 findJournal();
}
const film=document.querySelector('.frames');
if(film){
 const slides=[...film.querySelectorAll('img')];
 const motion=matchMedia('(prefers-reduced-motion: reduce)');
 let current=0, timer, paused=false, visible=true;
 function schedule(){
  clearInterval(timer);
  if(paused||motion.matches||document.hidden||!visible)return;
  timer=setInterval(()=>{
   const next=(current+1)%slides.length;
   if(!slides[next].complete)return;
   if(slides[next].naturalWidth){
    film.querySelector('.active').classList.remove('active');
    slides[next].classList.add('active');
   }
   current=next;
  },1650);
 }
 function toggleFilm(){
  paused=!paused;
  film.setAttribute('aria-label',paused?'Resume research slideshow':'Pause research slideshow');
  schedule();
 }
 film.addEventListener('click',toggleFilm);
 film.addEventListener('keydown',e=>{
  if(e.key===' '||e.key==='Enter'){e.preventDefault();toggleFilm()}
 });
 function syncMotion(){
  film.setAttribute('role',motion.matches?'img':'button');
  film.tabIndex=motion.matches?-1:0;
  film.setAttribute('aria-label',motion.matches?'Illustration of nanostructures':paused?'Resume research slideshow':'Pause research slideshow');
  schedule();
 }
 syncMotion();
 motion.addEventListener('change',syncMotion);
 document.addEventListener('visibilitychange',schedule);
 new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;schedule()}).observe(film);
 schedule();
}
document.querySelectorAll('[data-search]').forEach(button=>button.onclick=()=>{
 query.value=query.value===button.dataset.search?'':button.dataset.search;
 query.dispatchEvent(new Event('input'));
 el('count').scrollIntoView({block:'nearest'});
});
