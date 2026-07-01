import { Tabs } from "antd";
import classNames from "classnames";
import { useChatPrivateContext } from "core-modules";
import { observer } from "mobx-react";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useVrmWsConnector } from "react-vrm-ws-connector";
import { FileConversation } from "src/modules/chat/components/chat-private/info-conversation/file-conversation";
import { MediaFileConversation } from "src/modules/chat/components/chat-private/info-conversation/info-media-image";
import { Colors } from "web-assets";
import { IconBase } from "web-components";
interface IProps {
    onClose: () => void;
    type: "MEDIA" | "FILE";
}
export const ListMediaFileConversation = observer(({ onClose, type }: IProps) => {
    const { data } = useChatPrivateContext();
    const { activeConversation } = useVrmWsConnector();
    const [activeIndex, setActiveIndex] = useState(0);
    const [t] = useTranslation("chat");

    useEffect(() => {
        if (type === "MEDIA") {
            setActiveIndex(0)
        } else {
            setActiveIndex(1)
        }
    }, [type])

    const dataTab = [
        {
            id: 0,
            name: t("image_file"),
            type: 'IMAGE_FILE',
        },
        {
            id: 1,
            name: t("file"),
            type: 'FILE',
        },
    ]

    const renderTab = (typeChat: "IMAGE_FILE" | "FILE") => {
        if (typeChat === "IMAGE_FILE") {
            return <MediaFileConversation />
        }
        if (typeChat === "FILE") {
            return <FileConversation />
        }
        return null
    }

    return (
        <div className="w-[320px] h-full flex flex-col flex-none border-l">

            <div className="flex flex-row h-11 flex-none space-x-2 items-center px-3">
                <button onClick={onClose}>
                    <IconBase icon="close-outline" size={16} color={Colors.gray[500]} />
                </button>
                <div className="text-black text-lg font-medium">{t("media")}</div>
            </div>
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
            </Tabs>
        </div>
    );
})

