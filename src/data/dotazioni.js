// Catalogo delle dotazioni: le camere contengono solo le chiavi,
// icona ed etichetta si scrivono una volta sola qui.
// Le icone sono tutte tra le 44 caricate in index.html (Guida, Tappa 0 > Icone).
export const dotazioni = {
  'letto-matrimoniale': {
    icona: 'king_bed',
    etichetta: { it: 'Letto matrimoniale', de: 'Doppelbett', en: 'Double bed' },
  },
  'letto-king': {
    icona: 'king_bed',
    etichetta: { it: 'Letto matrimoniale king size', de: 'Kingsize-Bett', en: 'King-size bed' },
  },
  'divano-letto': {
    icona: 'weekend',
    etichetta: { it: 'Divano letto', de: 'Schlafcouch', en: 'Sofa bed' },
  },
  'letto-castello': {
    icona: 'bed',
    etichetta: { it: 'Letto a castello', de: 'Stockbett', en: 'Bunk bed' },
  },
  lettino: {
    icona: 'crib',
    etichetta: {
      it: 'Lettino e scaldabiberon su richiesta',
      de: 'Kinderbett und Flaschenwärmer auf Anfrage',
      en: 'Cot and bottle warmer on request',
    },
  },
  stube: {
    icona: 'fireplace',
    etichetta: {
      it: 'Stube con stufa in maiolica decorativa',
      de: 'Stube mit dekorativem Kachelofen',
      en: 'Stube with a decorative tiled stove',
    },
  },
  balcone: {
    icona: 'balcony',
    etichetta: { it: 'Balcone', de: 'Balkon', en: 'Balcony' },
  },
  'balcone-sud': {
    icona: 'balcony',
    etichetta: { it: 'Balcone esposto a sud', de: 'Südbalkon', en: 'South-facing balcony' },
  },
  doccia: {
    icona: 'shower',
    etichetta: {
      it: 'Bagno con doccia e asciugacapelli',
      de: 'Bad mit Dusche und Haartrockner',
      en: 'Bathroom with shower and hairdryer',
    },
  },
  'doccia-pioggia': {
    icona: 'shower',
    etichetta: { it: 'Doccia a pioggia', de: 'Regendusche', en: 'Rain shower' },
  },
  'vasca-doccia': {
    icona: 'bathtub',
    etichetta: {
      it: 'Bagno con vasca e doccia',
      de: 'Bad mit Badewanne und Dusche',
      en: 'Bathroom with bathtub and shower',
    },
  },
  'vasca-freestanding': {
    icona: 'bathtub',
    etichetta: {
      it: 'Vasca freestanding con vista sul bosco e doccia separata',
      de: 'Freistehende Badewanne mit Waldblick und separate Dusche',
      en: 'Freestanding bathtub with forest view and separate shower',
    },
  },
  accappatoi: {
    icona: 'spa', // nessuna icona dedicata tra le 44: spa è la più vicina
    etichetta: {
      it: 'Accappatoi e ciabatte',
      de: 'Bademäntel und Hausschuhe',
      en: 'Bathrobes and slippers',
    },
  },
  tv: {
    icona: 'tv',
    etichetta: { it: 'TV', de: 'TV', en: 'TV' },
  },
  cassaforte: {
    icona: 'lock',
    etichetta: { it: 'Cassaforte', de: 'Safe', en: 'Safe' },
  },
  minibar: {
    icona: 'kitchen',
    etichetta: { it: 'Minibar', de: 'Minibar', en: 'Minibar' },
  },
  bollitore: {
    icona: 'coffee_maker',
    etichetta: {
      it: 'Bollitore con tè e tisane',
      de: 'Wasserkocher mit Tee',
      en: 'Kettle with tea and herbal teas',
    },
  },
  'macchina-caffe': {
    icona: 'coffee_maker',
    etichetta: {
      it: 'Macchina per caffè a capsule',
      de: 'Kapselkaffeemaschine',
      en: 'Capsule coffee machine',
    },
  },
  wifi: {
    icona: 'wifi',
    etichetta: { it: 'Wi-Fi gratuito', de: 'Kostenloses WLAN', en: 'Free Wi-Fi' },
  },
};
