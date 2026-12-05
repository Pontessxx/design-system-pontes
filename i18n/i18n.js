/* =============================================================
   Pontes — troca de idioma (pt-BR ⇄ en-US) sem recarregar a página
   - Idioma inicial: escolha salva → idioma do navegador → pt-BR
   - Traduz textos, aria-label, placeholder e title
   - Um MutationObserver traduz também o que o JS cria depois
     (gráficos, tooltips, toasts, calendário)
   - Datas e dinheiro seguem o idioma: "05 dez" → "Dec 05",
     "R$ 1.290,00" → "R$1,290.00"
   No React, o equivalente é react-i18next / next-intl com
   arquivos de mensagens (pt-BR.json, en-US.json).
   ============================================================= */
(function () {
  const DICT = window.PONTES_EN || {};
  const PHRASES = window.PONTES_EN_PHRASES || [];
  const REV = {};
  Object.keys(DICT).forEach(k => { REV[DICT[k]] = k; });

  const M_PT = ["jan","fev","mar","abr","mai","jun","jul","ago","set","out","nov","dez"];
  const M_EN = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  const L_PT = ["janeiro","fevereiro","março","abril","maio","junho","julho","agosto","setembro","outubro","novembro","dezembro"];
  const L_EN = ["January","February","March","April","May","June","July","August","September","October","November","December"];
  const reDay = new RegExp(`\\b(\\d{1,2}) (${M_PT.join("|")})\\b`, "g");
  const reLong = new RegExp(`(^|[^\\p{L}])(${L_PT.join("|")})(?![\\p{L}])`, "giu");
  const reMon = new RegExp(`\\b(${M_PT.join("|")})\\b`, "g");
  const ATTRS = ["aria-label", "placeholder", "title"];
  const SKIP = "script, style, code, [data-no-i18n]";

  const norm = s => s.replace(/\s+/g, " ").trim();
  const origText = new WeakMap();
  const origAttr = new WeakMap();
  let lang = "pt-BR";
  const TITLE = document.title;

  function toEn(key) {
    if (DICT[key] !== undefined) return DICT[key];
    let out = key;
    out = out.replace(/R\$\s?(\d{1,3}(?:\.\d{3})+(?:,\d+)?|\d+(?:,\d+)?)/g,
      (m, n) => "R$" + n.replace(/\./g, "#").replace(",", ".").replace(/#/g, ","));
    out = out.replace(/([+−-]?\d+),(\d+)%/g, "$1.$2%");
    out = out.replace(/(\d+),(\d)k\b/g, "$1.$2k");
    out = out.replace(reDay, (m, d, mo) => `${M_EN[M_PT.indexOf(mo)]} ${d}`);
    out = out.replace(reLong, (m, pre, mo) => pre + L_EN[L_PT.indexOf(mo.toLowerCase())]);
    out = out.replace(reMon, mo => M_EN[M_PT.indexOf(mo)]);
    PHRASES.forEach(([re, rep]) => { out = out.replace(re, rep); });
    return out;
  }
  function translate(str) {
    const key = norm(str);
    if (!key) return str;
    const out = toEn(key);
    if (out === key) return str;
    return str.match(/^\s*/)[0] + out + str.match(/\s*$/)[0];
  }
  // Guarda sempre o texto em português (mesmo se o JS copiou um texto já traduzido)
  function ptOf(str) {
    const key = norm(str);
    return REV[key] !== undefined ? str.replace(key, REV[key]) : str;
  }

  function applyText(node) {
    if (!node.parentElement || node.parentElement.closest(SKIP)) return;
    if (!origText.has(node)) origText.set(node, ptOf(node.nodeValue));
    const pt = origText.get(node);
    const next = lang === "en-US" ? translate(pt) : pt;
    if (node.nodeValue !== next) node.nodeValue = next;
  }
  function applyAttrs(el) {
    if (el.closest(SKIP)) return;
    let store = origAttr.get(el);
    ATTRS.forEach(a => {
      if (!el.hasAttribute(a)) return;
      if (!store) { store = {}; origAttr.set(el, store); }
      if (!(a in store)) store[a] = ptOf(el.getAttribute(a));
      const next = lang === "en-US" ? translate(store[a]) : store[a];
      if (el.getAttribute(a) !== next) el.setAttribute(a, next);
    });
  }
  function walk(root) {
    if (root.nodeType === 3) return applyText(root);
    if (root.nodeType !== 1) return;
    applyAttrs(root);
    root.querySelectorAll("[aria-label], [placeholder], [title]").forEach(applyAttrs);
    const tw = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    let n; while ((n = tw.nextNode())) applyText(n);
  }

  function setLang(next) {
    lang = next === "en-US" ? "en-US" : "pt-BR";
    document.documentElement.lang = lang;
    localStorage.setItem("pontes-lang", lang);
    walk(document.body);
    document.title = lang === "en-US" ? translate(TITLE) : TITLE;
    document.querySelectorAll("[data-lang]").forEach(b => b.setAttribute("aria-checked", b.dataset.lang === lang));
    document.querySelectorAll(".lang-code").forEach(c => { c.textContent = lang === "en-US" ? "EN" : "PT"; });
    document.dispatchEvent(new CustomEvent("pontes:lang", { detail: lang }));
  }

  new MutationObserver(muts => {
    if (lang !== "en-US") return;
    muts.forEach(m => m.addedNodes.forEach(walk));
  }).observe(document.body, { childList: true, subtree: true });

  document.querySelectorAll("[data-lang]").forEach(b => b.addEventListener("click", () => setLang(b.dataset.lang)));

  const saved = localStorage.getItem("pontes-lang");
  setLang(saved || ((navigator.language || "pt").toLowerCase().startsWith("pt") ? "pt-BR" : "en-US"));
  window.PontesI18n = { setLang, get lang() { return lang; } };
})();
