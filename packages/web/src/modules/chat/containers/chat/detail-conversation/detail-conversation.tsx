import { Tabs } from "antd";
import classNames from "classnames";
import { TypeConversationModel } from "core-model";
import { observer } from "mobx-react";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useManagerChatContext } from "src/context/chat/manager-chat-context";
import { MessageContextProvider, useMessageContext } from "src/context/chat/message-context";
import { DetailMessages } from "src/modules/chat/components/chat/detail-conversation/detail-messages";
import { useStores } from "web-store";
import { HeaderConversation } from "./header-conversation";
interface IProps {
}
export const DetailConversation = observer(({ }: IProps) => {
    const { data } = useManagerChatContext();
    const [t] = useTranslation("chat");
    return (
        <div className="w-full h-full flex flex-col">
            <HeaderConversation />
            {data?.detailCustomer && data?.detailCustomer?.conversation_ids && data?.detailCustomer?.conversation_ids.length > 0 &&
                <DetailCustomerChat />
            }
            {data?.detailContact && data?.detailContact?.conversation_ids && data?.detailContact?.conversation_ids.length > 0 &&
                <DetailContactChat />
            }

            <MessageContextProvider conversation_id={data?.detailConversation?.id}>
                {data?.detailConversation && !data.detailContact && !data.detailCustomer &&
                    <ChatMessageDetail conversation_id={data?.detailConversation.id!} />
                }
            </MessageContextProvider>


            {!data?.detailContact && !data?.detailConversation && !data?.detailCustomer &&
                <div className="w-full h-full justify-center items-center flex">
                    <span className="font-medium text-gray-500 text-lg">{t("please_select_conversation")}</span>
                </div>
            }
            {(data?.detailContact && (data?.detailContact?.conversation_ids?.length === 0 || data?.detailContact?.conversation_ids === null)) &&
                <div className="w-full h-full justify-center items-center flex">
                    <span className="font-medium text-gray-500 text-lg">{t("contact_conversation_not_found")}</span>
                </div>
            }

            {(data?.detailCustomer && (data?.detailCustomer?.conversation_ids?.length === 0 || data?.detailCustomer?.conversation_ids === null))
                &&
                <div className="w-full h-full justify-center items-center flex">
                    <span className="font-medium text-gray-500 text-lg">{t("customer_conversation_not_found")}</span>
                </div>
            }
        </div>
    );
})

const DetailCustomerChat = observer(({ }) => {
    const { data } = useManagerChatContext();
    const [activeIndex, setActiveIndex] = useState(0);
    let dataTab: any = [];
    dataTab = data?.detailCustomer?.conversation_ids;
    useEffect(() => {
        setActiveIndex(0);
    }, [data?.detailCustomer?.id])

    const renderTab = (item) => {
        return <MessageContextProvider conversation_id={item.id}>
            <ChatMessageDetail conversation_id={item.id} />
        </MessageContextProvider>
    }

    return <Tabs
        hideAdd
        style={{ minHeight: 0 }}
        tabBarStyle={{ marginBottom: 0, paddingInline: 0, paddingBottom: 0, height: 32 }}
        onChange={(index) => {
            setActiveIndex(Number(index));
        }}
        activeKey={String(activeIndex)}
        moreIcon={false}
        tabBarGutter={0}
        renderTabBar={() => <TabHeaderCustomer activeIndex={activeIndex} onActive={(index) => { setActiveIndex(index) }} />}
    >
        {dataTab.map((item, index) =>
            <Tabs.TabPane
                tab={
                    null
                }
                key={String(index)}
            >
                {renderTab(item)}
            </Tabs.TabPane>
        )}
    </Tabs>
})


const DetailContactChat = observer(({ }) => {
    const { data } = useManagerChatContext();
    const [activeIndex, setActiveIndex] = useState(0);
    let dataTab: any = [];
    dataTab = data?.detailContact?.conversation_ids;
    useEffect(() => {
        setActiveIndex(0);
    }, [data?.detailContact?.id])

    const renderTab = (item) => {
        return <MessageContextProvider conversation_id={item.id}>
            <ChatMessageDetail conversation_id={item.id} />
        </MessageContextProvider>
    }

    return <Tabs
        hideAdd
        style={{ minHeight: 0 }}
        tabBarStyle={{ marginBottom: 0, paddingInline: 0, paddingBottom: 0, height: 32 }}
        onChange={(index) => {
            setActiveIndex(Number(index));
        }}
        activeKey={String(activeIndex)}
        moreIcon={false}
        tabBarGutter={0}
        renderTabBar={() => <TabHeaderContact activeIndex={activeIndex} onActive={(index) => { setActiveIndex(index) }} />}
    >
        {dataTab?.map((item, index) =>
            <Tabs.TabPane
                tab={null}
                key={String(index)}
            >
                {renderTab(item)}
            </Tabs.TabPane >
        )}
    </Tabs >
})


