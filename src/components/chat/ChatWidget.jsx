import './ChatWidget.css';
import { useState } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import ChatPanel from './ChatPanel';

function ChatWidget() {
  const { traduzione } = useLanguage();

  const [isOpen, setIsOpen] = useState(false);
  const [messaggi, setMessaggi] = useState([
    {
      content: 'Ciao come va?',
      role: 'assistant',
    },
    {
      content: 'Tutto bene e tu?',
      role: 'user',
    },
  ]);

  function toggle() {
    setIsOpen(!isOpen);
  }

  function closeChat() {
    setIsOpen(false);
  }

  function addMessage(text) {
    const nuovoArray = [
      ...messaggi,
      {
        role: 'user',
        content: text,
      },
    ];

    setMessaggi(nuovoArray);
  }

  return (
    <div className="chat-widget">
      {isOpen && <ChatPanel onClose={closeChat} messaggi={messaggi} onSend={addMessage} />}
      <button
        type="button"
        onClick={toggle}
        className="toggle"
        aria-label={isOpen ? traduzione.chat.chiudi : traduzione.chat.apri}
        aria-expanded={isOpen}
      >
        <span className="material-symbols-outlined icon" aria-hidden="true">
          chat_bubble
        </span>
      </button>
    </div>
  );
}

export default ChatWidget;
