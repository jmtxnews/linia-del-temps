// TEXTOS: canvia el que va entre cometes
const CONFIG = {
  // Text de la pestanya del navegador
  pestanya: "Abans o després?",
  // Favicon: un emoji o el nom d’una imatge pujada al repositori ("favicon.png")
  favicon: "⏳",
  // Capçalera i peu: admeten HTML (enllaços, imatges). Deixa "" per a amagar-los.
  capcalera: "",
  peu: "Fet per a l’aula",
  titol: "Abans o després?",
  subtitol: "Ordena els fets en la línia del temps",
  apartatTipus: "Com vols jugar?",
  apartatModalitat: "Tria una modalitat",
  apartatNivell: "Nivell de dificultat",
  boto: "Comença la partida",
  tornar: "Canvia la partida",
  tipus: [
    {id:"lliure", nom:"Joc lliure", text:"Fets de tot tipus"},
    {id:"diari", nom:"Preguntes diàries", text:"Un repte nou cada dia"},
    {id:"modalitat", nom:"Modalitats", text:"Tu tries el tema"}
  ],
  modalitats: [
    {id:"historia", nom:"Història"},
    {id:"art", nom:"Art"},
    {id:"invents", nom:"Invents"},
    {id:"musica", nom:"Música"},
    {id:"cinema", nom:"Cinema"},
    {id:"esport", nom:"Esport"}
  ],
  nivells: [
    {id:"facil", nom:"Fàcil"},
    {id:"mitja", nom:"Mitjà"},
    {id:"dificil", nom:"Difícil"}
  ]
};

// Pinta la capçalera i el peu en totes les pàgines
for (const [etiqueta, html, on] of [["header", CONFIG.capcalera, "prepend"], ["footer", CONFIG.peu, "append"]]) {
  if (!html) continue;
  const e = document.createElement(etiqueta);
  e.innerHTML = html;
  document.body[on](e);
}

// Pestanya i favicon
addEventListener("DOMContentLoaded", () => {
  document.title = CONFIG.pestanya;
  const l = document.createElement("link");
  l.rel = "icon";
  l.href = /\.(png|svg|ico|jpg)$/i.test(CONFIG.favicon) ? CONFIG.favicon
    : "data:image/svg+xml," + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><text y=".9em" font-size="90">${CONFIG.favicon}</text></svg>`);
  document.head.append(l);
});
