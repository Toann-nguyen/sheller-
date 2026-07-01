
import { ChatPrivateProvider, useChatPrivateContext } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { AddConversationPrivate } from "../containers/chat-private/conversation/add-conversation-private";
import { ConversationPrivate } from "../containers/chat-private/conversation/conversation-private";
import { DetailConversation } from "../containers/chat-private/detail-conversation/detail-conversation";
import { InfoConversation } from "../containers/chat-private/detail-conversation/info-conversation";
export const ChatPrivateScreen = observer(() => {

    return (
        <ChatPrivateProvider>
            <ContentConversation />
        </ChatPrivateProvider>
    );
})

export const ContentConversation = observer(() => {
    const { data } = useChatPrivateContext();
    const [t, i18next, ready] = useTranslation("chat");

    if (!ready) return null;
    return (
        <div className="w-full h-full flex flex-col " >
            <div className="flex flex-row w-full h-full relative" style={{ minHeight: 0 }}>
                <ConversationPrivate />
                {!data?.isAddConversation &&
                    <DetailConversation />
                }
                {data?.isAddConversation &&
                    <AddConversationPrivate />
                }
                {data?.showInfo &&
                    <InfoConversation />
                }
            </div>
        </div>
    );
})