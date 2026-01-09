import s from "./forms.module.css";

export const LoginForm = () => {
  return (
    <>
      <form className={s.authForm}>
        <div className={s.authForm__group}>
          <label className={s.authForm__label}>EMAIL</label>
          <input
            type="email"
            className={s.authForm__input}
            id="loginEmail"
            placeholder="secure@quantum.com"
            required
          />
        </div>
        <div className={s.authForm__group}>
          <label className={s.authForm__label}>ПАРОЛЬ</label>
          <input
            type="password"
            className={s.authForm__input}
            id="loginPassword"
            placeholder="••••••••"
            required
          />
        </div>
        <button
          type="submit"
          className={`${s.authForm__btn} btn-primary`}
          id="loginBtn"
        >
          <span>ВОЙТИ В СИСТЕМУ</span>
        </button>
      </form>
      <div id="loginError" className="alert"></div>
    </>
  );
};
