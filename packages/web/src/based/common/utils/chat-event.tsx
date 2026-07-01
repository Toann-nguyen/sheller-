import { MessageModel } from "core-model";
import { sChatSocketService } from "core-service";
import toast from "react-hot-toast";

export const ChatNotificationEvent = async (message: MessageModel) => {
    if (!message.conversation_id) return;
    
    let resCon = await sChatSocketService.getConversation({ conversation_id: message.conversation_id });
    if (resCon.status) {
        let conversation = resCon.data;
        let user = conversation.users.find(x => x.sns_friend_id == conversation.sns_friend_id);
        toast(
            (t) => (
                <div className="flex flex-col space-y-1">
                    <span className="text-lg font-medium">{user?.name}</span>
                    <span className="">{message.content}</span>
                </div>
            ),
            {
                position: 'top-right',
            }
        );
    }
}