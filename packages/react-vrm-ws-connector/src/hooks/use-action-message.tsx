import { useCallback } from 'react';
import { v4 } from 'uuid';
import { useVrmWsConnector } from '..';
import { SendMessageMsg } from '../models';
import { omeetHttpClient } from '../services';
import { Message } from '../types';
interface TypeActionMessage {
    pinMessage: (messageId: string, action: boolean) => Promise<any>;
    deleteMessage: (messageId: string, conversationId: string) => void;
    markSeen: (conversationId: string, sequence: number) => void;
    getMessageDetail: (messageId: string) => Promise<Message>;
    sendMessage: (content: string, replyToId?: string) => void;
    sendMessageFile: (fileIds: string[], replyToId?: string) => void;
    sendReaction: (messageId: string, reaction: string) => void;
    deleteReaction: (messageId: string) => void;
}
const useActionMessage = (): TypeActionMessage => {
    const { activeConversation, send } = useVrmWsConnector();

    const deleteReaction = useCallback((messageId: string) => {
        let param: SendMessageMsg = {
            content: [
                's2c',
                activeConversation!.conversationId,
                'del-reaction',
                messageId,
            ],
            log: () => { },
        };
        console.log('send reaction', param);
        send(param);
    }, [activeConversation]);

    const sendReaction = useCallback((messageId: string, reaction: string) => {
        let param: SendMessageMsg = {
            content: [
                's2c',
                activeConversation!.conversationId,
                'react',
                {
                    messageId: messageId,
                    symbol: reaction,
                },
            ],
            log: () => { },
        };
        send(param);
    }, [activeConversation]);

    const sendMessageFile = useCallback((fileIds: string[], replyToId?: string) => {
        let param: SendMessageMsg = {
            content: [
                's2c',
                activeConversation!.conversationId,
                'chat',
                {
                    msgClientId: v4(),
                    replyToId: replyToId || null,
                    payload: { type: 'media', caption: "", fileIds: fileIds },
                },
            ],
            log: () => { },
        };
        send(param);
    }, [activeConversation]);

    const sendMessage = useCallback((content: string, replyToId?: string) => {
        let param: SendMessageMsg = {
            content: [
                's2c',
                activeConversation!.conversationId,
                'chat',
                {
                    msgClientId: v4(),
                    replyToId: replyToId || null,
                    payload: { type: 'text', content: content },
                },
            ],
            log: () => { },
        };
        console.log('param', param)
        send(param);
    }, [activeConversation])

    const pinMessage = async (messageId: string, action: boolean) => {
        let param = {
            "convId": activeConversation?.conversationId,
            "messageId": messageId,
            "pinned": action
        }
        const res = await omeetHttpClient!.post('pinned-messages', param);
        console.log('res pinMessage', res);
        return res;
    }

    const deleteMessage = useCallback(async (messageId: string, conversationId: string) => {
        let param: SendMessageMsg = {
            content: [
                "s2c",
                conversationId,
                "del-msg",
                messageId // msgId
            ],
            log: () => { },
        };
        console.log('param', param)
        send(param);
    }, [activeConversation]);

    const markSeen = useCallback((conversationId: string, sequence: number) => {
        console.log('markSeen', conversationId, sequence);
        send({
            content: [
                "s2c",
                conversationId,
                "mark-seen",
                sequence, // msgId
            ],
            log: () => { }
        })
    }, [send]);

    const getMessageDetail = async (messageId: string) => {
        const res: Message = await omeetHttpClient!.get('messages', { messageId: messageId });
        return res;
    }

    return {
        pinMessage,
        deleteMessage,
        markSeen,
        getMessageDetail,
        sendMessage,
        sendMessageFile,
        sendReaction,
        deleteReaction
    };
};

export default useActionMessage;
