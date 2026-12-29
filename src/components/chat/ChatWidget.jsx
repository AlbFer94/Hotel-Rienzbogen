import './ChatWidget.css';
import { useState } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import ChatPanel from './ChatPanel';

function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const { traduzione } = useLanguage();

  const messaggi = [
    {
      content: 'Ciao come va?',
      role: 'assistant',
    },
    {
      content: 'Tutto bene e tu?',
      role: 'user',
    },
  ];

  function toggle() {
    setIsOpen(!isOpen);
  }

  function closeChat() {
    setIsOpen(false);
  }

  return (
    <div className="chat-widget">
      {isOpen && <ChatPanel onClose={closeChat} messaggi={messaggi} />}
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
