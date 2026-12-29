import './ChatMessage.css';

function ChatMessage({ messaggio }) {
  return (
    <div className={`chat-message ${messaggio.role}`}>
      <p>{messaggio.content}</p>
    </div>
  );
}

export default ChatMessage;
