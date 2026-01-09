import s from "./forms.module.css";

export const RegistrationForm = () => {
  return (
    <>
      <form className={s.authForm}>
        <div className={s.authForm__group}>
          <label className={s.authForm__label}>ID ПОЛЬЗОВАТЕЛЯ</label>
          <input
            type="text"
            className={s.authForm__input}
            id="regId"
            placeholder="quantum_user_001"
            required
          />
        </div>
        <div className={s.authForm__group}>
          <label className={s.authForm__label}>ИМЯ</label>
          <input
            type="text"
            className={s.authForm__input}
            id="regName"
            placeholder="Александр"
            required
          />
        </div>
        <div className={s.authForm__group}>
          <label className={s.authForm__label}>EMAIL</label>
          <input
            type="email"
            className={s.authForm__input}
            id="regEmail"
            placeholder="secure@quantum.com"
            required
          />
        </div>
        <div className={s.authForm__group}>
          <label className={s.authForm__label}>ПАРОЛЬ</label>
          <input
            type="password"
            className={s.authForm__input}
            id="regPassword"
            placeholder="Минимум 8 символов"
            required
          />
        </div>
        <button
          type="submit"
          className={`${s.authForm__btn} btn-primary`}
          id="registerBtn"
        >
          <span>СОЗДАТЬ АККАУНТ</span>
        </button>
      </form>
      <div id="registerError" className="alert"></div>
    </>
  );
};
