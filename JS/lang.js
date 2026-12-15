// Traductions du portfolio : FR / EN / TA.
(() => {
  'use strict';
  const supported = new Set(['fr', 'en', 'ta']);
  const dictionaryBase = new URL('../Lang/JSON/', document.currentScript.src);
  const cache = new Map();
  let current = 'fr';
  let translations = null;
  let revision = 0;

  function savedLanguage() {
    try {
      const lang = localStorage.getItem('lang');
      return supported.has(lang) ? lang : 'fr';
    } catch { return 'fr'; }
  }

  function getDictionary(lang) {
    if (!cache.has(lang)) {
      const promise = fetch(new URL(`${lang}.json`, dictionaryBase))
        .then(response => {
          if (!response.ok) throw new Error(`Impossible de charger ${lang}.json (${response.status})`);
          return response.json();
        })
        .catch(error => { cache.delete(lang); throw error; });
      cache.set(lang, promise);
    }
    return cache.get(lang);
  }

  function applyTranslations() {
    if (!translations) return;
    document.querySelectorAll('[data-i18n]').forEach(element => {
      const value = translations[element.dataset.i18n];
      if (typeof value !== 'string') return;
      // Ne remplace jamais le HTML : conserve les icônes, liens et balises <strong>.
      const node = Array.from(element.childNodes).find(n => n.nodeType === Node.TEXT_NODE && n.nodeValue.trim());
      if (!node) return;
      const old = node.nodeValue;
      const leading = old.match(/^\s*/)[0];
      const trailing = old.match(/\s*$/)[0];
      const next = leading + value + trailing;
      if (old !== next) node.nodeValue = next;
    });
    for (const attr of ['placeholder', 'alt', 'content']) {
      document.querySelectorAll(`[data-i18n-${attr}]`).forEach(element => {
        const value = translations[element.getAttribute(`data-i18n-${attr}`)];
        if (typeof value === 'string') element.setAttribute(attr, value);
      });
    }
    document.documentElement.lang = current;
    document.querySelectorAll('.lang-btn[data-lang]').forEach(button => {
      button.setAttribute('aria-pressed', String(button.dataset.lang === current));
    });
  }

  async function loadLanguage(lang) {
    if (!supported.has(lang)) lang = 'fr';
    const request = ++revision;
    try { localStorage.setItem('lang', lang); } catch { /* stockage indisponible */ }
    try {
      const [fallback, selected] = await Promise.all([getDictionary('fr'), getDictionary(lang)]);
      if (request !== revision) return;
      translations = { ...fallback, ...selected };
      current = lang;
      applyTranslations();
    } catch (error) {
      if (request !== revision) return;
      console.error('Erreur de traduction :', error, 'Utilisez Live Server et vérifiez le dossier Lang/JSON.');
      try { localStorage.setItem('lang', current); } catch { /* stockage indisponible */ }
    }
  }

  // Compatibilité avec menu.js (le menu peut être injecté après le chargement).
  window.loadLanguage = loadLanguage;
  window.applyTranslations = applyTranslations;

  function init() {
    document.addEventListener('click', event => {
      // Le clic sur l'image du drapeau doit fonctionner comme celui sur le bouton.
      const button = event.target instanceof Element ? event.target.closest('.lang-btn[data-lang]') : null;
      if (!button) return;
      event.preventDefault();
      loadLanguage(button.dataset.lang);
    });
    // Traduit aussi les éléments injectés de manière asynchrone (menu et footer).
    const observer = new MutationObserver(records => {
      if (records.some(record => record.addedNodes.length)) applyTranslations();
    });
    observer.observe(document.documentElement, { childList: true, subtree: true });
    loadLanguage(savedLanguage());
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
  else init();
})();
