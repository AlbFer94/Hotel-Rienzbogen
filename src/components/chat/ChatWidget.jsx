import './ChatWidget.css';
import { useState } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { useLocation } from 'react-router';
import ChatPanel from './ChatPanel';

function ChatWidget() {
  const { traduzione, lingua } = useLanguage();
  const { pathname } = useLocation();
  const apiUrl = '/api/chat';

  const [isOpen, setIsOpen] = useState(false);
  const [messaggi, setMessaggi] = useState([]);
  const [isWriting, setIsWriting] = useState(false);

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
    ottieniRisposta(nuovoArray);
  }

  function ottieniRisposta(cronologia) {
    const datiPerApi = {
      lingua,
      pagina: pathname,
      messaggi: cronologia,
    };

    const requestConfig = {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(datiPerApi),
    };

    setIsWriting(true);

    fetch(apiUrl, requestConfig)
      .then(response => {
        if (!response.ok) {
          throw new Error(`Errore del server:${response.status}`);
        }
        return response.json();
      })
      .then(data => {
        const nuovoMessaggio = {
          role: 'assistant',
          content: data.risposta,
        };

        setMessaggi([...cronologia, nuovoMessaggio]);
      })
      .catch(error => console.log('Richiesta fallita:', error.message))
      .finally(() => {
        setIsWriting(false);
      });
  }

  return (
    <div className="chat-widget">
      {isOpen && (
        <ChatPanel
          onClose={closeChat}
          messaggi={messaggi}
          onSend={addMessage}
          inAttesa={isWriting}
        />
      )}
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
