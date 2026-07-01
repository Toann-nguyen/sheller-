import { EventChatType } from "core-service";
import { useContact } from "src/database/contact";
import { useConversation } from "src/database/conversation";
import { useCustomer } from "src/database/customer";
import { useMessage } from "src/database/messages";

import { ChatNotificationEvent } from "web-common";
import { useStores } from "web-store";



export const onEventListenerChat = async (response: any, type: EventChatType) => {
    const { uiStore } = useStores();
    const { addMessage, } = useMessage();
    const { updateLastMessageConversation, addConversation, updateActiveConversation } = useConversation();
    const { updateLastMessageContact } = useContact()
    const { updateLastMessageCustomer } = useCustomer()
    const { conversationStore } = useStores();
    if (type === EventChatType.Message) {
        addMessage([response.data]);
        await updateLastMessageConversation(response.data)
        await updateLastMessageContact(response.data)
        await updateLastMessageCustomer(response.data)
        window.eventEmiter.emit('refreshMessages', { conversation_id: response.data.conversation_id, message_id: response.data.id });
        window.eventEmiter.emit('newMessageConversation', response.data);
    }
    if (type === EventChatType.Conversation) {
        addConversation([response.data])
        window.eventEmiter.emit('newConversation', response.data);
    }

    if (type === EventChatType.Notification && response.message == "CONVERSATION") {
        conversationStore.conversationNotif = response.data.conversations;
        window.eventEmiter.emit('refreshContact');
        window.eventEmiter.emit('refreshCustomer');
    }
    if (type === EventChatType.Notification && response.message == "MESSAGE") {
        if (uiStore?.status === "online")
            window.eventEmiter.emit('eventPushRingtone');
        let message = response.data.message;
        if (conversationStore.message_ids_push.includes(String(message.id))) return;
        conversationStore.message_ids_push = [...conversationStore.message_ids_push, String(message.id)];
        if (uiStore?.status === "online")
            ChatNotificationEvent(message);
    }

    if (type === EventChatType.UserActiveConversation) {
        conversationStore.userActiveConversation = response.data;
        // window.eventEmiter.emit('refreshConversation');
    }



    if (type === EventChatType.AccountStatus && response?.data?.sns_account_id) {
        updateActiveConversation(response.data.sns_account_id)
    }

    if (type === EventChatType.Login) {
        window.eventEmiter.emit('updateStatusLogin', response);
    }
    if (type === EventChatType.CheckTwoFactor) {
        window.eventEmiter.emit('checkTwoFactor', response);
    }

    if (type === EventChatType.ReceiveComment) {
        window.eventEmiter.emit('refreshComment', response);
    }
    if (type === EventChatType.ReceivePost) {
        window.eventEmiter.emit('refreshPost', response);
    }
}