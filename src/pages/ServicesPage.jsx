import { servizi } from '@/data/servizi';
import { hotel } from '@/data/hotel';
import { traduci } from '@/utils/traduci';
import { useLanguage } from '@/context/LanguageContext';
import FeaturedService from '@/components/services/FeaturedService';
import SectionHeading from '@/components/ui/SectionHeading';
import ServicesList from '@/components/services/ServicesList';

function ServicesPage() {
  const { lingua, traduzione } = useLanguage();
  const serviziIntro = traduci(lingua, 'servizi.intro', {
    skibus: hotel.distanze.skibusMetri,
    impianti: hotel.distanze.impiantiKm,
  });

  const serviziInEvidenza = servizi.filter(element => element.inEvidenza);
  const altriServizi = servizi.filter(element => !element.inEvidenza);

  return (
    <section className="page-section">
      <SectionHeading as="h1" title={traduzione.servizi.titolo} intro={serviziIntro} />
      {serviziInEvidenza.map(element => (
        <FeaturedService key={element.id} servizio={element} />
      ))}
      <SectionHeading as="h2" title={traduzione.servizi.altri} />
      <ServicesList servizi={altriServizi} dettaglio />
    </section>
  );
}

export default ServicesPage;
