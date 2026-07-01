import { CHAT_STATE, ConversationModel, DetailConversationParamModel, MessageModel, ParamSendMessageModel, ReactionType } from 'core-model';
import { SocketAPI, sChatSocketService } from 'core-service';
import { makeObservable, observable, runInAction } from 'mobx';
import { observer } from "mobx-react";
import React, { useCallback, useContext, useEffect, useState } from "react";
import { useConversation } from 'src/database/conversation';
import { useMessage } from 'src/database/messages';
import { v4 } from 'uuid';

export class DataMessageDetail {
    @observable list: MessageModel[] = [];
    @observable page: number = 1;
    @observable pageSize: number = 1000;
    @observable total?: number;
    @observable conversation?: ConversationModel = undefined;
    @observable replyMessage?: MessageModel = undefined;
    @observable activeMessageId?: string | number = undefined;
    @observable isLoading: boolean = false;
    @observable messageIds: string[] = [];
    constructor() {
        makeObservable(this)
    }
}

export class FilterMessageType {
    constructor() {
        makeObservable(this)
    }
}
export interface IMessageParam {
    text?: string;
    file?: string[];
    reaction?: string;
    conversation_id?: number;
    reply_message_id?: string;
    photo_id?: string;
}

interface IMessageReactionParam {
    message_id?: string;
    reaction_type: ReactionType;
    conversation_id?: number
}

export class MessageContextType {
    data!: DataMessageDetail;
    conversation?: ConversationModel;
    sendMessage!: (param: IMessageParam) => Promise<void>;
    sendReactionMessage!: (param: IMessageReactionParam) => Promise<void>;
    uploadFile!: (files: File[]) => Promise<any>;
    fetchMore!: () => void;
    hasMore!: () => boolean;
    sendPhotoMessage!: (param: IMessageParam) => Promise<void>;
}

export const MessageContext = React.createContext<MessageContextType>({
    data: new DataMessageDetail(),
    sendMessage: (param) => Promise.resolve(),
    conversation: undefined,
    sendReactionMessage: (param) => Promise.resolve(),
    uploadFile: (param) => Promise.resolve(),
    fetchMore: () => { },
    hasMore: () => false,
    sendPhotoMessage: (param) => Promise.resolve(),
})

export function useMessageContext(): MessageContextType {
    return useContext(MessageContext)
}

interface IProviderProps {
    children: React.ReactNode;
    conversation_id?: number;
}

export const MessageContextProvider = observer(({ children, conversation_id }: IProviderProps) => {
    const context = useProviderContext(conversation_id);

    return (
        <MessageContext.Provider value={{ ...context }}>
            {children}
        </MessageContext.Provider>
    )
})

