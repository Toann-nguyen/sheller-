import { omeetHttpClient } from '../services';
import { User } from '../types';
interface TypeAction {
    updateParticipan: (conversationId: string, user: User) => Promise<any>;
}
const useActionParticipan = (): TypeAction => {


    const updateParticipan = async (conversationId: string, user: User) => {
        let param = {
            userId: user.userId,
            conversationId: conversationId,
            nickName: user.nickName,
            archiveConv: true,
        }
        const res = await omeetHttpClient!.put('participants', param);
        return res;
    }


    return {
        updateParticipan
    };
};

export default useActionParticipan;
