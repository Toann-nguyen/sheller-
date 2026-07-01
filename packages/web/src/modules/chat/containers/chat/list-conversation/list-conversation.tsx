import { observer } from "mobx-react";
import { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { useLocation } from "react-router-dom";
import { ContactContextProvider } from "src/context/chat/chat-contact-context";
import { CustomerContextProvider } from "src/context/chat/chat-customer-context";
import { ConversationContextProvider } from "src/context/chat/conversation-context";
import { ListContact } from "./list-contact";
import { ListConversationPeople } from "./list-conversation-people";
import { ListCustomer } from "./list-customer";
interface IProps {
}
export const ListConversation = observer(({ }: IProps) => {
    const [t] = useTranslation("chat");
    const [activeIndex, setActiveIndex] = useState(0);
    const location = useLocation();
    useMemo(async () => {
        if (location.state?.leadId) {
            setActiveIndex(0)
        }
        if (location.state?.customerId) {
            setActiveIndex(1)
        }
        if (location.state?.conversationId) {
            setActiveIndex(2)
        }
    }, [location.state?.leadId, location.state?.customerId, location.state?.conversationId])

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

    const renderTab = (typeChat: "contact" | "customer" | "new") => {
        if (typeChat === "contact") {
            return <ContactContextProvider>
                <ListContact />
            </ContactContextProvider>
        }
        if (typeChat === "customer") {
            return <CustomerContextProvider>
                <ListCustomer />
            </CustomerContextProvider>
        }
        return <ConversationContextProvider>
            <ListConversationPeople type={typeChat} />
        </ConversationContextProvider>
    }

    return (
        <div className="w-[340px] flex-none border-r flex flex-col" style={{ minHeight: 0 }}>
            <ConversationContextProvider>
                <ListConversationPeople type={"new"} />
            </ConversationContextProvider>
            {/* <Tabs
                activeKey={String(activeIndex)}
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
            </Tabs> */}
        </div>
    );
})