// 작업 카드: 번호, 매체, 연도, 한 줄 설명
function card(p,cls){const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const a=el('a',cls||'c4');a.href=p.url;a.target='_blank';a.rel='noopener';const i=el('img');i.src=`img/${p.id}.jpg`;i.alt='';i.loading='lazy';
const c=el('p','cap');c.append(el('span',0,p.no),el('span',0,p.outlet),el('span',0,p.year));a.append(i,c,el('h3',0,p.line),el('p','s grey',p.method));return a}
