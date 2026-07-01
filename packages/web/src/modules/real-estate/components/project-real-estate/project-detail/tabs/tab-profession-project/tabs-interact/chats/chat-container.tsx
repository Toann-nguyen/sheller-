import { Dropdown, Spin, Tabs } from "antd";
import classNames from "classnames";
import { TypeConversationModel } from "core-model";
import { observer } from "mobx-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { MessageContextProvider } from "src/context/chat/message-context";
import { IconBase } from "web-components";
import { DetailMessages } from "./detail-messages";


let fakeConveration = [
    "Chưa có tên",
    "Chưa có tên",
    "Chưa có tên",
]

export const ChatContainer = observer(({ }) => {
    // const { detail, onUpdateContact } = useContactDetailContext();
    const [t] = useTranslation("chat");
    const [dataTab, setDataTab] = useState<any>([]);
    const [phonesAddFriend, setPhonesAddFriend] = useState<string[]>(fakeConveration);
    const [activeTab, setActiveTab] = useState(0);

    const onCreateConversation = async (phone) => {

    }

    const onSendTryAgain = (menu) => {

    }

    const onCloseTab = (menu) => {
        let dataTabTemp = dataTab.filter((item) => item.id !== menu.id)
        setDataTab(dataTabTemp);
        setActiveTab(0)
    }

    const renderErrorConnect = (item) => {
        return <div className="h-[50vh] flex justify-center items-center flex-col">
            <span className="text-red-300">{item.error}</span>
            <button onClick={() => onSendTryAgain(item)}>
                <span className="text-blue-400 underline font-medium">{t("please_try_again")}</span>
            </button>
            <button onClick={() => onCloseTab(item)}>
                <span className="text-red-300">{t("cancel")}</span>
            </button>
        </div>
    }

    const renderConnecting = () => {
        return <div className="h-[50vh] flex justify-center items-center flex-col">
            <Spin />
            <span>{t("connecting_to_server")}</span>
            <span>{t("please_wait")}</span>
        </div>
    }

    const renderTab = (item) => {
        if (item.is_connecting)
            return renderConnecting();
        if (item.is_error) return renderErrorConnect(item)
        return <div className="h-[50vh] overflow-y-auto">
            <MessageContextProvider conversation_id={item.id}>
                <ChatMessageDetail conversation_id={item.id} />
            </MessageContextProvider>
        </div>
    }

    if (dataTab && dataTab?.length === 0) {
        return <div className="h-[30vh] w-full justify-center items-center flex">
            <Dropdown
                menu={{
                    items: phonesAddFriend.map((item, index) => ({ key: item, label: item })),
                    onClick: (e) => {
                        onCreateConversation(e.key)
                    }
                }}
                trigger={["click"]}

            >
                <div className="cursor-pointer flex flex-row items-center space-x-2 rounded border border-blue-400 pl-3 pr-1 py-1 text-blue-400 hover:bg-blue-400 hover:text-white">
                    <span>{t('chat_with')}</span>
                    <IconBase icon="arrowdown" size={16} color="currentColor" />
                </div>
            </Dropdown>
        </div>
    }

    return <Tabs
        hideAdd
        style={{ minHeight: 0 }}
        tabBarStyle={{ marginBottom: 0, paddingInline: 0, paddingBottom: 0, height: 44 }}
        onChange={(index) => {
            setActiveTab(Number(index));
        }}
        tabBarGutter={0}
        activeKey={String(activeTab)}
        renderTabBar={(props, DefaultTabBar) =>
            <div className="relative flex flex-row items-center ">
                <div
                    className={classNames("border-b flex flex-row items-center justify-start h-[44px]  ",
                        { "w-[90%]": phonesAddFriend.length > 0 },
                        { "w-full": phonesAddFriend.length === 0 }
                    )}
                >
                    {dataTab.map((item, index) =>
                        <div
                            key={index}
                            onClick={() => setActiveTab(index)}
                            className={classNames('cursor-pointer h-full relative flex hover:text-blue-400 flex-row items-center justify-center px-3 group space-x-1',
                                { "text-blue-600 ": activeTab === index },
                                { "text-gray-500": activeTab !== index }
                            )}
                        >
                            {item.type === TypeConversationModel.ZALO &&
                                <div className={classNames("group-hover:bg-blue-400  h-4 flex justify-center items-center px-1 rounded",
                                    { "bg-blue-600 ": activeTab === index },
                                    { "bg-gray-500": activeTab !== index })}>
                                    <span className="text-lsm text-white">{"Zalo"}</span>
                                </div>
                            }
                            {item.type === TypeConversationModel.FACEBOOK &&
                                <div className={classNames("group-hover:bg-blue-400  h-4 flex justify-center items-center px-1 rounded",
                                    { "bg-blue-600": activeTab === index },
                                    { "bg-gray-500": activeTab !== index })}>
                                    <span className="text-lsm text-white">{"FB"}</span>
                                </div>
                            }
                            {item.type === TypeConversationModel.FACEBOOK_PAGE &&
                                <div className={classNames("group-hover:bg-blue-400  h-4 flex justify-center items-center px-1 rounded",
                                    { "bg-blue-600 ": activeTab === index },
                                    { "bg-gray-500": activeTab !== index })}>
                                    <span className="text-lsm text-white">{"FB Page"}</span>
                                </div>
                            }
                            {item.type === TypeConversationModel.ZALO_OA &&
                                <div className={classNames("group-hover:bg-blue-400  h-4 flex justify-center items-center px-1 rounded",
                                    { "bg-blue-600 ": activeTab === index },
                                    { "bg-gray-500": activeTab !== index })}>
                                    <span className="text-lsm text-white">{"Zalo OA"}</span>
                                </div>
                            }
                            <span className={classNames('')}>{item.name}</span>
                            {activeTab === index &&
                                <div className="absolute h-[2px] w-full bottom-0 right-0 left-0 bg-blue-600" />
                            }

                        </div>
                    )}
                </div>
                {/* <DefaultTabBar {...props}
                    className={phonesAddFriend.length > 0 ? "w-[90%]" : "w-full"}
                    style={{ height: 44, padding: 0, margin: 0 }} /> */}
                {phonesAddFriend.length > 0 &&
                    <div
                        className={classNames('flex flex-row flex-none  items-center w-[15%] justify-center h-[44px] space-x-2 px-3 py-0 border-b border-gray-100  ')}>
                        <Dropdown
                            menu={{
                                items: phonesAddFriend.map((item, index) => ({ key: item, label: item })),
                                onClick: (e) => {
                                    onCreateConversation(e.key)
                                }
                            }}
                            trigger={["click"]}
                        >

                            <div className="cursor-pointer flex flex-row items-center space-x-2 rounded border border-blue-400 pl-3 pr-1 py-1 text-blue-400 hover:bg-blue-400 hover:text-white">
                                <span>{t('chat_with')}</span>
                                <IconBase icon="arrowdown" size={16} color="currentColor" />
                            </div>
                        </Dropdown>
                    </div>
                }
            </div>
        }
        moreIcon={<IconBase icon='more' size={16} />}
    >
        {dataTab.map((item, index) =>
            <Tabs.TabPane
                key={String(index)}
            >
                {renderTab(item)}
            </Tabs.TabPane >
        )}
    </Tabs >
})

interface IDetailProps {
    conversation_id: number;
}

export const ChatMessageDetail = observer(({ conversation_id }: IDetailProps) => {
    // const { data } = useMessageContext();
    return (
        <DetailMessages data={[]} conversation_id={conversation_id} />
    );
})
