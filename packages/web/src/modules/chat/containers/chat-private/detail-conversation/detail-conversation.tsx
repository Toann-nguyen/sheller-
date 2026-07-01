import { useChatPrivateContext } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { useMessages, useVrmWsConnector } from "react-vrm-ws-connector";
import { PrivateDetailMessage } from "../../../components/chat-private/private-detail-message";
interface IProps {
}
export const DetailConversation = observer(({ }: IProps) => {
    const { data } = useChatPrivateContext();
    const { activeConversation } = useVrmWsConnector();
    const [t] = useTranslation("chat");
    const { messages, fetchMore, totalMessages } = useMessages();
    return (
        <div className="w-full h-full flex flex-col">
            {activeConversation &&
                <PrivateDetailMessage
                    activeConversation={activeConversation}
                    messages={messages}
                    fetchMore={fetchMore}
                    totalMessages={totalMessages} />
            }
            {!activeConversation &&
                <div className="w-full h-full justify-center items-center flex">
                    <span className="font-medium text-gray-500 text-lg">{t("please_select_conversation")}</span>
                </div>
            }
        </div>
    );
})
