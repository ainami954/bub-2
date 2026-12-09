// スマートフォン幅のハンバーガーメニュー
(function () {
  const header = document.querySelector('.top');
  const button = document.querySelector('.menu-toggle');
  const nav = document.getElementById('site-nav');
  if (!header || !button || !nav) return;

  function setOpen(open) {
    header.classList.toggle('is-menu-open', open);
    button.setAttribute('aria-expanded', String(open));
    button.setAttribute('aria-label', open ? 'メニューを閉じる' : 'メニューを開く');
  }

  button.addEventListener('click', function () {
    setOpen(button.getAttribute('aria-expanded') !== 'true');
  });

  // メニュー内のリンクを選んだら閉じる
  nav.addEventListener('click', function (event) {
    if (event.target.closest('a')) setOpen(false);
  });

  // Esc キーで閉じて、ボタンにフォーカスを戻す
  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && header.classList.contains('is-menu-open')) {
      setOpen(false);
      button.focus();
    }
  });

  // メニューの外をクリックしたら閉じる
  document.addEventListener('click', function (event) {
    if (header.classList.contains('is-menu-open') && !header.contains(event.target)) {
      setOpen(false);
    }
  });
})();
