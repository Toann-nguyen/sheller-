import { useChatPrivateContext } from "core-modules";
import { useTranslation } from "react-i18next";
import { Message, OMEETMessageType } from "react-vrm-ws-connector";

export const MyItemMessageReply = ({ message }: { message: Message }) => {
    const [t] = useTranslation("chat");
    const { data } = useChatPrivateContext();
    if (!message.replyToMessage) return null;
    
    if (message.replyToMessage.payload?.type === OMEETMessageType.TEXT)
        return <button
            onClick={() => data!.scollToId = message.replyToId}
            className="bg-gray-50 p-2 pb-5 -mb-4 rounded-[20px] flex flex-row space-x-2 items-center ">
            <div className="flex flex-col items-start">
                {/* <span className="font-medium">{userReply?.name}</span> */}
                <span className="text-left text-gray-500 line-clamp-1">{message.replyToMessage.payload.content}</span>
            </div>
        </button>


    if (message.replyToMessage.payload?.type === OMEETMessageType.MEDIA)
        return <button className="bg-gray-50 -mb-4 flex flex-row space-x-2 p-2 pb-5  rounded-[20px] items-center"
            onClick={() => data!.scollToId = message.replyToId}
        >
            <div className="flex flex-col items-start">
                <span className="text-lxs text-left text-gray-500">[{t("image")}]</span>
            </div>
        </button>
    return null;
};