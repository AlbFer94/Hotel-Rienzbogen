import './ChatWidget.css';
import { useState, useRef } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { useLocation } from 'react-router';
import ChatPanel from './ChatPanel';

function ChatWidget() {
  const { traduzione, lingua } = useLanguage();
  const { pathname } = useLocation();
  const apiUrl = '/api/chat';
  const toggleRef = useRef(null);

  function closeChat() {
    setIsOpen(false);
    toggleRef.current?.focus();
  }

  const [isOpen, setIsOpen] = useState(false);
  const [messaggi, setMessaggi] = useState([]);
  const [isWriting, setIsWriting] = useState(false);
  const [errore, setErrore] = useState(null);

  function toggle() {
    setIsOpen(!isOpen);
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
      messaggi: cronologia.slice(-19), // il server accetta al massimo 20 messaggi
    };

    const requestConfig = {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(datiPerApi),
    };

    setIsWriting(true);
    setErrore(null);

    fetch(apiUrl, requestConfig)
      .then(response => {
        if (!response.ok) {
          if (response.status === 429) {
            throw new Error('limite');
          }
          return response.json().then(data => {
            throw new Error(data.errore);
          });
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
      .catch(error => {
        console.log('Richiesta fallita:', error.message);

        let errorCode;

        if (error.message === 'permanente') {
          errorCode = 'permanente';
        } else if (error.message === 'moderazione') {
          errorCode = 'moderazione';
        } else if (error.message === 'limite') {
          errorCode = 'limite';
        } else {
          errorCode = 'temporaneo';
        }

        setErrore(errorCode);
      })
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
          codiceErrore={errore}
        />
      )}
      <button
        ref={toggleRef}
        type="button"
        onClick={toggle}
        className="toggle"
        aria-label={isOpen ? traduzione.chat.chiudi : traduzione.chat.apri}
        aria-expanded={isOpen}
      >
        <span className="material-symbols-outlined icon" aria-hidden="true">
          {isOpen ? 'close' : 'chat_bubble'}
        </span>
        {!isOpen && (
          <span className="material-symbols-outlined spark" aria-hidden="true">
            auto_awesome
          </span>
        )}
      </button>
    </div>
  );
}

export default ChatWidget;
