import { ActiveChats } from "./ActiveChats";
import { ChatNavigation } from "./ChatNavigation";
import s from "./ChatsSidebar.module.css";

export const ChatsSidebar = () => {
  return (
    <aside className={s.chatsSidebar}>
      <ChatNavigation />
      <ActiveChats />
    </aside>
  );
};
