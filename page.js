// 방문한 컴퓨터에 맞는 파일을 첫 단추에 놓는다.
const ua = navigator.userAgent;
const phone = /Android|iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
const get = document.getElementById('get');
const other = document.getElementById('other');
if (phone) {
  get.textContent = 'PC로 주소 보내기';
  get.href = location.href;
  get.addEventListener('click', async (event) => {
    event.preventDefault();
    const url = location.href.split('#')[0];
    try {
      if (navigator.share) return void await navigator.share({ title: document.title, url });
      await navigator.clipboard.writeText(url);
      get.textContent = '주소를 복사했습니다';
    } catch { /* 보내기를 취소한 경우 */ }
  });
  other.textContent = '파일 목록';
  document.getElementById('get-note').hidden = true;
  document.getElementById('phone').hidden = false;
} else {
  const os = /Windows/.test(ua) ? 'win' : /Mac/.test(ua) ? 'mac' : null;
  const link = os && document.querySelector(`.files [data-os="${os}"]`);
  if (link) {
    get.replaceChildren(...Array.from(link.childNodes, (node) => node.cloneNode(true)));
    get.href = link.href;
    link.classList.add('primary');
    const row = link.closest('li');
    document.getElementById('get-note').textContent = `${row.querySelector('p').textContent}, ${row.querySelector('.size').textContent}`;
    other.textContent = os === 'mac' ? '윈도우용 보기' : '맥용 보기';
  }
}
