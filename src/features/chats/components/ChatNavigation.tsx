import s from "./ChatNavigation.module.css";

export const ChatNavigation = () => {
  return (
    <div className={s.chatNavigation}>
      <div className={s.chatNavigation__header}>
        <h3>НАВИГАЦИЯ</h3>
      </div>
      <div className={s.chatNavigation__content}>
        <div className={s.navigation}>
          <button className={s.navigation__item}>
            <div className={s.navigation__icon}>
              <i className="fas fa-comments"></i>
            </div>
            <span>МОИ ЧАТЫ</span>
          </button>
          <button className={s.navigation__item}>
            <div className={s.navigation__icon}>
              <i className="fas fa-plus-circle"></i>
            </div>
            <span>НОВЫЙ ЧАТ</span>
          </button>
          <button className={s.navigation__item}>
            <div className={s.navigation__icon}>
              <i className="fas fa-users"></i>
            </div>
            <span>ПОЛЬЗОВАТЕЛИ</span>
          </button>
          <button className={s.navigation__item}>
            <div className={s.navigation__icon}>
              <i className="fas fa-search"></i>
            </div>
            <span>ПОИСК</span>
          </button>
        </div>
      </div>
    </div>
  );
};
