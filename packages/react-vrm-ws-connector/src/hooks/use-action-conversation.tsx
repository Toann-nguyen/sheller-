import { omeetHttpClient } from '../services';
import { Conversation } from '../types';
interface TypeActionConversation {
    deleteConversation: (conversation: string) => Promise<any>;
    renameConversation: (conversation: Conversation, name: string) => Promise<any>;
    changeAvatarConversation: (conversation: Conversation, imageId: string) => Promise<any>;
    getDetailConversation: (convId: string) => Promise<any>;
}
const useActionConversation = (): TypeActionConversation => {

    const getDetailConversation = async (convId: string) => {
        const res = await omeetHttpClient!.get('conversations/' + convId, {});
        return res;
    }

    const deleteConversation = async (convId: string) => {
        const res = await omeetHttpClient!.del('conversations?id=' + convId);
        console.log('res deleteMessage', res);
        return res;
    }

    const renameConversation = async (conv: Conversation, name: string) => {
        let param = {
            conversationId: conv.conversationId,
            image: conv.conversationImage,
            name: name,
        }
        const res = await omeetHttpClient!.put('conversations', param);
        return res;
    }

    const changeAvatarConversation = async (conv: Conversation, imageId: string) => {
        let param = {
            conversationId: conv.conversationId,
            image: imageId,
            name: conv.conversationName,
        }
        const res = await omeetHttpClient!.put('conversations', param);
        return res;
    }

    return {
        deleteConversation,
        renameConversation,
        changeAvatarConversation,
        getDetailConversation,
    };
};

export default useActionConversation;
