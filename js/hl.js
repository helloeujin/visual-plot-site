// .hl 글자에 하이라이트를 채웁니다.
// - 기본(메인 하는 일 제목): 화면 가운데 선을 넘어 올라오면 채우고, 다시 가운데 아래로 내려가면 지웁니다.
// - .keep(About 수상·강연): 화면 안으로 조금 들어오면 채우고, 그 뒤로는 계속 유지합니다.
{
const els = [...document.querySelectorAll('.hl')];
let busy = false;
const check = () => {
  busy = false;
  els.forEach(el => {
    const top = el.getBoundingClientRect().top;
    if (el.classList.contains('keep')) { if (top < innerHeight * 0.85) el.classList.add('on'); }
    else el.classList.toggle('on', top < innerHeight / 2);
  });
};
const ask = () => { if (!busy) { busy = true; requestAnimationFrame(check); } };
addEventListener('scroll', ask, { passive: true });
addEventListener('resize', ask);
check();
}
