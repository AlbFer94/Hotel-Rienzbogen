// La storia dell'hotel e della famiglia, per la pagina /about e per l'assistente.
// Dal concept: titolari (Martina e Lukas), seconda generazione, 24 camere,
// cirmolo e prodotti dei masi. Anni inventati e decisi il 08/12/2026;
// anno è null dove la tappa non ha una data (il presente).
export const storia = [
  {
    anno: 1974,
    titolo: { it: 'Gli inizi', de: 'Die Anfänge', en: 'The beginning' },
    testo: {
      it: "Il Rienzbogen nasce come piccola pensione di famiglia vicino all'ansa della Rienza, da cui prende il nome. Poche camere, una colazione con i prodotti dei masi vicini e la porta sempre aperta per chi passava in valle.",
      de: 'Das Rienzbogen beginnt als kleine Familienpension nahe dem Rienzbogen, nach dem es benannt ist. Wenige Zimmer, ein Frühstück mit Produkten der umliegenden Höfe und eine offene Tür für alle, die durchs Tal kamen.',
      en: 'The Rienzbogen began as a small family guesthouse near the bend of the River Rienz, which gives it its name. A few rooms, a breakfast of produce from nearby farms and an open door for anyone passing through the valley.',
    },
    foto: {
      src: '/img/storia/a1-inizi.webp',
      alt: {
        it: 'La piccola pensione di famiglia nel 1974: casa in legno e muratura con gerani, orto e la strada della valle',
        de: 'Die kleine Familienpension im Jahr 1974: Haus aus Holz und Mauerwerk mit Geranien, Gemüsegarten und der Talstraße',
        en: 'The small family guesthouse in 1974: a wood and stone house with geraniums, a vegetable garden and the valley road',
      },
    },
  },
  {
    anno: 2009,
    titolo: {
      it: 'La seconda generazione',
      de: 'Die zweite Generation',
      en: 'The second generation',
    },
    testo: {
      it: "Oggi l'hotel è guidato da Martina e Lukas, la seconda generazione della famiglia. Hanno portato le camere a 24, rinnovandole con il legno di cirmolo, e hanno aggiunto l'area wellness con la bio-sauna.",
      de: 'Heute führen Martina und Lukas das Hotel, die zweite Generation der Familie. Sie haben auf 24 Zimmer erweitert, sie mit Zirbenholz erneuert und den Wellnessbereich mit Zirben-Biosauna hinzugefügt.',
      en: 'Today the hotel is run by Martina and Lukas, the second generation of the family. They have grown it to 24 rooms, renovated them in Swiss stone pine and added the wellness area with its bio-sauna.',
    },
    foto: {
      src: '/img/storia/a2-generazione.webp',
      alt: {
        it: "Il cantiere del 2009: la pensione ampliata a quattro piani tra i ponteggi, con il guscio dell'ala wellness",
        de: 'Die Baustelle 2009: die auf vier Stockwerke erweiterte Pension im Gerüst, mit dem Rohbau des Wellnessbereichs',
        en: 'The 2009 building site: the guesthouse enlarged to four storeys behind scaffolding, with the shell of the wellness wing',
      },
    },
  },
  {
    anno: null,
    titolo: { it: 'Come siamo oggi', de: 'Wie wir heute sind', en: 'Who we are today' },
    testo: {
      it: 'Siamo rimasti un hotel a conduzione familiare: di giorno vi consigliamo piste e sentieri, la sera vi aspettano silenzio, una sauna calda e una cucina sudtirolese senza fronzoli.',
      de: 'Wir sind ein Familienbetrieb geblieben: Tagsüber empfehlen wir Ihnen Pisten und Wege, abends warten Ruhe, eine warme Sauna und ehrliche Südtiroler Küche auf Sie.',
      en: 'We are still a family-run hotel: by day we suggest slopes and trails, and in the evening you will find quiet, a warm sauna and honest South Tyrolean cooking.',
    },
    foto: {
      src: '/img/storia/a3-oggi.webp',
      alt: {
        it: "Martina e Lukas, i titolari, sulla terrazza dell'hotel",
        de: 'Martina und Lukas, die Gastgeber, auf der Hotelterrasse',
        en: 'Martina and Lukas, the owners, on the hotel terrace',
      },
    },
  },
];
