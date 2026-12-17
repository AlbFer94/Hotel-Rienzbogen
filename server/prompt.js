import { camere } from '../src/data/camere.js';
import { dotazioni } from '../src/data/dotazioni.js';

function preparaDati(lingua) {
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
