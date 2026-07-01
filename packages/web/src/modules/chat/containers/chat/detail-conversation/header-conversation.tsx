import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { useManagerChatContext } from "src/context/chat/manager-chat-context";
import { DetailHeaderContact } from "./detail-header-contact";
import { DetailHeaderConversation } from "./detail-header-conversation";
import { DetailHeaderCustomer } from "./detail-header-customer";
export const HeaderConversation = observer(() => {
    const { data } = useManagerChatContext();
    const [t] = useTranslation("chat");
    if (data?.detailCustomer) {
        return <DetailHeaderCustomer />
    }
    if (data?.detailContact) {
        return <DetailHeaderContact />
    }
    if (!data?.detailContact && !data?.detailCustomer && data?.detailConversation) {
        return <DetailHeaderConversation />
    }
    return null;
})