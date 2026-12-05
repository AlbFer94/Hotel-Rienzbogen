import SectionHeading from '@/components/ui/SectionHeading';
import { useLanguage } from '@/context/LanguageContext';
import { camere } from '@/data/camere';
import { introCamere } from '@/utils/camere';
import { traduci } from '@/utils/traduci';
import { useState } from 'react';
import RoomList from '@/components/rooms/RoomList';
import './RoomsPage.css';

function RoomsPage() {
  const { lingua, traduzione } = useLanguage();

  const [ospiti, setOspiti] = useState(0);

  const camereFiltrate = camere.filter(item => item.ospitiMax >= ospiti);

  const tipologie = traduci(lingua, 'camere.tipologie', {
    numero: camereFiltrate.length,
  });

  const opzioniOspiti = [...new Set(camere.map(camera => camera.ospitiMax))].sort((a, b) => a - b);

  function cambiaOspiti(event) {
    const fieldValue = Number(event.target.value);

    setOspiti(fieldValue);
  }

  return (
    <section className="page-section">
      <SectionHeading as="h1" title={traduzione.camere.titolo} intro={introCamere(lingua)} />
      <div className="room-filter">
        <label className="label" htmlFor="filtro-ospiti">
          {traduzione.camere.selezionaOspiti}
        </label>
        <select
          className="select"
          onChange={cambiaOspiti}
          name="ospiti"
          value={ospiti}
          id="filtro-ospiti"
        >
          <option value="0">{traduzione.camere.tutte}</option>
          {opzioniOspiti.map(numero => (
            <option key={numero} value={numero}>
              {numero}
            </option>
          ))}
        </select>
        <p className="count" aria-live="polite">
          {ospiti ? tipologie : ''}
        </p>
      </div>

      <RoomList camere={camereFiltrate} />
    </section>
  );
}

export default RoomsPage;
