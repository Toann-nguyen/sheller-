import { Dropdown, Modal, Tabs } from "antd";
import classNames from "classnames";
import { observer } from "mobx-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { ContactContextProvider } from "src/context/chat/chat-contact-context";
import { CustomerContextProvider } from "src/context/chat/chat-customer-context";
import { ConversationContextProvider } from "src/context/chat/conversation-context";
import { Colors } from "web-assets";
import { IconBase } from "web-components";
import { useStores } from "web-store";
import { ListContact } from "./chat/list-conversation/list-contact";
import { ListConversationPeople } from "./chat/list-conversation/list-conversation-people";
import { ListCustomer } from "./chat/list-conversation/list-customer";
const { confirm } = Modal
export const ConversationHeader = observer(() => {
    const [isOpenChat, setOpenChat] = useState(false);
    const { conversationStore } = useStores();
    return <Dropdown
        trigger={["click"]}
        // placement="bottomCenter"
        open={isOpenChat}
        onOpenChange={(value) => setOpenChat(value)}
        dropdownRender={()=><List onClose={() => setOpenChat(false)}
        />}
        arrow
    >
        <div className="py-1">
            <button className='w-8 h-8 flex justify-center items-center relative'
                onClick={() => setOpenChat(!isOpenChat)}
            >
                <IconBase size={20} icon='mesage' color={Colors.gray[900]} />
                {conversationStore.count > 0 &&
                    <div className="top-0 right-0 h-4 w-4 absolute bg-red-400 rounded-full flex justify-center items-center">
                        <span className="text-sm text-white">{conversationStore.count}</span>
                    </div>
                }
            </button>
        </div>
    </Dropdown>
})

interface IProps {
    onClose: () => void;
}
const List = observer(({ onClose }: IProps) => {
    const navigate = useNavigate();


    const onNaviAllCart = () => {
        navigate("/chat/chat_all")
        onClose();
    }

    const [t] = useTranslation("chat");
    const [activeIndex, setActiveIndex] = useState(0);
    const dataTab = [
        {
            id: 0,
            name: t("contact"),
            type: 'contact',
        },
        {
            id: 1,
            name: t("customer"),
            type: 'customer',
        },
        {
            id: 2,
            name: t("new"),
            type: 'new',
        }
    ]

    const onNavigationContact = (item) => {
        navigate("/chat/chat_all", { state: { leadId: item.id } })
        onClose();
    }
    const onNavigationCustomer = (item) => {
        navigate("/chat/chat_all", { state: { customerId: item.id } })
        onClose();
    }

    const onNavigationConver = (item) => {
        navigate("/chat/chat_all", { state: { conversationId: item.id } })
        onClose();
    }

    const renderTab = (typeChat: "contact" | "customer" | "new") => {
        if (typeChat === "contact") {
            return <ContactContextProvider>
                <ListContact onNavigation={onNavigationContact} />
            </ContactContextProvider>
        }
        if (typeChat === "customer") {
            return <CustomerContextProvider>
                <ListCustomer onNavigation={onNavigationCustomer} />
            </CustomerContextProvider>
        }
        return <ConversationContextProvider>
            <ListConversationPeople type={typeChat} onNavigation={onNavigationConver} />
        </ConversationContextProvider>
    }


    return <div className="w-full h-full flex flex-col bg-white" >
        <div className="w-[340px] h-[70vh] overflow-y-auto border-x border-b flex flex-col " style={{ minHeight: 0 }}>
            <Tabs
                hideAdd
                style={{ minHeight: 0 }}
                tabBarStyle={{ marginBottom: 0, paddingInline: 8, paddingBottom: 0, height: 32 }}
                onChange={(index) => {
                    setActiveIndex(Number(index));
                }}
                moreIcon={false}
                // destroyInactiveTabPane
                tabBarGutter={0}
            >
                {dataTab.map((item, index) =>
                    <Tabs.TabPane
                        tab={
                            <div className='flex flex-row items-center justify-center w-[110px]'>
                                <span className={classNames('', { "text-blue-600": activeIndex === item.id })}>{item.name}</span>
                            </div>
                        }
                        key={String(item.id)}
                    >
                        {renderTab(item.type as any)}
                    </Tabs.TabPane>
                )}
            </Tabs>
        </div>
        <button className="h-[50px] flex-none border-x border-b w-full"
            onClick={onNaviAllCart}
        >
            <span className="underline text-lg text-blue-400">{t("all_chat")}</span>
        </button>
    </div>
})
