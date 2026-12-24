// 하는 일 02: 유튜브 영상의 정해진 구간(data-start~data-end 초)을 소리 없이 반복 재생합니다.
{
const els=[...document.querySelectorAll('[data-yt]')];
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
window.onYouTubeIframeAPIReady=()=>els.forEach(el=>{
  const start=+el.dataset.start||0,end=+el.dataset.end||undefined;
  new YT.Player(el,{
    host:'https://www.youtube-nocookie.com',videoId:el.dataset.yt,
    playerVars:{autoplay:still?0:1,mute:1,start,end,controls:0,disablekb:1,playsinline:1,rel:0,iv_load_policy:3},
    events:{
      onReady:e=>{e.target.mute();if(!still)e.target.playVideo()},
      onStateChange:e=>{if(e.data===YT.PlayerState.ENDED){e.target.seekTo(start,true);e.target.playVideo()}}
    }
  })
});
if(els.length){const s=document.createElement('script');s.src='https://www.youtube.com/iframe_api';document.head.append(s)}
}
