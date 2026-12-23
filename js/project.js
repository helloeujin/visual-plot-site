{
const $=i=>document.getElementById(i),el=(t,x)=>{const e=document.createElement(t);if(x!=null)e.textContent=x;return e};
function show(){
const k=Math.max(0,PROJECTS.findIndex(p=>p.id===location.hash.slice(1))),p=PROJECTS[k];
document.title=p.title+' | VisualPlot';const im=$('im');im.src=`img/${p.id}.jpg`;im.alt=p.line;
$('crumb').textContent=`Work / ${p.method} / ${p.no}`;$('line').textContent=p.line;
const dl=$('facts');dl.replaceChildren();
for(const[t,x]of[['원제',p.title],['매체',p.outlet],['연도',p.year],['역할',p.role],['도구',p.tools],['수상',p.awards]])if(x){const d=el('div'),dd=el('dd');String(x).split(' / ').forEach(s=>dd.append(el('p',s)));d.append(el('dt',t),dd);dl.append(d)}
const d=el('div'),dd=el('dd'),a=el('a','작업 보러 가기 →');a.href=p.url;dd.append(a);d.append(el('dt','링크'),dd);dl.append(d);
const near=PROJECTS.filter(q=>q!==p).sort((a,b)=>((b.topic===p.topic)*2+(b.method===p.method))-((a.topic===p.topic)*2+(a.method===p.method))).slice(0,3);
$('more').replaceChildren(...near.map(q=>card(q)));scrollTo(0,0)}
show();addEventListener('hashchange',show);
}
