import SectionHeading from '@/components/ui/SectionHeading';
import { useLanguage } from '@/context/LanguageContext';
import { camere } from '@/data/camere';
import { regole } from '@/data/regole';
import { traduci } from '@/utils/traduci';
import { formattaPrezzo } from '@/utils/formati';

function RoomsPage() {
  const { lingua, traduzione } = useLanguage();

  const tipologie = traduci(lingua, 'camere.tipologie', {
    numero: camere.length,
  });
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

  return (
    <>
      <SectionHeading
        as="h1"
        eyebrow={tipologie}
        title={traduzione.camere.titolo}
        intro={`${prezziInfo} ${cancellazione}`.trim()}
      />
    </>
  );
}

export default RoomsPage;
