import { Tabs } from "antd";
import classNames from "classnames";
import { ContactDetailProvider } from "core-modules";
import { observer } from "mobx-react";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useManagerChatContext } from "src/context/chat/manager-chat-context";
import { InforConversation } from "src/modules/chat/components/chat/info-conversation/infor-conversation";
import { BuyOrderInfo } from "../order-in-conversation/buy-order-info";
interface IProps {
}
export const InfoConversation = observer(({ }: IProps) => {
    const [t] = useTranslation("chat");
    const { data } = useManagerChatContext();
    const [activeIndex, setActiveIndex] = useState(data?.isActiveOrder ? 1 : 0);

    useEffect(() => {
        setActiveIndex(data?.isActiveOrder ? 1 : 0);
    }, [data?.isActiveOrder])

    const dataTab = [
        {
            id: 0,
            name: t("info"),
        },
        {
            id: 1,
            name: t("buy_order"),
        }
    ]


    const renderTab = (id: number) => {
        if (id === 0) {
            return <InforConversation />
        }
        if (id === 1) {
            if (data?.detailConversation?.lead_id)
                return <ContactDetailProvider id={String(data?.detailConversation?.lead_id)} type="CONTACT">
                    <BuyOrderInfo />
                </ContactDetailProvider>
            if (data?.detailConversation?.customer_id)
                return <ContactDetailProvider id={String(data?.detailConversation?.customer_id)} type="CUSTOMER">
                    <BuyOrderInfo />
                </ContactDetailProvider>
            else
                return <div className="w-full h-full flex justify-center items-center">
                    <span>{t("target_to_contact_customer")}</span>
                </div>
        }
        return null;
    }

    return (
        <div className={classNames("w-[600px] h-full flex-none border-l bg-white", { "w-[680px] absolute top-0 bottom-0 right-0": data?.isExpanseInfo })}>
            <Tabs
                hideAdd
                style={{ minHeight: 0 }}
                tabBarStyle={{ marginBottom: 0, paddingInline: 0, paddingBottom: 0, height: 64 }}
                onChange={(index) => {
                    setActiveIndex(Number(index));
                }}

                activeKey={String(activeIndex)}
                moreIcon={false}
                tabBarGutter={0}
            >
                {dataTab.map((item, index) =>
                    <Tabs.TabPane
                        tab={
                            <div className={classNames('flex flex-row items-center justify-center w-[298px]', { "w-[298px]": data?.isExpanseInfo })}>
                                <span className={classNames('', { "text-blue-600": activeIndex === item.id })}>{item.name}</span>
                            </div>
                        }
                        key={String(item.id)}
                    >
                        {renderTab(item.id)}
                    </Tabs.TabPane>
                )}
            </Tabs>
        </div>
    );
})