import { useState } from "react";
import s from "./Auth.module.css";
import { LoginForm, RegistrationForm } from "../../features/auth/components";

export const Auth = () => {
  const [isLoginFormOpen, setIsLoginFormOpen] = useState(true);
  const [isRegisterFormOpen, setIsRegisterFormOpen] = useState(false);

  const openLoginForm = () => {
    setIsRegisterFormOpen(false);
    setIsLoginFormOpen(true);
  };

  const openRegisterForm = () => {
    setIsLoginFormOpen(false);
    setIsRegisterFormOpen(true);
  };

  return (
    <div className={s.auth}>
      <div className={s.auth__container}>
        <div className={s.auth__header}>
          <div className={s.logo}></div>
          <h1 className={s.auth__title}>QUANTUM MESSENGER</h1>
          <p className={s.auth__features}>SECURE • PREMIUM • REAL-TIME</p>
        </div>

        <div className={s.auth__tabs}>
          <button
            onClick={openLoginForm}
            className={`${s.auth__tab} ${isLoginFormOpen ? s.activeTab : ""}`}
          >
            ВХОД
          </button>
          <button
            onClick={openRegisterForm}
            className={`${s.auth__tab} ${
              isRegisterFormOpen ? s.activeTab : ""
            }`}
          >
            РЕГИСТРАЦИЯ
          </button>
        </div>

        {isLoginFormOpen && <LoginForm />}
        {isRegisterFormOpen && <RegistrationForm />}
      </div>
    </div>
  );
};
