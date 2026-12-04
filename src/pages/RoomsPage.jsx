import SectionHeading from '@/components/ui/SectionHeading';
import { useLanguage } from '@/context/LanguageContext';
import { camere } from '@/data/camere';
import { regole } from '@/data/regole';
import { traduci } from '@/utils/traduci';
import { formattaPrezzo } from '@/utils/formati';
import { useState } from 'react';
import RoomList from '@/components/rooms/RoomList';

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

  const [ospiti, setOspiti] = useState('');

  function manageOption(event) {
    const fieldValue = Number(event.target.value);

    setOspiti(fieldValue);
  }

  const arrayFiltrato = camere.filter(item => item.ospitiMax >= ospiti);

  return (
    <>
      <SectionHeading
        as="h1"
        eyebrow={tipologie}
        title={traduzione.camere.titolo}
        intro={`${prezziInfo} ${cancellazione}`.trim()}
      />

      <div className="selezione-ospiti">
        <label htmlFor="filtro-ospiti">{traduzione.camere.selezionaOspiti}</label>
        <select onChange={manageOption} name="ospiti" value={ospiti}>
          <option value="">Nessuno</option>
          <option value="2">2</option>
          <option value="3">3</option>
          <option value="4">4</option>
        </select>
      </div>

      <RoomList camere={ospiti ? arrayFiltrato : camere} />
    </>
  );
}

export default RoomsPage;
