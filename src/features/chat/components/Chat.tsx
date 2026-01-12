import { ChatHeader } from "../../../shared/components/ChatHeader";
import s from "./Chat.module.css";

export const Chat = () => {
  return (
    <main className={s.chat}>
      <ChatHeader />

      <div className={s.chat__container}>
        <div className={s.emptyChatsState}>
          <div className={s.emptyChatsState__icon}>
            <i className="fas fa-comment-dots"></i>
          </div>
          <div className={s.emptyChatsState__title}>
            Сообщения появятся здесь
          </div>
          <div className={s.emptyChatsState__description}>
            Выберите чат, чтобы начать общение в защищенном канале
          </div>
        </div>
      </div>
      <div className={s.messageInput}>
        <form className={s.messageForm}>
          <div className={s.messageInput__container}>
            <textarea
              className={s.messageInput__item}
              placeholder="Введите зашифрованное сообщение..."
              required
            ></textarea>
          </div>
          <button type="submit" className={s.sendButton}>
            <i className="fas fa-paper-plane"></i>
          </button>
        </form>
      </div>
    </main>
  );
};
