import { Spin } from "antd";
import { useChatPrivateContext } from "core-modules";
import { useCoreStores } from "core-store";
import { observer } from "mobx-react";
import { useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";
import InfiniteScroll from "react-infinite-scroll-component";
import { PhotoProvider } from 'react-photo-view';
import 'react-photo-view/dist/react-photo-view.css';
import { Conversation, Message, useActionMessage } from "react-vrm-ws-connector";
import { HeaderDetailConversation } from "./header-detail-conversation";
import { ItemFriendMessage } from "./item-friend-message";
import { ItemMyMessage } from "./item-my-message";
import { TypingChatAction } from "./typing-chat-action";
interface IProps {
    messages: Message[];
    fetchMore: () => void;
    totalMessages: number;
    activeConversation: Conversation | undefined
}
export const PrivateDetailMessage = observer(({ messages, totalMessages, fetchMore, activeConversation }: IProps) => {
    const chatContainerRef = useRef<any>(null);
    const { sessionStore } = useCoreStores()
    const [t] = useTranslation("chat");
    const { markSeen } = useActionMessage();
    const { fetchMessagePin } = useChatPrivateContext();
    const lastMessageRef = useRef<Message>();

    useEffect(() => {
        // Tự động cuộn đến cuối cùng của cuộc trò chuyện
        if (chatContainerRef.current && chatContainerRef.current?.scrollTop) {
            chatContainerRef.current.scrollTop = chatContainerRef.current?.scrollHeight
            setTimeout(() => {
                chatContainerRef.current.scrollTop = chatContainerRef.current?.scrollHeight;
            }, 500);
        }

        fetchMessagePin();

    }, [activeConversation]);

    useEffect(() => {
        if (messages.length > 0 && activeConversation?.conversationId
            && messages[0]?.conversationId === activeConversation?.conversationId) {
            markSeen(activeConversation?.conversationId, messages[0].sequence);
        }
        if (messages.length > 0 && lastMessageRef.current?.id !== messages[0]?.id) {
            lastMessageRef.current = messages[0];
            if (chatContainerRef.current && chatContainerRef.current?.scrollTop) {
                chatContainerRef.current.scrollTop = chatContainerRef.current?.scrollHeight
                setTimeout(() => {
                    chatContainerRef.current.scrollTop = chatContainerRef.current?.scrollHeight;
                }, 500);
            }
        }
    }, [activeConversation, messages]);

    return (
        <PhotoProvider>
            <div className="flex flex-col h-full w-full overflow-hidden">
                <HeaderDetailConversation />
                {messages.length === 0 &&
                    <div className="flex justify-center items-center h-full">
                        <span className="text-gray-500 text-llg font-medium">{t("no_message")}</span>
                    </div>
                }
                <div ref={chatContainerRef} id="divScrollPrivateDetailMessage" className="w-full h-full flex flex-col-reverse overflow-y-auto pb-10 pt-3 " style={{ minHeight: 0 }}>
                    <InfiniteScroll
                        style={{ display: 'flex', flexDirection: 'column-reverse', overflow: 'hidden' }}
                        dataLength={messages.length} //This is important field to render the next data
                        next={fetchMore}
                        hasMore={totalMessages !== 0 && messages.length < totalMessages + 1}
                        refreshFunction={() => { }}
                        // scrollThreshold={100}
                        inverse
                        loader={<Spin />}
                        scrollableTarget="divScrollPrivateDetailMessage"
                    >

                        {messages.map((item, index) => sessionStore.profile?.meet_id === item.createdBy ?
                            <ItemMyMessage key={item.id} item={item} nextItem={messages[index - 1]} prevItem={messages[index + 1]} />
                            :
                            <ItemFriendMessage key={item.id} item={item} nextItem={messages[index - 1]} prevItem={messages[index + 1]} />
                        )}
                    </InfiniteScroll>
                </div>
                <TypingChatAction />
            </div>
        </PhotoProvider>
    );
})