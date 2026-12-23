{
const $=i=>document.getElementById(i),list=$('list'),cards=$('cards'),fil=$('fil'),view=$('view'),peek=$('peek');
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
let f='전체',v='목록';
const rows=PROJECTS.map(p=>{const a=el('a','r');a.href='project.html#'+p.id;const th=el('span','th');th.style.backgroundImage=`url(img/${p.id}-s.jpg)`;
a.append(el('span',0,p.no),el('span',0,p.outlet),el('h2',0,p.line),el('span',0,p.method),el('span',0,p.year),th);
a.onmouseenter=()=>{peek.style.backgroundImage=`url(img/${p.id}.jpg)`;peek.classList.add('on')};a.onmouseleave=()=>peek.classList.remove('on');
a.onmousemove=e=>peek.style.transform=`translate(${Math.min(e.clientX+28,innerWidth-330)}px,${Math.max(10,Math.min(e.clientY-220,innerHeight-210))}px)`;
list.append(a);return a});
const thumbs=PROJECTS.map(p=>{const a=card(p);cards.append(a);return a});
['전체',...new Set(PROJECTS.map(p=>p.method))].forEach(m=>{const b=el('button',0,m);b.append(el('sup',0,PROJECTS.filter(p=>m==='전체'||p.method===m).length));b.m=m;b.onclick=()=>{f=m;draw()};fil.append(b)});
['목록','이미지','차트'].forEach(t=>{const b=el('button',0,t);b.m=t;b.onclick=()=>{v=t;draw()};view.append(b)});
function draw(){PROJECTS.forEach((p,i)=>rows[i].hidden=thumbs[i].hidden=!(f==='전체'||p.method===f));
list.style.display=v==='목록'?'':'none';cards.style.display=v==='이미지'?'':'none';
$('chart').style.display=v==='차트'?'':'none';fil.style.visibility=v==='차트'?'hidden':'';
for(const b of fil.children)b.setAttribute('aria-pressed',b.m===f);for(const b of view.children)b.setAttribute('aria-pressed',b.m===v)}
draw();
}
