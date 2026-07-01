import { MessageModel } from "core-model";
import { DatabaseStores, IndexKeyDatabase, useDatabase } from "./useDatabase";


export type MessageType = {
    getMessages: (conversation_id: number) => Promise<MessageModel[]>;
    addMessage: (data: MessageModel[]) => void;
    getDetailMessage: (id: string) => Promise<MessageModel>;
    updateMessage: (data: MessageModel) => void;
    getMessagesWithIds: (messageIds: string[]) => Promise<MessageModel[]>;
}

export function useMessage(): MessageType {
    const { getAll, getQuery, getDetail, add, update } = useDatabase();

    const getMessagesWithIds = async (messageIds: string[]): Promise<MessageModel[]> => {
        let res = await getAll<MessageModel>(DatabaseStores.Message);
        let result: MessageModel[] = [];
        for (let index = 0; index < messageIds.length; index++) {
            const element = messageIds[index];
            if (result.findIndex(x => String(x.id) === element) !== -1) continue;
            let item = res.find(x => String(x.id) === element);
            if (item) {
                result.push(item);
            }
        }
        return result.reverse();
    }

    const getMessages = async (conversation_id: number): Promise<MessageModel[]> => {
        let res = await getQuery<MessageModel>(DatabaseStores.Message, conversation_id, IndexKeyDatabase.messageConversationIdIndex);
        return res.sort((a, b) => Number(a.timestamp) - Number(b.timestamp));
    }
    const getDetailMessage = async (id: string): Promise<MessageModel> => {
        let res = await getDetail<MessageModel>(DatabaseStores.Message, id);
        return res;
    }

    const addMessage = async (data: MessageModel[]) => {
        let res = await add<MessageModel>(DatabaseStores.Message, JSON.parse(JSON.stringify(data)));
        return res;
    }

    const updateMessage = async (data: MessageModel) => {
        let res = await update<MessageModel>(DatabaseStores.Message, JSON.parse(JSON.stringify(data)));
        return res;
    }

    return {
        getMessages,
        addMessage,
        getDetailMessage,
        updateMessage,
        getMessagesWithIds
    }
}