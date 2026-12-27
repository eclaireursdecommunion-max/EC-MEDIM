(function () {
  const headerHTML = `
  <header class="topbar" id="topbar">
    <div class="wrap topbar-in">
      <a class="brand" href="index.html">
        Éclaireurs de Communion
        <small>MEDIM · Donner Aux Suivants pour la Paix</small>
      </a>

      <div class="lang-wrap">
        <button type="button" class="lang-btn" id="langBtn" aria-expanded="false" aria-controls="langPanel">
          🌐 <span id="langCode">FR</span> ▾
        </button>
        <div class="lang-panel" id="langPanel" role="menu" hidden>
          <button type="button" role="menuitemradio" data-lang="fr" aria-checked="true"><span class="flag">🇫🇷</span>Français<span class="check">✓</span></button>
          <button type="button" role="menuitemradio" data-lang="ru" aria-checked="false"><span class="flag">🇷🇺</span>Русский<span class="check">✓</span></button>
          <button type="button" role="menuitemradio" data-lang="en" aria-checked="false"><span class="flag">🇬🇧</span>English<span class="check">✓</span></button>
          <button type="button" role="menuitemradio" data-lang="he" aria-checked="false"><span class="flag">🇮🇱</span>עברית<span class="check">✓</span></button>
          <button type="button" role="menuitemradio" data-lang="es" aria-checked="false"><span class="flag">🇪🇸</span>Español<span class="check">✓</span></button>
          <button type="button" role="menuitemradio" data-lang="pt" aria-checked="false"><span class="flag">🇵🇹</span>Português<span class="check">✓</span></button>
          <button type="button" role="menuitemradio" data-lang="de" aria-checked="false"><span class="flag">🇩🇪</span>Deutsch<span class="check">✓</span></button>
          <button type="button" role="menuitemradio" data-lang="it" aria-checked="false"><span class="flag">🇮🇹</span>Italiano<span class="check">✓</span></button>
          <button type="button" role="menuitemradio" data-lang="ar" aria-checked="false"><span class="flag">🌍</span>العربية<span class="check">✓</span></button>
          <button type="button" role="menuitemradio" data-lang="uk" aria-checked="false"><span class="flag">🇺🇦</span>Українська<span class="check">✓</span></button>
          <button type="button" role="menuitemradio" data-lang="pl" aria-checked="false"><span class="flag">🇵🇱</span>Polski<span class="check">✓</span></button>
          <button type="button" role="menuitemradio" data-lang="ro" aria-checked="false"><span class="flag">🇷🇴</span>Română<span class="check">✓</span></button>
          <button type="button" role="menuitemradio" data-lang="bg" aria-checked="false"><span class="flag">🇧🇬</span>Български<span class="check">✓</span></button>
          <button type="button" role="menuitemradio" data-lang="el" aria-checked="false"><span class="flag">🇬🇷</span>Ελληνικά<span class="check">✓</span></button>
          <button type="button" role="menuitemradio" data-lang="tr" aria-checked="false"><span class="flag">🇹🇷</span>Türkçe<span class="check">✓</span></button>
          <button type="button" role="menuitemradio" data-lang="hy" aria-checked="false"><span class="flag">🇦🇲</span>Հայերեն<span class="check">✓</span></button>
          <button type="button" role="menuitemradio" data-lang="ka" aria-checked="false"><span class="flag">🇬🇪</span>ქართული<span class="check">✓</span></button>
          <button type="button" role="menuitemradio" data-lang="am" aria-checked="false"><span class="flag">🇪🇹</span>አማርኛ<span class="check">✓</span></button>
          <button type="button" role="menuitemradio" data-lang="hi" aria-checked="false"><span class="flag">🇮🇳</span>हिन्दी<span class="check">✓</span></button>
          <button type="button" role="menuitemradio" data-lang="zh" aria-checked="false"><span class="flag">🇨🇳</span>中文<span class="check">✓</span></button>
          <button type="button" role="menuitemradio" data-lang="ja" aria-checked="false"><span class="flag">🇯🇵</span>日本語<span class="check">✓</span></button>
          <button type="button" role="menuitemradio" data-lang="ko" aria-checked="false"><span class="flag">🇰🇷</span>한국어<span class="check">✓</span></button>
          <button type="button" role="menuitemradio" data-lang="nl" aria-checked="false"><span class="flag">🇳🇱</span>Nederlands<span class="check">✓</span></button>
        </div>
      </div>

      <button type="button" class="menu-btn" id="menuBtn" aria-expanded="false" aria-controls="mainNav">☰ Menu</button>

      <div class="view-controls">
        <button type="button" class="mode-btn" id="modeBtn" aria-pressed="false">🖥 Comme sur ordinateur</button>
        <div class="zoom-bar" aria-label="Taille d'affichage">
          <button type="button" id="zoomOut" aria-label="Réduire">−</button>
          <button type="button" class="zoom-reset" id="zoomReset">100%</button>
          <button type="button" id="zoomIn" aria-label="Agrandir">+</button>
        </div>
      </div>

      <nav id="mainNav" aria-label="Navigation principale">
        <a href="index.html">Accueil</a>
        <a href="medim.html">Qui sommes-nous ?</a>
        <a href="devenir-eclaireur.html">Devenir Éclaireur</a>
        <a href="predications.html">Prédications</a>
        <a href="reconciliation.html">Réconciliation</a>
        <a href="pelerinage.html">Pèlerinage Israël</a>
        <a href="boutique.html">Boutique</a>
        <a href="matsa.html">Recette de la matsa</a>
        <a href="contact.html">Contact</a>
        <a href="don.html" class="don">♥ Faire un don</a>
      </nav>
    </div>
  </header>`;
  const oldHeader = document.querySelector('header');
  if (oldHeader) {
    oldHeader.outerHTML = headerHTML;
  } else {
    document.body.insertAdjacentHTML('afterbegin', headerHTML);
  }

  const topbar = document.getElementById('topbar');
  const menuBtn = document.getElementById('menuBtn');
  const langBtn = document.getElementById('langBtn');
  const langPanel = document.getElementById('langPanel');
  const langCode = document.getElementById('langCode');
  const modeBtn = document.getElementById('modeBtn');
  const zoomWrap = document.getElementById('zoom-wrap');
  const pageZoom = document.getElementById('page-zoom');
  const zoomReset = document.getElementById('zoomReset');

  let scale = 1;

  function layoutZoom() {
    if (!zoomWrap || !pageZoom || !zoomReset) return;
    const desktop = document.documentElement.classList.contains('desktop-mode');
    const baseWidth = desktop ? 1100 : window.innerWidth;
    pageZoom.style.width = baseWidth + 'px';
    pageZoom.style.transform = 'scale(' + scale + ')';
    zoomWrap.style.width = Math.round(baseWidth * scale) + 'px';
    zoomWrap.style.height = Math.round(pageZoom.scrollHeight * scale) + 'px';
    zoomReset.textContent = Math.round(scale * 100) + '%';
  }

  menuBtn.addEventListener('click', () => {
    const open = topbar.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', String(open));
  });

  langBtn.addEventListener('click', () => {
    const open = langPanel.hidden;
    langPanel.hidden = !open;
    langBtn.setAttribute('aria-expanded', String(open));
  });

    langPanel.addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-lang]');
    if (!btn) return;
    const lang = btn.dataset.lang;
    langPanel.querySelectorAll('button').forEach((b) => {
      b.setAttribute('aria-checked', String(b === btn));
    });
    langCode.textContent = lang.toUpperCase();
    langPanel.hidden = true;
    langBtn.setAttribute('aria-expanded', 'false');
    document.documentElement.dir = (lang === 'ar' || lang === 'he') ? 'rtl' : 'ltr';
    const combo = document.querySelector('.goog-te-combo');
    if (combo) {
      combo.value = lang;
      combo.dispatchEvent(new Event('change'));
    }
  });

  modeBtn.addEventListener('click', () => {
    const active = document.documentElement.classList.toggle('desktop-mode');
    modeBtn.setAttribute('aria-pressed', String(active));
    scale = active ? Math.min(1, window.innerWidth / 1100) : 1;
    layoutZoom();
  });

  document.getElementById('zoomIn').addEventListener('click', () => {
    scale = Math.min(2, +(scale + 0.1).toFixed(2));
    layoutZoom();
  });

  document.getElementById('zoomOut').addEventListener('click', () => {
    scale = Math.max(0.5, +(scale - 0.1).toFixed(2));
    layoutZoom();
  });

  zoomReset.addEventListener('click', () => {
    scale = 1;
    layoutZoom();
  });

  window.addEventListener('resize', layoutZoom);
  window.addEventListener('load', layoutZoom);

  let gt = document.getElementById('google_translate_element');
  if (!gt) {
    gt = document.createElement('div');
    gt.id = 'google_translate_element';
  }
  gt.style.display = 'block';
  gt.style.padding = '8px 10px';
  gt.style.borderTop = '1px solid #d9c5a3';
  langPanel.appendChild(gt);

  window.googleTranslateElementInit = function () {
    new google.translate.TranslateElement({
      pageLanguage: 'fr',
      autoDisplay: false
    }, 'google_translate_element');
  };

  if (!document.querySelector('script[src*="translate_a/element.js"]')) {
    const s = document.createElement('script');
    s.src = 'https://google.com';
    document.body.appendChild(s);
  }
})();
