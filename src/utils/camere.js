import { regole } from '@/data/regole';
import { formattaPrezzo } from '@/utils/formati';
import { traduci } from '@/utils/traduci';
import { stagioni } from '@/data/stagioni';

export function introCamere(lingua) {
  const prezzoMezzaPensione = formattaPrezzo(lingua, regole.mezzaPensione);
  const prezziInfo = traduci(lingua, 'camere.prezziInfo', {
    prezzo: prezzoMezzaPensione,
  });
  const fasciaGratuita = regole.cancellazione.find(fascia => fascia.penale === 0);
  const cancellazione = fasciaGratuita
    ? traduci(lingua, 'camere.cancellazione', {
        numero: fasciaGratuita.daGiorni,
      })
    : '';

  return `${prezziInfo} ${cancellazione}`.trim();
}

export function ottieniStagione(meseGiorno) {
  const isAlta = stagioni.alta.some(({ da, a }) =>
    da <= a ? meseGiorno >= da && meseGiorno <= a : meseGiorno >= da || meseGiorno <= a,
  );

  return isAlta ? 'alta' : 'bassa';
}