function useProviderContext(conversation_id): MessageContextType {
    const [data, setData] = useState<DataMessageDetail>(new DataMessageDetail());
    const { getMessages, getMessagesWithIds, addMessage } = useMessage();
    const { updateLastMessageConversation, updateConversation } = useConversation();

    useEffect(() => {
        if (sChatSocketService.state === CHAT_STATE.CONNECTED) {
            getListMessage();
        }
    }, [data.messageIds, sChatSocketService.state])


    const fetchData = useCallback(async () => {
        let params: DetailConversationParamModel = {
            page: data.page,
            page_size: data.pageSize,
            conversation_id: conversation_id,
        }
        data.isLoading = true;
        let res = await sChatSocketService.getDetailConversation(params);
        data.isLoading = false;
        let tempIds: string[] = []
        if (res.status) {
            for (let index = 0; index < res.data.length; index++) {
                const element = res.data[index];
                if (data.messageIds.findIndex(x => x === element.id) === -1) {
                    tempIds.push(element.id!);
                }
            }
            await addMessage(res.data);
            runInAction(() => {
                data.total = res.total;
                data.messageIds = tempIds;
                // data.list = [...data.list, ...res.data];
            })
        }
    }, [conversation_id, data.list, data.page, data.pageSize])

    const getListMessage = useCallback(async (id?: number) => {
        let conversationId = id || conversation_id;
        if (!conversationId) return;
        let messages = await getMessagesWithIds(data.messageIds);
        runInAction(() => {
            data.list = messages;
        })
        await onSeenConversation(conversationId);
    }, [conversation_id, data.list, data.messageIds]);

    const hasMore = (): boolean => {
        return (data.total === undefined || (data.total > 0 && data.total > data.list.length) && !data.isLoading);
    }

    const fetchMore = useCallback(() => {
        if (data.isLoading) return;
        data.page = data.page + 1;
        fetchData();
    }, [data.page, data.isLoading, conversation_id])


    const refresh = useCallback(() => {
        data.list = [];
        data.page = 1;
        data.messageIds = [];
        fetchData();
    }, [conversation_id]);


    useEffect(() => {
        if (!conversation_id) return;
        sChatSocketService.getConversation({ conversation_id }).then((res) => {
            if (res.status) {
                data.conversation = res.data
                updateConversation(res.data);
            }
        })
        refresh();
        return () => {
            runInAction(() => {
                data.messageIds = [];
                data.list = [];
                data.conversation = undefined;
            })
        }

    }, [conversation_id])

    const sendPhotoMessage = async (param: IMessageParam) => {
        let params: ParamSendMessageModel = {
            conversation_id: param.conversation_id,
            message: {
                type: "photo",
                client_message_id: v4(),
                content: param.text,
                priority_level: 0,
                reply_message_id: param?.reply_message_id,
                attach: {
                    id: param.photo_id
                }
            }
        }
        let res = await sChatSocketService.sendMessage(params);
        console.log("res1111", res);
        if (res.status) {
            await addMessage([res.data]);
            data.messageIds = [res.data.id!, ...data.messageIds];
            await getListMessage();
            await updateLastMessageConversation(res.data)

        } else {
            if (res.message === "CONVERSATION_NOT_ACTIVE") {
                updateConversation(res.data);
                data.conversation = res.data;
            }
        }
    }

    const sendMessage = async (param: IMessageParam) => {
        let params: ParamSendMessageModel = {
            conversation_id: param.conversation_id,
            message: {
                type: "text",
                client_message_id: v4(),
                content: param.text,
                priority_level: 0,
                reply_message_id: param?.reply_message_id,
            }
        }
        let res = await sChatSocketService.sendMessage(params);
        console.log("res1111", res);
        if (res.status) {
            await addMessage([res.data]);
            data.messageIds = [res.data.id!, ...data.messageIds];
            await getListMessage();
            await updateLastMessageConversation(res.data)

        } else {
            if (res.message === "CONVERSATION_NOT_ACTIVE") {
                updateConversation(res.data);
                data.conversation = res.data;
            }
        }
    }

    const sendReactionMessage = async (param: IMessageReactionParam) => {
        console.log("param", param);
        let params: ParamSendMessageModel = {
            conversation_id: param.conversation_id,
            message: {
                type: "reaction",
                priority_level: 0,
                reaction: {
                    message_id: param.message_id,
                    reaction_type: param.reaction_type
                }
            }
        }
        let res = await sChatSocketService.sendMessage(params);
        if (res.status) {
            if (res.data && res.data.length > 0) {
                await addMessage([res.data]);
                await updateLastMessageConversation(res.data)
                await getListMessage();
            }
        } else {
            if (res.message === "CONVERSATION_NOT_ACTIVE") {
                updateConversation(res.data);
                data.conversation = res.data;
            }
        }
    }

    const uploadFile = async (files: File[]) => {
        let formData = new FormData();
        if (files) {
            for (const key in files) {
                const element = files[key];
                if (element)
                    formData.append("file", element);
            }
        }
        let res = await SocketAPI.uploadFile(formData);
        return res;
    }

    useEffect(() => {
        window.eventEmiter.on('refreshMessages', ({ message_id, conversation_id }) => {
            if (conversation_id !== data.conversation?.id) return;
            if (!data.messageIds.includes(message_id)) {
                data.messageIds = [message_id, ...data.messageIds];
            }
            getListMessage(data.conversation?.id)
        })
        return () => {
            window.eventEmiter.off('refreshMessages', ({ message_id, conversation_id }) => {
                if (conversation_id !== data.conversation?.id) return
                data.messageIds = [message_id, ...data.messageIds];
                getListMessage(data.conversation?.id)
            })
        }
    }, [])

    const onSeenConversation = async (conversationId) => {
        let res = await sChatSocketService.seedMessage({ conversation_id: conversationId });
        if (res.status) {
            setTimeout(async () => {
                await updateConversation(res.data);
                window.eventEmiter.emit('seenConversation', { conversation_id });
            }, 1000)
        }
    }

    return {
        conversation: data.conversation,
        data,
        sendMessage,
        sendReactionMessage,
        uploadFile,
        fetchMore,
        hasMore,
        sendPhotoMessage,
    }
}