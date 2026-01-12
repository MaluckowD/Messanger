import { useState } from "react";

export const useChoiceAuthForm = () => {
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
  return {
    isLoginFormOpen,
    isRegisterFormOpen,
    openLoginForm,
    openRegisterForm,
  };
};
