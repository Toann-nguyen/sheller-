
import { TypeAccountChat, sChatSocketService } from "core-service";
import { observer } from "mobx-react";
import { useEffect, useMemo } from "react";
import { useTranslation } from "react-i18next";
import { useLocation } from "react-router-dom";
import { useContact } from "src/database/contact";
import { useConversation } from "src/database/conversation";
import { useCustomer } from "src/database/customer";
import { ManagerChatContextProvider, useManagerChatContext } from "../../../context/chat/manager-chat-context";
import { DetailConversation } from "../containers/chat/detail-conversation/detail-conversation";
import { InfoConversation } from "../containers/chat/info-conversation/info-conversation";
import { ListConversation } from "../containers/chat/list-conversation/list-conversation";
export const ChatScreen = observer(() => {

    return (
        <ManagerChatContextProvider type={TypeAccountChat.Facebook}>
            <ContentConversation />
        </ManagerChatContextProvider>
    );
})

export const ContentConversation = observer(() => {
    const { data, selectContact, selectCustomer, selectPeopleConversation } = useManagerChatContext();
    const { getDetailContact } = useContact();
    const { getDetailCustomer } = useCustomer();
    const { getDetailConversation } = useConversation();
    const [t] = useTranslation("chat");
    const location = useLocation();
    useMemo(async () => {
        if (location.state?.leadId) {
            let contact = await getDetailContact(location.state.leadId)
            selectContact(contact);
        }
        if (location.state?.customerId) {
            let resCus = await getDetailCustomer(location.state.customerId)
            selectCustomer(resCus);
        }
        if (location.state?.conversationId) {
            let conver = await getDetailConversation(location.state.conversationId)
            selectPeopleConversation(conver);
        }
    }, [location.state?.leadId, location.state?.customerId, location.state?.conversationId])

    useEffect(() => {
        return () => {
            sChatSocketService.exitConversation()
        }
    }, [])

    return (
        <div className="w-full h-full flex flex-col " >
            {/* <HeaderAction /> */}
            <div className="flex flex-row w-full h-full relative" style={{ minHeight: 0 }}>
                <ListConversation />
                <DetailConversation />
                {data?.showInfo &&
                    <InfoConversation />
                }
            </div>
        </div>
    );
})