import './ChatPanel.css';
import { useLanguage } from '@/context/LanguageContext';

function ChatPanel({ onClose }) {
  const { traduzione } = useLanguage();

  return (
    <section className="chat-panel" aria-labelledby="chat-title">
      <h2 className="title" id="chat-title">
        {traduzione.chat.apri}
      </h2>
      <button className="close" type="button" aria-label={traduzione.chat.chiudi} onClick={onClose}>
        <span className="material-symbols-outlined" aria-hidden="true">
          close
        </span>
      </button>
    </section>
  );
}

export default ChatPanel;
