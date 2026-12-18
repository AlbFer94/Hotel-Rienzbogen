import { camere } from '../src/data/camere.js';
import { servizi } from '../src/data/servizi.js';
import { faq } from '../src/data/faq.js';
import { storia } from '../src/data/storia.js';
import { regole } from '../src/data/regole.js';
import { stagioni } from '../src/data/stagioni.js';
import { hotel } from '../src/data/hotel.js';
import { dotazioni } from '../src/data/dotazioni.js';

function preparaCamere(lingua) {
  return camere.map(camera => ({
    id: camera.id,
    nome: camera.nome[lingua],
    descrizione: camera.descrizione[lingua],
    quantita: camera.quantita,
    ospiti: camera.ospitiMax,
    metriQuadrati: camera.metriQuadri,
    animaliAmmessi: camera.animaliAmmessi,
    prezziInEuro: camera.prezzi,
    dotazioni: camera.dotazioni.map(chiave => dotazioni[chiave]?.etichetta[lingua]),
  }));
}

function preparaServizi(lingua) {
  return servizi.map(servizio => ({
    id: servizio.id,
    nome: servizio.nome[lingua],
    descrizione: servizio.descrizione[lingua],
    costo: servizio.costo[lingua],
    orario: servizio.orario,
  }));
}

function preparaFaq(lingua) {
  return faq.map(item => ({
    id: item.id,
    domanda: item.domanda[lingua],
    risposta: item.risposta[lingua],
  }));
}

function preparaStoria(lingua) {
  return storia.map(item => ({
    anno: item.anno,
    descrizione: item.testo[lingua],
  }));
}

function preparaHotel(lingua) {
  return {
    nome: hotel.nome,
    indirizzo: {
      ...hotel.indirizzo,
      comune: hotel.indirizzo.comune[lingua],
      zona: { valle: hotel.zona.valle[lingua], regione: hotel.zona.regione[lingua] },
    },
    contatti: {
      telefono: hotel.telefono,
      email: hotel.email,
    },
    infoGenerali: {
      camereTotali: hotel.camereTotali,
      proprietari: hotel.titolari,
      indicazioni: {
        distanze: hotel.distanze,
        strada: hotel.comeArrivare.map(voce => ({
          id: voce.id,
          titolo: voce.titolo[lingua],
          testo: voce.testo[lingua],
        })),
      },
    },
  };
}

function preparaDati(lingua) {
  return {
    camere: preparaCamere(lingua),
    servizi: preparaServizi(lingua),
    faq: preparaFaq(lingua),
    storia: preparaStoria(lingua),
    regole,
    stagioni,
    hotel: preparaHotel(lingua),
  };
}

const FRASI_PAGINA = {
  '': "L'ospite è nella homepage del sito",
  services: "L'ospite è nella pagina dei servizi",
  rooms: "L'ospite è nella pagina delle camere e confronta le 4 opzioni disponibili",
  about: "L'ospite è nella pagina About dell'hotel",
  contacts: "L'ospite è nella pagina dei contatti dell'Hotel",
};

const FRASE_DI_RIPIEGO = "L'ospite sta navigando il sito";

function restituisciFrase(lingua, pagina) {
  const [, sezione, id] = pagina.split('/');

  if (sezione === 'rooms' && id) {
    const camera = camere.find(item => item.id === id);
    if (camera) {
      return `L'ospite sta navigando la pagina di dettaglio per ${camera.nome[lingua]}`;
    }
  }
  return FRASI_PAGINA[sezione] ?? FRASE_DI_RIPIEGO;
}
