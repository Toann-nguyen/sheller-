import { Tabs } from "antd";
import classNames from "classnames";
import { TypeConversationModel } from "core-model";
import { useContactDetailContext } from "core-modules";
import { observer } from "mobx-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { MessageContextProvider, useMessageContext } from "src/context/chat/message-context";
import { DetailMessages } from "src/modules/chat/components/chat/detail-conversation/detail-messages";


export const ChatContainer = observer(({ }) => {
    const [t, i18n, ready] = useTranslation('contact', { keyPrefix: 'detail_contact' });
    const { detail } = useContactDetailContext();
    const [activeIndex, setActiveIndex] = useState(0);
    let dataTab: any = [];
    dataTab = detail?.conversation_ids;

    const renderTab = (item) => {
        return <div className="h-[50vh] overflow-y-auto">
            <MessageContextProvider conversation_id={item.id}>
                <ChatMessageDetail conversation_id={item.id} />
            </MessageContextProvider>
        </div>
    }

    if (!dataTab || dataTab?.length === 0) return <div className="h-[200px] w-full flex justify-center items-center">
        <span className="text-gray-500">{t("not_found")}</span>
    </div>

    return <Tabs
        hideAdd
        style={{ minHeight: 0 }}
        tabBarStyle={{ marginBottom: 0, paddingInline: 0, paddingBottom: 0, height: 32 }}
        onChange={(index) => {
            setActiveIndex(Number(index));
        }}
        moreIcon={false}
        tabBarGutter={0}
    >
        {dataTab.map((item, index) =>
            <Tabs.TabPane
                tab={
                    <div className='flex flex-row items-center justify-center px-3 group space-x-1'>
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
                    </div>
                }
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
    const { data } = useMessageContext();
    return (
        <DetailMessages data={data.list} conversation_id={conversation_id} />
    );
})
