import s from "./ChatHeader.module.css";

export const ChatHeader = () => {
  return (
    <div className={s.chatHeader}>
      <div className={s.chatHeader__title}>
        <h2>Выберите чат</h2>
      </div>
      <div className={s.chatHeader__description}>
        Для начала общения выберите чат из списка слева
      </div>
    </div>
  );
};
