import SectionHeading from '@/components/ui/SectionHeading';
import { useLanguage } from '@/context/LanguageContext';
import { hotel } from '@/data/hotel';
import { regole } from '@/data/regole';
import { faq } from '@/data/faq';
import { formattaOra } from '@/utils/formati';
import ContactMap from '@/components/contact/ContactMap';
import FaqList from '@/components/contact/FaqList';
import AvailabilityForm from '@/components/forms/AvailabilityForm';
import './ContactsPage.css';

function ContactsPage() {
  const { lingua, traduzione } = useLanguage();

  return (
    <section className="page-section contacts">
      <SectionHeading as="h1" title={traduzione.nav.contatti} intro={traduzione.contatti.intro} />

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
              <span className="label">{traduzione.contatti.email}</span>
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
                {formattaOra(lingua, regole.reception.da)} –{' '}
                {formattaOra(lingua, regole.reception.a)}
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
      <AvailabilityForm />
      <ContactMap />
      <FaqList faqItems={faq} />
    </section>
  );
}

export default ContactsPage;
