import './ChatPanel.css';
import { useLanguage } from '@/context/LanguageContext';
import ChatMessage from './ChatMessage';

function ChatPanel({ onClose, messaggi }) {
  const { traduzione } = useLanguage();

  const messaggiVisibili = [{ content: traduzione.chat.benvenuto, role: 'assistant' }, ...messaggi];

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
      <ul>
        {messaggiVisibili.map((element, index) => (
          <li key={index}>
            <ChatMessage messaggio={element} />
          </li>
        ))}
      </ul>
    </section>
  );
}

export default ChatPanel;
