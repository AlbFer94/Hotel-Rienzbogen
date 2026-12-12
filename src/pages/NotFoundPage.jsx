import SectionHeading from '@/components/ui/SectionHeading';
import { useLanguage } from '@/context/LanguageContext';
import { Link } from 'react-router';

function NotFoundPage() {
  const { traduzione } = useLanguage();
  return (
    <section className="page-section">
      <SectionHeading
        as="h1"
        title={traduzione.notFound.titolo}
        intro={traduzione.notFound.testo}
      />
      <Link to="/" className="btn-cta">
        {traduzione.notFound.cta}
      </Link>
    </section>
  );
}

export default NotFoundPage;
