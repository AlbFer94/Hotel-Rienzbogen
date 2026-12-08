import SectionHeading from '@/components/ui/SectionHeading';
import { useLanguage } from '@/context/LanguageContext';
import { hotel } from '@/data/hotel';
import { regole } from '@/data/regole';
import { formattaOra } from '@/utils/formati';
import './ContactsPage.css';

function ContactsPage() {
  const { lingua, traduzione } = useLanguage();

  return (
    <section className="page-section contacts">
      <SectionHeading
        as="h1"
        title={traduzione.footer.contatti}
        intro={traduzione.contatti.intro}
      />

      <div className="main">
        <address className="box">
          <ul className="info">
            <li className="info-item">
              <span className="material-symbols-outlined icon" aria-hidden="true">
                location_on
              </span>
              <span className="label">{traduzione.contatti.indirizzo}</span>
              <span className="value">{`${hotel.indirizzo.via}, ${hotel.indirizzo.cap}, ${hotel.indirizzo.comune[lingua]} ${hotel.indirizzo.provincia}`}</span>
            </li>
            <li className="info-item">
              <span className="material-symbols-outlined icon" aria-hidden="true">
                call
              </span>
              <span className="label">{traduzione.contatti.telefono}</span>
              <a className="value" href={`tel:${hotel.telefono.replace(/\s+/g, '')}`}>
                {hotel.telefono}
              </a>
            </li>
            <li className="info-item">
              <span className="material-symbols-outlined icon" aria-hidden="true">
                mail
              </span>
              <span className="label">Email</span>
              <a className="value" href={`mailto:${hotel.email}`}>
                {hotel.email}
              </a>
            </li>
            <li className="info-item">
              <span className="material-symbols-outlined icon" aria-hidden="true">
                schedule
              </span>
              <span className="label">{traduzione.regole.reception}</span>
              <span className="value">
                {traduzione.regole.checkIn}: {formattaOra(lingua, regole.checkIn.da)} –{' '}
                {formattaOra(lingua, regole.checkIn.a)}
                <br />
                {traduzione.regole.checkOut}: {formattaOra(lingua, regole.checkOut)}
              </span>
            </li>
          </ul>
        </address>

        <section className="directions">
          <h2 className="section-title">{traduzione.contatti.comeArrivare}</h2>
          <ul className="routes">
            {hotel.comeArrivare.map(item => (
              <li className="route" key={item.id}>
                <span className="material-symbols-outlined icon" aria-hidden="true">
                  {item.icona}
                </span>
                <div className="body">
                  <h3 className="name">{item.titolo[lingua]}</h3>
                  <p className="text">{item.testo[lingua]}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </section>
  );
}

export default ContactsPage;
