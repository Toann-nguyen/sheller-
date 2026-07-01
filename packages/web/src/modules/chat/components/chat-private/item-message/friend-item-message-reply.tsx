import { useTranslation } from "react-i18next";
import { Message, OMEETMessageType } from "react-vrm-ws-connector";

export const FriendItemMessageReply = ({ message }: { message: Message }) => {
    const [t] = useTranslation("chat");
    if (!message.replyToMessage) return null;
    if (message.replyToMessage.payload?.type === OMEETMessageType.TEXT)
        return <button
            // onClick={() => data!.activeMessageId = item.reply_message?.id}
            className="bg-gray-200 p-2 rounded-[20px] flex flex-row space-x-2 items-center -mb-5">
            <div className="w-[2px] flex-none h-[30px] bg-gray-400" />
            <div className="flex flex-col items-start">
                {/* <span className="font-medium">{userReply?.name}</span> */}
                <span className="text-xs text-left text-gray-700 line-clamp-1">{message.replyToMessage.payload.content}</span>
            </div>
        </button>


    if (message.replyToMessage.payload?.type === OMEETMessageType.MEDIA)
        return <button className="bg-gray-200 flex flex-row space-x-2 p-2 rounded-[20px] items-center"
        // onClick={() => data!.activeMessageId = item.reply_message?.id}
        >
            <div className="w-[2px] flex-none h-[35px] bg-gray-400" />
            {/* <PhotoView key={Math.random()} src={item.reply_message.attach?.url}>
                <img src={item.reply_message.attach?.url} className="w-9 h-9 flex-none rounded" />
            </PhotoView> */}
            <div className="flex flex-col items-start">
                {/* <span className="font-medium text-lmd">{userReply?.name}</span> */}
                <span className="text-lxs text-left text-gray-500">[{t("image")}]</span>
            </div>
        </button>
    return null;
};