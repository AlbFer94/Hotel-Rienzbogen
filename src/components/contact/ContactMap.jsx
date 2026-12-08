import { useLanguage } from '@/context/LanguageContext';
import { hotel } from '@/data/hotel';
import { traduci } from '@/utils/traduci';
import './ContactMap.css';

function ContactMap() {
  const { lingua } = useLanguage();
  const { lat, lon } = hotel.mappa;

  const delta = 0.02;
  const west = lon - delta;
  const south = lat - delta;
  const east = lon + delta;
  const north = lat + delta;
  const bbox = [west, south, east, north].map(coord => coord.toFixed(4)).join(',');

  const src = `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik`;
  const title = traduci(lingua, 'contatti.mappa', {
    comune: hotel.indirizzo.comune[lingua],
  });

  return (
    <div className="contact-map">
      <iframe
        className="frame"
        title={title}
        src={src}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
    </div>
  );
}

export default ContactMap;
