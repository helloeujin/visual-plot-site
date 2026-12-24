// data-copy 가 달린 메일 주소를 누르면 주소를 복사하고, data-status 로 지정한 칸에 안내 문구를 잠시 보여줍니다.
// 복사할 수 없는 브라우저에서는 원래 링크(mailto)대로 메일 앱을 엽니다.
document.querySelectorAll('[data-copy]').forEach(a => a.addEventListener('click', e => {
  if (!navigator.clipboard) return;
  e.preventDefault();
  navigator.clipboard.writeText(a.dataset.copy).then(() => {
    const s = document.getElementById(a.dataset.status);
    if (!s) return;
    s.textContent = '메일 주소를 복사했습니다.';
    clearTimeout(a.t);
    a.t = setTimeout(() => s.textContent = '', 2500);
  }, () => location.href = a.href);
}));
