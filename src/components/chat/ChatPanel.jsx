import './ChatPanel.css';
import { useLanguage } from '@/context/LanguageContext';
import ChatAvatar from './ChatAvatar';
import ChatMessage from './ChatMessage';
import TypingBubble from './TypingBubble';
import { useState, useRef, useEffect } from 'react';

function ChatPanel({ onClose, messaggi, onSend, inAttesa, codiceErrore }) {
  const { traduzione } = useLanguage();
  const messaggiRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    const lista = messaggiRef.current;
    if (lista) {
      lista.scrollTo({
        top: lista.scrollHeight,
        behavior: 'smooth',
      });
    }
  }, [messaggi, inAttesa, codiceErrore]);

  // Focus sull'input appena si apre il pannello
  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  // Chiusura con il tasto Esc
  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        onClose();
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  const messaggiVisibili = [{ content: traduzione.chat.benvenuto, role: 'assistant' }, ...messaggi];
  const [testo, setTesto] = useState('');

  function handleChange(event) {
    const nuovoTesto = event.target.value;

    setTesto(nuovoTesto);
  }

  function handleSubmit(event) {
    event.preventDefault();

    const inputText = testo.trim();

    if (inputText === '' || inAttesa) {
      return;
    }

    onSend(inputText);
    setTesto('');

    // Su touch/mobile toglie il focus dopo l'invio per chiudere la tastiera virtuale
    if (window.matchMedia('(pointer: coarse)').matches) {
      inputRef.current?.blur();
    } else {
      inputRef.current?.focus();
    }
  }

  return (
    <section className="chat-panel" aria-labelledby="chat-title">
      <div className="header">
        <ChatAvatar />
        <div>
          <h2 className="title" id="chat-title">
            {traduzione.chat.titolo}
          </h2>
          <p className="subtitle">{traduzione.chat.sottotitolo}</p>
        </div>
      </div>
      <button className="close" type="button" aria-label={traduzione.chat.chiudi} onClick={onClose}>
        <span className="material-symbols-outlined" aria-hidden="true">
          close
        </span>
      </button>
      <ul className="messages" ref={messaggiRef}>
        {messaggiVisibili.map((element, index) => (
          <li key={index}>
            <ChatMessage messaggio={element} />
          </li>
        ))}
        {inAttesa && (
          <li>
            <TypingBubble />
          </li>
        )}
      </ul>
      {codiceErrore && (
        <p className="error" role="alert">
          {traduzione.chat.errori[codiceErrore]}
        </p>
      )}
      <form className="form" onSubmit={handleSubmit}>
        <input
          ref={inputRef}
          aria-label={traduzione.chat.segnaposto}
          className="input"
          name="messaggio"
          type="text"
          maxLength={500}
          placeholder={traduzione.chat.segnaposto}
          value={testo}
          onChange={handleChange}
        />
        <button className="btn-cta" type="submit" disabled={inAttesa}>
          {traduzione.chat.invia}
        </button>
      </form>
    </section>
  );
}

export default ChatPanel;
