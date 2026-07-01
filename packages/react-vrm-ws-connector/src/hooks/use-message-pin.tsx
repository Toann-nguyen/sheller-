import { useVrmWsConnector } from '..';
import { omeetHttpClient } from '../services';
interface TypeActionMessage {
    getMessagePin: () => Promise<any>;
}
const useMessagePin = (): TypeActionMessage => {
    const { activeConversation } = useVrmWsConnector();

    const getMessagePin = async () => {
        const res = await omeetHttpClient!.get('pinned-messages', { convId: activeConversation?.conversationId });
        return res;
    }


    return {
        getMessagePin
    };
};
export default useMessagePin;