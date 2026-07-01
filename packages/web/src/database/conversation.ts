import { ConversationModel, MessageModel } from "core-model";
import { sChatSocketService } from "core-service";
import { DatabaseStores, IndexKeyDatabase, useDatabase } from "./useDatabase";


export type ConversationType = {
    getConversations: () => Promise<ConversationModel[]>;
    addConversation: (data: ConversationModel[]) => void;
    getDetailConversation: (id: string | number) => Promise<ConversationModel>;
    updateConversation: (data: ConversationModel) => Promise<void>;
    updateLastMessageConversation: (lastMessage: MessageModel) => Promise<void>;
    updateActiveConversation: (accountId: string) => void;
    getConversationWithIds: (ids: number[]) => Promise<ConversationModel[]>;
}

export function useConversation(): ConversationType {
    const { getAll, getDetail, add, update, getQuery } = useDatabase();

    const getConversationWithIds = async (ids: number[]): Promise<ConversationModel[]> => {
        let res = await getAll<ConversationModel>(DatabaseStores.Conversation);
        let result: ConversationModel[] = [];
        for (let index = 0; index < res.length; index++) {
            const element = res[index];
            if (ids.includes(Number(element.id))) {
                result.push(element);
            }
        }
        return result;
    }

    const getConversations = async (): Promise<ConversationModel[]> => {
        let res = await getAll<ConversationModel>(DatabaseStores.Conversation);
        // console.log('res111132123', res)
        return res;
    }
    const getDetailConversation = async (id: string | number): Promise<ConversationModel> => {
        // console.log('getDetailConversation')
        let res = await getDetail<ConversationModel>(DatabaseStores.Conversation, id);
        // console.log('resDetail', res)
        return res;
    }

    const addConversation = async (data: ConversationModel[]) => {
        let res = await add<ConversationModel>(DatabaseStores.Conversation, data);
        return res;
    }

    const updateConversation = async (data: ConversationModel) => {
        let res = await update<ConversationModel>(DatabaseStores.Conversation, JSON.parse(JSON.stringify(data)));
        // return res;
    }

    const updateLastMessageConversation = async (lastMessage: MessageModel) => {
        // console.log("lastMessage11", lastMessage)
        let conversation = await getDetailConversation(lastMessage.conversation_id!);
        if (!conversation) {
            let res = await sChatSocketService.getConversation({ conversation_id: lastMessage.conversation_id })
            if (res.status) {
                conversation = res.data;
            }
        }
        if (conversation?.count === 0) {
            conversation.count = 1;
        }
        conversation.latest_message = lastMessage;
        // console.log("conversation22222", conversation)
        let res = await update<ConversationModel>(DatabaseStores.Conversation, JSON.parse(JSON.stringify(conversation)));
    }

    const updateActiveConversation = async (accountId) => {
        let res = await getQuery<ConversationModel>(DatabaseStores.Conversation, accountId, IndexKeyDatabase.conversationAccountIdIndex);
        for (let index = 0; index < res.length; index++) {
            const element = res[index];
            element.is_active = false;
            await updateConversation(element);
        }
    }

    return {
        getConversations,
        addConversation,
        getDetailConversation,
        updateConversation,
        updateLastMessageConversation,
        updateActiveConversation,
        getConversationWithIds,
    }
}