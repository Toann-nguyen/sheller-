import { Tabs } from "antd";
import classNames from "classnames";
import { useChatPrivateContext } from "core-modules";
import { observer } from "mobx-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useVrmWsConnector } from "react-vrm-ws-connector";
import { Colors } from "web-assets";
import { IconBase } from "web-components";
import { FilterConversationPrivate } from "./filter-conversation-private";
import { ListConversationPrivate } from "./list-converstation-private";
interface IProps {
}
export const ConversationPrivate = observer(({ }: IProps) => {
    const [t] = useTranslation("chat");
    const [activeIndex, setActiveIndex] = useState(0);
    const { data } = useChatPrivateContext();
    const { setActiveConversation } = useVrmWsConnector();
    const dataTab = [
        {
            id: 0,
            name: t("conversation"),
            type: 'conversation',
        },
    ]

    const renderTab = (typeChat: "conversation") => {
        if (typeChat === "conversation") {
            return <ListConversation />
        }
        return null
    }

    return (
        <div className="w-[340px] flex-none border-r flex flex-col" style={{ minHeight: 0 }}>
            <Tabs
                activeKey={String(activeIndex)}
                hideAdd
                style={{ minHeight: 0 }}
                tabBarStyle={{ marginBottom: 0, paddingInline: 0, paddingBottom: 0, height: 40 }}
                onChange={(index) => {
                    setActiveIndex(Number(index));
                }}
                renderTabBar={({ onTabClick }) =>
                    <div className="flex flex-row items-center justify-between border-b">
                        <div className="flex flex-row">
                            {dataTab.map((item, index) =>
                                <button key={index} onClick={(e) => onTabClick(String(item.id), e)}
                                    className={classNames('flex h-10 flex-row items-center space-x-1 px-3 border-b ',
                                        { " border-blue-600": activeIndex === index },
                                        { " border-transparent": activeIndex !== index }
                                    )}>
                                    <span className={classNames('font-medium', { "text-blue-600": activeIndex === item.id })}>{item.name}</span>
                                </button>
                            )}
                        </div>
                        <button className="px-3"
                            onClick={() => {
                                data!.isAddConversation = true
                                setActiveConversation(undefined);
                            }}
                        >
                            <IconBase icon="addnewchat-outline" size={16} color={Colors.gray[500]} />
                        </button>
                    </div>
                }
                moreIcon={false}
                tabBarGutter={0}
            >
                {
                    dataTab.map((item, index) =>
                        <Tabs.TabPane
                            tab={item.name}
                            key={String(item.id)}

                        >
                            {renderTab(item.type as any)}
                        </Tabs.TabPane>
                    )
                }
            </Tabs >
        </div >

    );
})

const ListConversation = observer(() => {
    return <div className="w-full h-full flex flex-col overflow-hidden">
        <FilterConversationPrivate />
        <ListConversationPrivate />
    </div>
})  