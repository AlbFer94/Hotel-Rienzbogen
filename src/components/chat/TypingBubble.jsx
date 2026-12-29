import './ChatMessage.css';

// Bolla di attesa: ha lo stesso aspetto di un messaggio dell'assistente.
function TypingBubble() {
  return (
    <div className="chat-message assistant" aria-hidden="true">
      <div className="typing">
        <span />
        <span />
        <span />
      </div>
    </div>
  );
}

export default TypingBubble;
