import s from "./ActiveChats.module.css";

export const ActiveChats = () => {
  return (
    <div className={s.activeChats}>
      <div className={s.activeChats__header}>
        <h3>АКТИВНЫЕ ЧАТЫ</h3>
        <button className="btn btn-secondary btn-small">
          <i className="fas fa-sync-alt"></i>
        </button>
      </div>
      <div className={s.activeChats__content}>
        <div className={s.activeChats__list}>
          <div className={s.emptyChatsState}>
            <div className={s.emptyChatsState__icon}>
              <i className="fas fa-comment-slash"></i>
            </div>
            <div className={s.emptyChatsState__title}>Нет активных чатов</div>
            <div className={s.emptyChatsState__description}>
              Создайте новый чат или дождитесь приглашения
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
