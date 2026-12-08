import './FaqList.css';
import { useLanguage } from '@/context/LanguageContext';

function FaqList({ faqItems }) {
  const { lingua, traduzione } = useLanguage();
  return (
    <section className="faq-list">
      <h2 className="title">{traduzione.contatti.faq}</h2>
      {faqItems.map(element => (
        <details key={element.id} className="item">
          <summary className="question">
            <span>{element.domanda[lingua]}</span>
            <span className="material-symbols-outlined icon" aria-hidden="true">
              expand_more
            </span>
          </summary>
          <p className="answer">{element.risposta[lingua]}</p>
        </details>
      ))}
    </section>
  );
}

export default FaqList;
