/* =====================================================================
   DATI DELLA LISTA NOZZE – l'unico file da cambiare per ogni coppia
   (lo usano sia la lista per gli invitati sia la pagina degli sposi)
   ---------------------------------------------------------------------
   - cartella: il nome della cartella della coppia su GitHub.
     Sul sito vero la pagina lo prende da sola dall'indirizzo;
     questo valore serve solo come riserva.
   - codice di ogni regalo: solo lettere minuscole, numeri e trattini,
     NON si cambia dopo che la lista è stata mandata agli invitati
     (le scelte su Firebase sono salvate con quel codice).
   - dove: "negozio" (si compra al negozio) oppure "iban" (bonifico).
   - nome_en, nota_en: gli stessi testi in inglese (per gli invitati stranieri).
   - quote: se c'è, il regalo è diviso in tante quote (es. viaggio).
   ===================================================================== */
window.LISTA = {
  cartella: "fabrizio-e-raffaella",
  sposi: "Fabrizio e Raffaella",
  data: "17 ottobre 2009",
  data_en: "17 October 2009",
  sposi_en: "Fabrizio and Raffaella",
  demo: true, /* true = mostra le scritte "di esempio"; per una coppia vera: false */

  negozio: {
    nome: "Casa & Tavola",
    descrizione: "Articoli per la casa e liste nozze",
    descrizione_en: "Homeware and wedding lists",
    indirizzo: "Via del Porto 12, San Teodoro (SS)",
    mappe: "https://www.google.com/maps/search/?api=1&query=San+Teodoro+SS",
    sito: "",      /* es. "https://www.negozio.it" – vuoto = niente pulsante */
    telefono: "",  /* es. "+39 0784 000000" – vuoto = niente pulsante */
    frase: "Al negozio basta dire: lista di nozze di Fabrizio e Raffaella.",
    frase_en: "At the shop, just say: wedding list of Fabrizio and Raffaella."
  },

  iban: "IT00 X000 0000 0000 0000 0000 000",
  intestatario: "Fabrizio e Raffaella",

  regali: [
    { codice: "servizio-piatti", nome_en: "Dinner set for 12", nota_en: "White porcelain with a gold rim", nome: "Servizio di piatti per 12", nota: "Porcellana bianca con filo oro", prezzo: "circa 320 €", icona: "piatti", dove: "negozio" },
    { codice: "bicchieri", nome_en: "Crystal glasses", nota_en: "Water, wine and flutes for 12",       nome: "Bicchieri di cristallo",    nota: "Acqua, vino e flûte per 12", prezzo: "circa 150 €", icona: "bicchieri", dove: "negozio" },
    { codice: "posate", nome_en: "Cutlery for 12", nota_en: "Brushed steel, 72 pieces",          nome: "Posate per 12",             nota: "Acciaio satinato, 72 pezzi", prezzo: "circa 180 €", icona: "posate", dove: "negozio" },
    { codice: "pentole", nome_en: "Cookware set", nota_en: "Stainless steel, 10 pieces",         nome: "Batteria di pentole",       nota: "Acciaio, 10 pezzi", prezzo: "circa 290 €", icona: "pentola", dove: "negozio" },
    { codice: "macchina-caffe", nome_en: "Coffee machine", nota_en: "Espresso and cappuccino",  nome: "Macchina del caffè",        nota: "Espresso e cappuccino", prezzo: "circa 250 €", icona: "caffe", dove: "negozio" },
    { codice: "robot-cucina", nome_en: "Stand mixer", nota_en: "Kitchen stand mixer",    nome: "Robot da cucina",           nota: "Impastatrice planetaria", prezzo: "circa 450 €", icona: "robot", dove: "negozio" },
    { codice: "tovaglia", nome_en: "Linen tablecloth", nota_en: "With 12 embroidered napkins",        nome: "Tovaglia di lino",          nota: "Con 12 tovaglioli ricamati", prezzo: "circa 120 €", icona: "tovaglia", dove: "negozio" },
    { codice: "lenzuola", nome_en: "Linen bed set", nota_en: "Double, ivory colour",        nome: "Completo letto in lino",    nota: "Matrimoniale, color avorio", prezzo: "circa 200 €", icona: "letto", dove: "negozio" },
    { codice: "aspirapolvere", nome_en: "Cordless vacuum cleaner", nota_en: "Light, for the whole house",   nome: "Aspirapolvere senza fili",  nota: "Leggero, per tutta la casa", prezzo: "circa 350 €", icona: "aspira", dove: "negozio" },
    { codice: "barca", nome_en: "Boat trip", nota_en: "A day on a boat during the honeymoon",           nome: "Gita in barca",             nota: "Una giornata in barca durante il viaggio", prezzo: "200 €", icona: "barca", dove: "iban" },
    { codice: "viaggio", nome_en: "Honeymoon", nota_en: "Contribute with a share",         nome: "Viaggio di nozze",          nota: "Contribuisci con una quota", prezzo: "100 € a quota", icona: "aereo", dove: "iban", quote: 10 }
  ],

  /* codici di collegamento a Firebase (non segreti: la protezione la fanno le regole) */
  firebase: {
    apiKey: "AIzaSyAsHjtL13HiTAmq0ADmncCzHcQfZpvuv6s",
    authDomain: "partecipazioni-digitali-sposi.firebaseapp.com",
    projectId: "partecipazioni-digitali-sposi",
    storageBucket: "partecipazioni-digitali-sposi.firebasestorage.app",
    messagingSenderId: "936666532873",
    appId: "1:936666532873:web:b55acf3abde52606797cd8"
  }
};

