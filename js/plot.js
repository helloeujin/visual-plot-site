// Work 페이지의 차트 보기: 작업 이미지를 쌓아 만든 차트
{
const $=i=>document.getElementById(i),plot=$('plot'),now=$('now'),bar=$('modes'),play=$('play');
const ys=PROJECTS.map(p=>p.year),years=[];for(let y=Math.min(...ys);y<=Math.max(...ys);y++)years.push(y);
const MODES={method:['기법별',['3D','데이터 시각화','시뮬레이션','게임·참여형']],year:['연도별',years],topic:['주제별',['문화','환경','기술','건강','사회']]};
let mode='method',on=false,hold=false;
const rest=()=>now.textContent=`사진 하나가 작업 하나`;
const tiles=PROJECTS.map(p=>{const a=document.createElement('a');a.href=p.url;a.target='_blank';a.rel='noopener';a.setAttribute('aria-label',`${p.title}, ${p.year}`);a.style.backgroundImage=`url(img/${p.id}-s.jpg)`;
a.onmouseenter=a.onfocus=()=>{hold=true;now.textContent=`${p.no}  ${p.title}, ${p.outlet}, ${p.year}`};a.onmouseleave=a.onblur=()=>{hold=false;rest()};plot.append(a);return a});
const setPlay=v=>{on=v;play.classList.toggle('off',!v);play.setAttribute('aria-label',v?'자동 정렬 멈추기':'자동 정렬 시작')};
for(const k in MODES){const b=document.createElement('button');b.textContent=MODES[k][0];b.dataset.k=k;b.onclick=()=>{mode=k;setPlay(false);draw();rest()};bar.append(b)}
play.onclick=()=>setPlay(!on);
function draw(){
for(const b of bar.children)b.setAttribute('aria-pressed',b.dataset.k===mode);
plot.querySelectorAll('span,i').forEach(e=>e.remove());
const W=plot.clientWidth;if(!W)return; // 숨겨져 있을 때
const cats=MODES[mode][1],g=W<700?3:6,groups=cats.map(c=>PROJECTS.map((p,i)=>i).filter(i=>(mode==='method'?PROJECTS[i].method.split(', ')[0]:PROJECTS[i][mode])===c));
const label=(t,n,x,y)=>{const s=document.createElement('span');s.textContent=t;const b=document.createElement('b');b.textContent=n||'';s.append(b);s.style.left=x+'px';s.style.top=y+'px';plot.append(s)};
const line=(x,y,w,h)=>{const i=document.createElement('i');Object.assign(i.style,{left:x+'px',top:y+'px',width:w+'px',height:h+'px'});plot.append(i)};
const put=(i,x,y,s)=>Object.assign(tiles[i].style,{width:s+'px',height:s+'px',transform:`translate(${x}px,${y}px)`});
if(W<700){ // 좁은 화면은 가로 막대
const L=mode==='year'?66:112,most=Math.max(4,...groups.map(q=>q.length)),s=Math.min(54,Math.floor((W-L)/most)-g),rh=s+8;
groups.forEach((q,r)=>{label(cats[r],q.length,0,r*rh+s/2-9);q.forEach((i,c)=>put(i,L+c*(s+g),r*rh,s))});
line(L-6,0,1,rh*cats.length-8);plot.style.height=rh*cats.length+'px';
}else{
const base=Math.max(84,Math.min(Math.floor(W/years.length)-g,Math.floor((innerHeight-318)/4)-g)),cw=W/cats.length;
const per=mode==='year'?1:2,H=(base+g)*4,rows=Math.max(...groups.map(q=>Math.ceil(q.length/per)));
const s=mode==='year'?base:Math.floor(Math.min(H/rows-g,(cw-22)/per-g));
groups.forEach((q,c)=>{const x=c*cw;q.forEach((i,k)=>put(i,x+(k%per)*(s+g),H-(Math.floor(k/per)+1)*(s+g),s));label(cats[c],q.length,x,H+9)});
line(0,H,W,1);plot.style.height=H+34+'px';
}}
draw();rest();setPlay(on);const ro=new ResizeObserver(draw);ro.observe(plot);
const ks=Object.keys(MODES);setInterval(()=>{if(on&&!hold&&!document.hidden&&scrollY<innerHeight){mode=ks[(ks.indexOf(mode)+1)%ks.length];draw();rest()}},5000);
}
