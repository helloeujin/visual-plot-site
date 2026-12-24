// .hl 글자에 하이라이트를 채웁니다.
// - .load(메인 소개 문구): 페이지가 열리면 하나씩 차례로 채웁니다.
// - .keep(About 수상·강연): 화면 안으로 조금 들어오면 채우고, 그 뒤로는 계속 유지합니다.
{
document.querySelectorAll('.hl.load').forEach((el, i) =>
  setTimeout(() => el.classList.add('on'), 400 + i * 700));

const els = [...document.querySelectorAll('.hl.keep')];
let busy = false;
const check = () => {
  busy = false;
  els.forEach(el => { if (el.getBoundingClientRect().top < innerHeight * 0.85) el.classList.add('on'); });
};
const ask = () => { if (!busy) { busy = true; requestAnimationFrame(check); } };
if (els.length) {
  addEventListener('scroll', ask, { passive: true });
  addEventListener('resize', ask);
  check();
}
}
