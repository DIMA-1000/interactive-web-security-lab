(() => {
  const ID = 'G-6509SMV15L', KEY = 'ga-consent';
  const load = () => {
    window.dataLayer = window.dataLayer || [];
    function gtag() { window.dataLayer.push(arguments); }
    gtag('js', new Date());
    gtag('config', ID);
    const s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + ID;
    document.head.appendChild(s);
  };
  let saved = null;
  try { saved = localStorage.getItem(KEY); } catch (e) {}
  if (saved === 'yes') return load();
  if (saved === 'no') return;
  const ru = (document.documentElement.lang || '').startsWith('ru');
  const bar = document.createElement('div');
  bar.className = 'ga-bar';
  const text = document.createElement('span');
  text.textContent = ru ? 'Считаем визиты через Google Analytics (cookies).' : 'We count visits with Google Analytics (cookies).';
  bar.appendChild(text);
  [['yes', ru ? 'Разрешить' : 'Accept'], ['no', ru ? 'Отклонить' : 'Reject']].forEach(([value, label]) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.textContent = label;
    b.addEventListener('click', () => {
      try { localStorage.setItem(KEY, value); } catch (e) {}
      bar.remove();
      if (value === 'yes') load();
    });
    bar.appendChild(b);
  });
  document.body.appendChild(bar);
})();
