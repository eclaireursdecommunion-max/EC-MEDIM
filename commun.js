(function () {
  const zonePied = document.getElementById('footer-commun');
  if (zonePied) {
    fetch('/footer.html')
      .then(r => (r.ok ? r.text() : ''))
      .then(h => { zonePied.innerHTML = h; })
      .catch(() => {});
  }

  const languesSite = 'fr,ru,en,iw,es,pt,de,it,ar,uk,pl,ro,bg,el,tr,hy,ka,am,hi,zh-CN,ja,ko,nl';
  const aliasLang = { he: 'iw', zh: 'zh-CN' };
  const normaliser = code => aliasLang[code] || code || 'fr';

  function majCookie(lang) {
    const domaine = location.hostname.replace(/^www\./, '');
    if (lang === 'fr') {
      document.cookie = 'googtrans=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/';
      document.cookie = `googtrans=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; domain=.${domaine}`;
    } else {
      const val = `/fr/${lang}`;
      document.cookie = `googtrans=${val}; path=/`;
      document.cookie = `googtrans=${val}; path=/; domain=.${domaine}`;
    }
  }

  function majUI(lang, panneau) {
    const code = document.getElementById('langCode');
    if (code) code.textContent = lang === 'iw' ? 'HE' : lang === 'zh-CN' ? 'ZH' : lang.toUpperCase();
    document.documentElement.lang = lang === 'iw' ? 'he' : lang;
    document.documentElement.dir = (lang === 'ar' || lang === 'iw') ? 'rtl' : 'ltr';
    if (panneau) {
      panneau.querySelectorAll('[data-lang]').forEach(b => {
        b.setAttribute('aria-checked', String(normaliser(b.dataset.lang) === lang));
      });
    }
  }

  function traduire(langBrute, panneau) {
    const lang = normaliser(langBrute);
    majCookie(lang);
    majUI(lang, panneau);
    if (lang === 'fr') {
      location.reload();
      return;
    }
    let essais = 0;
    const timer = setInterval(() => {
      const combo = document.querySelector('.goog-te-combo');
      if (combo) {
        combo.value = lang;
        combo.dispatchEvent(new Event('change'));
        clearInterval(timer);
      } else if (++essais > 25) {
        clearInterval(timer);
        location.reload();
      }
    }, 150);
  }

  const ancienBtn = document.getElementById('langBtn');
  const ancienPanel = document.getElementById('langPanel');
  if (ancienBtn && ancienPanel) {
    const langBtn = ancienBtn.cloneNode(true);
    const langPanel = ancienPanel.cloneNode(true);
    ancienBtn.replaceWith(langBtn);
    ancienPanel.replaceWith(langPanel);

    langBtn.addEventListener('click', e => {
      e.stopPropagation();
      const ouvert = !langPanel.hidden;
      langPanel.hidden = ouvert;
      langBtn.setAttribute('aria-expanded', String(!ouvert));
    });

    langPanel.querySelectorAll('[data-lang]').forEach(b => {
      b.addEventListener('click', e => {
        e.stopPropagation();
        langPanel.hidden = true;
        langBtn.setAttribute('aria-expanded', 'false');
        traduire(b.dataset.lang, langPanel);
      });
    });

    document.addEventListener('click', () => {
      langPanel.hidden = true;
      langBtn.setAttribute('aria-expanded', 'false');
    });

    const m = document.cookie.match(/googtrans=\/fr\/([^;]+)/);
    if (m && m[1]) majUI(normaliser(decodeURIComponent(m[1])), langPanel);
  }

  if (!document.getElementById('google_translate_element')) {
    const gt = document.createElement('div');
    gt.id = 'google_translate_element';
    gt.className = 'gt-cache';
    document.body.appendChild(gt);
  }

  window.googleTranslateElementInit = function () {
    new google.translate.TranslateElement(
      { pageLanguage: 'fr', includedLanguages: languesSite, autoDisplay: false },
      'google_translate_element'
    );
  };

  if (!document.getElementById('gt-script-loader')) {
    const s = document.createElement('script');
        const hoteTrad = ['translate', 'google', 'com'].join('.');
    s.src = `https://${hoteTrad}/translate_a/element.js?cb=googleTranslateElementInit`;
  }
})();
  document.addEventListener('click', e => {
    const lien = e.target.closest('a.lien-whatsapp');
    if (!lien) return;
    lien.href = 'https://' + ['wa', 'me'].join('.') + '/2290193773633';
  });
