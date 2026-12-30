import './ChatAvatar.css';
import LogoSymbol from '../layout/LogoSymbol';

// Avatar dell'assistente: il simbolo dell'hotel in un cerchio. È decorativo, il nome sta nel testo.
function ChatAvatar() {
  return (
    <span className="chat-avatar" aria-hidden="true">
      <LogoSymbol height={26} />
    </span>
  );
}

export default ChatAvatar;
