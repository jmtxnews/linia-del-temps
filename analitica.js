// Google Analytics 4, només si l'usuari ho accepta
window.registra = () => {};
if (CONFIG.analitica) {
  const activa = () => {
    const s = document.createElement("script");
    s.async = true;
    s.src = "https://www.googletagmanager.com/gtag/js?id=" + CONFIG.analitica;
    document.head.append(s);
    window.dataLayer = window.dataLayer || [];
    function gtag(){ dataLayer.push(arguments); }
    gtag("js", new Date());
    gtag("config", CONFIG.analitica, {allow_google_signals: false, allow_ad_personalization_signals: false});
    window.registra = (nom, dades) => gtag("event", nom, dades);
  };
  let tria;
  try { tria = localStorage.getItem("galetes"); } catch (e) {}
  if (tria === "si") activa();
  else if (tria !== "no") {
    const d = document.createElement("div");
    d.style.cssText = "position:fixed;bottom:0;left:0;right:0;padding:1rem;background:var(--card);border-top:1px solid var(--suau);text-align:center;z-index:9";
    d.append(CONFIG.avis + " ");
    for (const [text, valor] of [[CONFIG.accepta, "si"], [CONFIG.rebutja, "no"]]) {
      const b = document.createElement("button");
      b.textContent = text;
      b.onclick = () => {
        try { localStorage.setItem("galetes", valor); } catch (e) {}
        if (valor === "si") activa();
        d.remove();
      };
      d.append(b, " ");
    }
    document.body.append(d);
  }
}
