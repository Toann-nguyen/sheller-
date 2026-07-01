import { Spin } from "antd";
import { useChatPrivateContext } from "core-modules";
import { observer } from "mobx-react";
import { memo, useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";
import InfiniteScroll from "react-infinite-scroll-component";
import { useLocation } from "react-router-dom";
import { Conversation, useActionConversation, useConversations, useVrmWsConnector } from "react-vrm-ws-connector";
import { ItemConversation } from "src/modules/chat/components/chat-private/item-converstation";
interface IProps {
}
export const ListConversationPrivate = observer(({ }: IProps) => {
    const [t] = useTranslation("chat");
    const { conversations, fetchNextPage, hasNextPage, deleteConv, refetch } = useConversations();
    const { setActiveConversation, activeConversation } = useVrmWsConnector();
    const { data } = useChatPrivateContext();
    const location = useLocation();
    const { getDetailConversation } = useActionConversation();
    useEffect(() => {
        if (data?.refreshConversation)
            refetch();
    }, [data?.refreshConversation])

    useEffect(() => {
        if (location.search) {
            const convId = location.search.split('=')[1];
            console.log('convId', convId);
            getDetailConversation(convId).then((res) => {
                console.log('res', res);
                if (res) {
                    setTimeout(() => {
                        setActiveConversation(res);
                    }, 1000);
                }

            })
        }
    }, [location.search])

    return (
        <div className="w-full h-full flex flex-col" style={{ minHeight: 0 }}>
            {conversations && conversations.length > 0 &&
                <ListConversation
                    conversations={conversations}
                    hasNextPage={hasNextPage}
                    fetchNextPage={fetchNextPage}
                    setActiveConversation={setActiveConversation}
                    activeConversation={activeConversation}
                    deleteConv={deleteConv}
                />
            }
            {(!conversations || conversations.length === 0) &&
                <div className="w-full h-full flex justify-center items-center">
                    <span className="text-gray-500">{t("data_not_found")}</span>
                </div>
            }
        </div>
    );
})

interface IListConversationProps {
    conversations: Conversation[];
    fetchNextPage: () => void;
    hasNextPage: boolean;
    setActiveConversation: (conversation: Conversation) => void;
    activeConversation: Conversation | undefined;
    deleteConv: (conversationId: string) => void;
}

const ListConversation = memo(({ deleteConv, conversations, fetchNextPage, hasNextPage, setActiveConversation, activeConversation }: IListConversationProps) => {
    const chatConversationContainerRef = useRef<any>(null);

    return (
        <div
            ref={chatConversationContainerRef}
            id="divScrollPrivateConversation"
            className="w-full h-full flex flex-col pt-3 overflow-y-auto"
            style={{ minHeight: 0 }}
        >
            <InfiniteScroll
                style={{ display: 'flex', flexDirection: 'column', overflow: 'hidden' }}
                dataLength={conversations.length} // This is important field to render the next data
                next={fetchNextPage}
                hasMore={hasNextPage}
                refreshFunction={() => { }}
                loader={
                    <>
                        <Spin />
                        {/* <span>Loading ...</span> */}
                    </>
                }
                scrollableTarget="divScrollPrivateConversation"
            >
                {conversations?.map((item, index) => (
                    <ItemConversation
                        key={item.conversationId}
                        conversationName={item.conversationName}
                        item={item}
                        msgPayload={JSON.stringify(item.msgPayload)}
                        lastSeen={item.lastSeen}
                        activeConversation={activeConversation}
                        setActiveConversation={setActiveConversation}
                        deleteConv={deleteConv}
                    />
                ))}
            </InfiniteScroll>
        </div>
    );
})