const TabHeaderCustomer = observer(({ activeIndex, onActive }) => {
    const { data } = useManagerChatContext();
    const { conversationStore } = useStores();
    let dataTab = data?.detailCustomer?.conversation_ids;
    const ItemHeaderTab = (item, index) => {
        const count = conversationStore.conversationNotif.find(x => x.id == item.id)?.count || 0
        return <button
            onClick={() => onActive(index)}
            className='flex flex-row items-center justify-center px-3 group space-x-1'>
            {item.type === TypeConversationModel.ZALO &&
                <div className={classNames("group-hover:bg-blue-400 h-4 flex justify-center items-center px-1 rounded", { "bg-blue-400": activeIndex === index }, { "bg-gray-500": activeIndex !== index })}>
                    <span className="text-lsm text-white">{"Zalo"}</span>
                </div>
            }
            {item.type === TypeConversationModel.FACEBOOK &&
                <div className={classNames("group-hover:bg-blue-400 h-4 flex justify-center items-center px-1 rounded", { "bg-blue-400": activeIndex === index }, { "bg-gray-500": activeIndex !== index })}>
                    <span className="text-lsm text-white">{"FB"}</span>
                </div>
            }
            {item.type === TypeConversationModel.FACEBOOK_PAGE &&
                <div className={classNames("group-hover:bg-blue-400 h-4 flex justify-center items-center px-1 rounded", { "bg-blue-400": activeIndex === index }, { "bg-gray-500": activeIndex !== index })}>
                    <span className="text-lsm text-white">{"FB Page"}</span>
                </div>
            }
            {item.type === TypeConversationModel.ZALO_OA &&
                <div className={classNames("group-hover:bg-blue-400 h-4 flex justify-center items-center px-1 rounded", { "bg-blue-400": activeIndex === index }, { "bg-gray-500": activeIndex !== index })}>
                    <span className="text-lsm text-white">{"Zalo OA"}</span>
                </div>
            }
            <span className={classNames('', { "text-blue-400": activeIndex === index })}>{item.name}</span>
            {count != undefined && count > 0 &&
                <div className="w-4 h-4 rounded-full bg-red-400 flex justify-center items-center">
                    <span className="text-sm text-white">{String(count)}</span>
                </div>
            }
        </button>
    }
    return <div className="flex flex-row w-full border-b py-1">
        {dataTab?.map((item, index) =>
            ItemHeaderTab(item, index)
        )}
    </div>
})

const TabHeaderContact = observer(({ activeIndex, onActive }) => {
    const { data } = useManagerChatContext();
    const { conversationStore } = useStores();
    let dataTab = data?.detailContact?.conversation_ids;
    const ItemHeaderTab = (item, index) => {
        const count = conversationStore.conversationNotif.find(x => x.id == item.id)?.count || 0
        return <button
            onClick={() => onActive(index)}
            className='flex flex-row items-center justify-center px-3 group space-x-1'>
            {item.type === TypeConversationModel.ZALO &&
                <div className={classNames("group-hover:bg-blue-400 h-4 flex justify-center items-center px-1 rounded", { "bg-blue-400": activeIndex === index }, { "bg-gray-500": activeIndex !== index })}>
                    <span className="text-lsm text-white">{"Zalo"}</span>
                </div>
            }
            {item.type === TypeConversationModel.FACEBOOK &&
                <div className={classNames("group-hover:bg-blue-400 h-4 flex justify-center items-center px-1 rounded", { "bg-blue-400": activeIndex === index }, { "bg-gray-500": activeIndex !== index })}>
                    <span className="text-lsm text-white">{"FB"}</span>
                </div>
            }
            {item.type === TypeConversationModel.FACEBOOK_PAGE &&
                <div className={classNames("group-hover:bg-blue-400 h-4 flex justify-center items-center px-1 rounded", { "bg-blue-400": activeIndex === index }, { "bg-gray-500": activeIndex !== index })}>
                    <span className="text-lsm text-white">{"FB Page"}</span>
                </div>
            }
            {item.type === TypeConversationModel.ZALO_OA &&
                <div className={classNames("group-hover:bg-blue-400 h-4 flex justify-center items-center px-1 rounded", { "bg-blue-400": activeIndex === index }, { "bg-gray-500": activeIndex !== index })}>
                    <span className="text-lsm text-white">{"Zalo OA"}</span>
                </div>
            }
            <span className={classNames('', { "text-blue-400": activeIndex === index })}>{item.name}</span>
            {count != undefined && count > 0 &&
                <div className="w-4 h-4 rounded-full bg-red-400 flex justify-center items-center">
                    <span className="text-sm text-white">{String(count)}</span>
                </div>
            }
        </button>
    }
    return <div className="flex flex-row w-full border-b py-1">
        {dataTab?.map((item, index) =>
            ItemHeaderTab(item, index)
        )}
    </div>
})

interface IDetailProps {
    conversation_id: number;
}

export const ChatMessageDetail = observer(({ conversation_id }: IDetailProps) => {
    const { data } = useMessageContext();
    return (
        <DetailMessages data={data.list} conversation_id={conversation_id} />
    );
})

