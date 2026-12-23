// 첫 화면 영상 멈춤/재생 버튼
{
const v=document.getElementById('reel'),b=document.getElementById('play');
const ui=()=>{b.classList.toggle('off',v.paused);b.setAttribute('aria-label',v.paused?'영상 재생':'영상 멈추기')};
b.onclick=()=>v.paused?v.play().catch(()=>{}):v.pause();v.onplay=v.onpause=ui;
if(matchMedia('(prefers-reduced-motion:reduce)').matches){v.autoplay=false;v.pause()}
ui();
}
