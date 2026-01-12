import { Chat } from "../../features/chat/components";
import { ChatsSidebar } from "../../features/chats/components";
import { Header } from "../../features/logout/components";
import s from "./Chats.module.css";

export const Chats = () => {
  return (
    <>
      <Header />
      <div className={s.container}>
        <ChatsSidebar />
        <Chat />
      </div>
    </>
  );
};
