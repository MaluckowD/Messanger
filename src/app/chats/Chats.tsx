import { ChatsSidebar } from "../../features/chats/components";
import { Header } from "../../features/logout/components";
import s from "./Chats.module.css";

export const Chats = () => {
  return (
    <>
      <Header />
      <div className={s.container}>
        <ChatsSidebar />

        <main className="premium-chat">
          <div className="chat-area-header" id="chatHeader">
            <div className="chat-title">
              <h2>Выберите чат</h2>
            </div>
            <div className="chat-description">
              Для начала общения выберите чат из списка слева
            </div>
          </div>

          <div className="messages-container" id="messagesContainer">
            <div className="empty-state">
              <div className="empty-state-icon">
                <i className="fas fa-comment-dots"></i>
              </div>
              <div className="empty-state-title">Сообщения появятся здесь</div>
              <div className="empty-state-description">
                Выберите чат, чтобы начать общение в защищенном канале
              </div>
            </div>
          </div>
          <div className="message-input-area" id="messageInputArea">
            <form className="message-form">
              <div className="message-input-wrapper">
                <textarea
                  className="message-input"
                  id="messageInput"
                  placeholder="Введите зашифрованное сообщение..."
                  required
                ></textarea>
              </div>
              <button type="submit" className="send-button">
                <i className="fas fa-paper-plane"></i>
              </button>
            </form>
          </div>
        </main>
      </div>
    </>
  );
};
