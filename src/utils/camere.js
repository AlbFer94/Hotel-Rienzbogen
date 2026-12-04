import { regole } from '@/data/regole';
import { formattaPrezzo } from '@/utils/formati';
import { traduci } from '@/utils/traduci';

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
