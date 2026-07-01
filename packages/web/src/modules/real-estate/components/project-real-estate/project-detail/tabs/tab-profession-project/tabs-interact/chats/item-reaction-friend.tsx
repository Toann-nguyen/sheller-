import { Tooltip } from "antd";
import { useCoreStores } from "core-store";
import { Emoji } from "emoji-picker-react";
import { observer } from "mobx-react";
import { useRef } from "react";
import { useTranslation } from "react-i18next";
import { Conversation, Message } from "react-vrm-ws-connector";
import { ModalListReactionMessage } from "src/modules/chat/components/chat-private/list-reaction-message-modal/list-reaction-message-modal";
import { Colors } from "web-assets";

export const ItemReactionFriend = observer(({ item, activeConversation }: { item: Message, activeConversation?: Conversation }) => {
    const [t] = useTranslation("chat");
    const { sessionStore } = useCoreStores();
    const modalListReactionMessageRef = useRef<any>(null);
    if (!item.reactions || item.reactions.length === 0) return null;
    const renderItemUser = (userId, i) => {
        let user = activeConversation?.participants.find((x) => x.userId === userId);
        return <div key={i}>
            {sessionStore.profile?.meet_id === user?.userId ?
                <span className="text-lxs">{t("you")}</span>
                :
                <span className="text-lxs">{user?.nickName || user?.name}</span>
            }
        </div>
    }
    const renderUser = () => {
        let usersReaction = item.reactions?.filter((value, index, self) =>
            index === self.findIndex((obj) => obj.createdBy === value.createdBy)
        );
        return <div className="flex flex-col">
            {usersReaction?.slice(0, 3).map((user, i) =>
                renderItemUser(user.createdBy, i)
            )}
            {usersReaction && usersReaction.length > 3 &&
                <span className="text-lmd pr-1">{t("people_more", { "count": usersReaction.length - 3 })}</span>
            }
        </div>
    }

    return <div className="-mt-3 z-50 flex justify-end">
        <Tooltip overlay={()=>renderUser()} color={Colors.gray[700]}>
            <div onClick={() => { modalListReactionMessageRef.current.open() }} className="cursor-pointer flex flex-row items-center justify-start p-0.5 space-x-1 bg-white rounded-full border">
                {/* <span className="text-black">{count}</span> */}
                {item.reactions.slice(0, 3).map((reaction, i) =>
                    <div key={i} className="flex-none">
                        <Emoji unified={reaction.symbol} size={16} />
                    </div>
                )}
                {item.reactions.length > 3 &&
                    <span className="text-lmd pr-1">{item.reactions.length - 3}</span>
                }
            </div>
        </Tooltip>
        <ModalListReactionMessage ref={modalListReactionMessageRef} item={item} activeConversation={activeConversation} />
    </div>
})