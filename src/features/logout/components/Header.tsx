import s from "./Header.module.css";

export const Header = () => {
  return (
    <header className={s.chats__header}>
      <div className={s.logo}>
        <div className={s.logoIcon}></div>
        <div className={s.logoText}>
          <h1>QUANTUM MESSENGER</h1>
          <div className={s.tagline}>SECURE COMMUNICATION NETWORK</div>
        </div>
      </div>

      <div className={s.header__userPanel}>
        <div className={s.header__userBadge}>
          <div className={s.header__userAvatar}>Q</div>
          <div className={s.header__userInfo}>
            <div className={s.header__userName}>Квантовый Пользователь</div>
            <div className={s.header__userStatus}>
              <div className={s.header__statusDot}></div>
              <span>ONLINE</span>
            </div>
          </div>
        </div>
        <button className="btn btn-secondary btn-small">
          <i className="fas fa-sign-out-alt"></i>
        </button>
      </div>
    </header>
  );
};
