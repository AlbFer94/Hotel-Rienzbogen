import { storia } from '@/data/storia';
import { useLanguage } from '@/context/LanguageContext';
import SectionHeading from '@/components/ui/SectionHeading';
import { Link } from 'react-router';
import './AboutPage.css';

function AboutPage() {
  const { lingua, traduzione } = useLanguage();

  return (
    <section className="page-section about">
      <SectionHeading as="h1" title={traduzione.nav.about} intro={traduzione.about.intro} />
      <ol className="story">
        {storia.map((tappa, index) => (
          <li key={index} className="step">
            <div className="media">
              <img
                className="photo"
                src={tappa.foto.src}
                alt={tappa.foto.alt[lingua]}
                width={1200}
                height={675}
              />
            </div>
            <div className="body">
              <SectionHeading
                eyebrow={tappa.anno}
                title={tappa.titolo[lingua]}
                intro={tappa.testo[lingua]}
              />
            </div>
          </li>
        ))}
      </ol>
      <div className="actions">
        <Link to="/rooms" className="btn-cta">
          {traduzione.cta.scopriCamere}
        </Link>
        <Link to="/contacts#richiesta" className="btn-cta">
          {traduzione.cta.richiediDisponibilita}
        </Link>
      </div>
    </section>
  );
}

export default AboutPage;