/* la cartella vera si prende dall'indirizzo della pagina
   (https://partecipazioni-digitali.github.io/NOME-CARTELLA/lista/) */
(function(){
  if (/\.github\.io$/.test(location.hostname)) {
    var p = location.pathname.split("/").filter(Boolean)[0];
    if (p && /^[a-z0-9-]+$/.test(p)) window.LISTA.cartella = p;
  }
  /* ogni quota diventa un codice a sé: viaggio-1, viaggio-2, … */
  window.LISTA.codiciDi = function(r){
    if (!r.quote) return [r.codice];
    var a = []; for (var i = 1; i <= r.quote; i++) a.push(r.codice + "-" + i); return a;
  };
  /* icone disegnate (stile delle linee oro della partecipazione) */
  window.LISTA.icone = {
    piatti:   '<circle cx="24" cy="24" r="16"/><circle cx="24" cy="24" r="10"/><path d="M5 12v10M8 12v10M5 17h3M6.5 22v14M43 12c-3 2-3 8 0 10v14"/>',
    bicchieri:'<path d="M12 8h10l-1 9a4 4 0 0 1-8 0zM17 21v15M12 36h10M28 12h9l-1 7a3.5 3.5 0 0 1-7 0zM32.5 22.5v13.5M28.5 36h8"/>',
    posate:   '<path d="M14 6v12a4 4 0 0 0 8 0V6M18 6v36M30 6c5 4 5 14 0 18v18M38 6v36M36 6v10a2 2 0 0 0 4 0V6"/>',
    pentola:  '<path d="M9 18h30v16a6 6 0 0 1-6 6H15a6 6 0 0 1-6-6zM4 22h5M39 22h5M12 18c2-5 22-5 24 0M22 10h4"/>',
    caffe:    '<path d="M12 6h24v8H12zM14 14v24h20V14M20 22h8v6a4 4 0 0 1-8 0zM28 24h2a2 2 0 0 1 0 4h-2M10 38h28v4H10z"/>',
    robot:    '<path d="M10 40h28l-3-10H13zM14 30V12a6 6 0 0 1 6-6h10v8H20v16M24 30a6 6 0 0 0 6-6v-4h-12v4a6 6 0 0 0 6 6"/>',
    tovaglia: '<path d="M6 14h36v8c-4 0-4 4-8 4s-4-4-8-4-4 4-8 4-4-4-8-4-4 4-4 4zM10 26v14M38 26v14M24 30v6"/>',
    letto:    '<path d="M4 36V14M44 36V24M4 28h40M4 24h40M10 24v-6a3 3 0 0 1 3-3h7a3 3 0 0 1 3 3v6M4 36h40"/>',
    aspira:   '<path d="M30 6l-8 28M18 34h12a4 4 0 0 1 4 4v2H14v-2a4 4 0 0 1 4-4zM27 6h8"/><circle cx="18" cy="42" r="1.6"/><circle cx="30" cy="42" r="1.6"/>',
    barca:    '<path d="M6 32h36l-5 8H11zM24 32V6l12 22H24M24 10L14 28h10M4 44c4 0 4-2 8-2s4 2 8 2 4-2 8-2 4 2 8 2 4-2 8-2"/>',
    aereo:    '<path d="M44 10c-2-2-5-1-7 1L28 20 10 14l-4 4 14 8-7 7-6-1-3 3 8 4 4 8 3-3-1-6 7-7 8 14 4-4-6-18 9-9c2-2 3-5 1-7z"/>'
  };
})();
