const zonePied = document.getElementById('footer-commun');
if (zonePied) fetch('/footer.html').then(r => r.ok ? r.text() : '').then(h => { zonePied.innerHTML = h; });
const languesSite = 'fr,ru,en,iw,es,pt,de,it,ar,uk,pl,ro,bg,el,tr,hy,ka,am,hi,zh-CN,ja,ko,nl';
window.googleTranslateElementInit = () => new google.translate.TranslateElement({ pageLanguage: 'fr', includedLanguages: languesSite, autoDisplay: false }, 'google_translate_element');
const scriptTrad = document.createElement('script');
scriptTrad.src = 'https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
document.body.appendChild(scriptTrad);
