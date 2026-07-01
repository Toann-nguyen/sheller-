import { Dropdown, Tooltip } from "antd";
import classNames from "classnames";
import { getLastName, uuidToColor } from "core-common";
import { useChatPrivateContext } from "core-modules";
import { useCoreStores } from "core-store";
import { Emoji } from "emoji-picker-react";
import { observer } from "mobx-react";
import moment from "moment";
import { memo, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { Message, OMeetDataReaction, OMEETMessageType, useActionMessage, useVrmWsConnector } from "react-vrm-ws-connector";
import { Colors } from "web-assets";
import { hideLoading, showLoading } from "web-common";
import { ButtonIcon, IconBase } from "web-components";
import { FriendItemMessageImage } from "./item-message/friend-item-message-image";
import { FriendItemMessageReply } from "./item-message/friend-item-message-reply";
import { FriendItemMessageText } from "./item-message/friend-item-message-text";
import { ItemMessageDelete } from "./item-message/item-message-delete";
import { ItemReactionFriend } from "./item-message/item-reaction-friend";
interface IProps {
    item: Message;
    prevItem: Message;
    nextItem: Message;
}
export const ItemFriendMessage = observer(({ item, prevItem, nextItem }: IProps) => {
    const [t] = useTranslation("chat");
    const divRef = useRef<HTMLDivElement>(null)
    const { activeConversation } = useVrmWsConnector();
    const [openReaction, setOpenReaction] = useState(false);
    const { data, fetchMessagePin } = useChatPrivateContext();
    const { pinMessage, sendReaction, deleteReaction, deleteMessage } = useActionMessage();
    const { sessionStore } = useCoreStores();
    const onSendReaction = (reaction) => {
        sendReaction(item.id, reaction.icon);
        setOpenReaction(false);
    }

    const onSendDelReaction = () => {
        deleteReaction(item.id);
        setOpenReaction(false)
    }

    const renderTime = () => {
        const inTime = moment(item?.createdAt);
        const prevTime = moment(prevItem?.createdAt);

        // Không hiển thị thời gian nếu tin nhắn hiện tại không có thời gian
        if (!item?.createdAt) {
            return null;
        }

        // Tính khoảng cách thời gian giữa tin nhắn hiện tại và tin nhắn trước đó tính bằng phút
        const timeDiff = Math.abs(inTime.diff(prevTime, 'minutes'));

        // Nếu khoảng cách thời gian lớn hơn 60 phút, hiển thị thời gian
        if (timeDiff > 60 || !prevItem?.createdAt) {
            // Kiểm tra ngày của tin nhắn và trả về nhãn phù hợp
            if (inTime.isSame(moment(), 'day')) {
                return <span>{t("today")}, {inTime.format('HH:mm')}</span>;
            }
            if (inTime.isSame(moment().subtract(1, 'days'), 'day')) {
                return <span>{t("yesterday")}, {inTime.format('HH:mm')}</span>;
            }
            if (inTime.isAfter(moment().subtract(7, 'days'))) {
                return <span>{inTime.format('dddd, HH:mm').replace(/^\w/, c => c.toUpperCase())}</span>;
            }
            if (inTime.isSame(moment(), 'year')) {
                return <span>{inTime.format('DD/MM, HH:mm')}</span>;
            }
            return <span>{inTime.format('DD/MM/YYYY, HH:mm')}</span>;
        }

        // Nếu khoảng cách thời gian nhỏ hơn hoặc bằng 60 phút, không hiển thị gì
        return null;
    };

    const renderAvatar = () => {
        const user = activeConversation?.participants.find(x => x.userId === item.createdBy);
        if (prevItem?.createdBy !== item.createdBy && user)
            return <div className="relative h-8 w-8 flex-none">
                <Avatar fullName={user?.name} id={user?.userId} />
            </div>
        return null
    }

    const renderDataAction = () => {
        let checkMyReaction = item.reactions?.find(x => x.createdBy === sessionStore.profile?.meet_id)
        return <div className="flex flex-row gap-x-2 bg-white shadow border px-4 py-2 rounded-full">
            {OMeetDataReaction.map((reaction, i) =>
                <button key={i} className="hover:scale-125"
                    onClick={() => onSendReaction(reaction)}
                >
                    <Emoji unified={reaction.icon} size={20} />
                </button>
            )}
            {checkMyReaction &&
                <button className="hover:scale-125"
                    onClick={() => onSendDelReaction()}
                >
                    <IconBase icon="close-outline" size={20} color={Colors.gray[700]} />
                </button>
            }
        </div>
    }

    const renderTooltipTime = () => {
        if (moment(item.createdAt).isSame(moment(), 'day')) {
            return <span>{moment(item.createdAt).format('HH:mm')}</span>
        }
        if (moment(item.createdAt).isSame(moment().subtract(1, 'days'), 'day')) {
            return <span>{t("yesterday")}, {moment(item.createdAt).format('HH:mm')}</span>
        }
        if (moment(item.createdAt).isAfter(moment().subtract(7, 'days'))) {
            return moment(item.createdAt).format('dddd, HH:mm').replace(/^\w/, c => c.toUpperCase());
        }
        return moment(item.createdAt).format('DD/MM/YYYY, HH:mm');
    }

    const onActionMessage = async (type) => {
        switch (type) {
            case "edit":
                console.log('edit');
                break;
            case "delete":
                console.log('delete');
                deleteMessage(item.id, activeConversation?.conversationId!);
                break;
            case "forward":
                console.log('forward');
                break;
            case "pin":
                console.log('pin');
                let checkPin = data?.messagesPin?.find(x => x.id === item.id)
                showLoading();
                await pinMessage(item.id, checkPin ? false : true);
                hideLoading();
                fetchMessagePin();
                break;
        }
    }

    const renderFullName = () => {
        const user = activeConversation?.participants.find(x => x.userId === item.createdBy);
        if (prevItem?.createdBy !== item.createdBy && user && activeConversation?.type == "GROUP") {
            return <span className="text-xs text-gray-500">{fullName}</span>
        }
        return null
    }

    const fullName = activeConversation?.participants?.find(x => x.userId === item.createdBy)?.name;

    return (
        <div className="flex flex-col">
            <div className="flex items-center w-full justify-center text-xs text-gray-500">
                {renderTime()}
            </div>
            <div className="px-3 flex flex-row space-x-2 mb-2 items-end">
                <div className={classNames("w-8 flex-none",
                    { "mb-3": item.reactions && item.reactions?.length > 0 }
                )}>
                    {renderAvatar()}
                </div>
                {item.deleted ?
                    <div ref={divRef} className="flex flex-row items-center group2 space-x-2">
                        <ItemMessageDelete item={item} />
                    </div>
                    :
                    <div ref={divRef} className="flex flex-row items-center group2 space-x-2">
                        <div className="flex flex-col">
                            <div className="flex flex-row items-center space-x-4">
                                {renderFullName()}
                                {data?.messagesPin?.find(x => x.id === item.id) &&
                                    <div className="flex flex-row space-x-1 items-center">
                                        <IconBase icon="pin-outline" size={14} color={Colors.red[300]} />
                                        <span className="text-red-300">{t("pined")}</span>
                                    </div>
                                }
                            </div>
                            <FriendItemMessageReply message={item} />
                            <div className="flex flex-row space-x-1">
                                <div className="flex flex-col relative">
                                    <Tooltip title={renderTooltipTime()} placement="right"
                                    >
                                        <>
                                            {item.payload?.type == OMEETMessageType.TEXT &&
                                                <FriendItemMessageText item={item} />
                                            }
                                            {item.payload?.type == OMEETMessageType.MEDIA &&
                                                <FriendItemMessageImage item={item} />
                                            }
                                        </>
                                    </Tooltip>

                                    <ItemReactionFriend item={item} activeConversation={activeConversation} />
                                </div>
                                <div className={classNames("flex flex-row group2-hover:visible items-center space-x-1",
                                    { "visible": openReaction },
                                    { "invisible": !openReaction },
                                    { "mb-3": item.reactions && item.reactions?.length > 0 }
                                )}>
                                    <Dropdown
                                        placement="bottom"
                                        trigger={["click"]}
                                        open={openReaction}
                                        onOpenChange={(open) => setOpenReaction(open)}
                                        dropdownRender={renderDataAction}>
                                        <Tooltip title={t("reaction")}>
                                            <button onClick={() => setOpenReaction(!openReaction)}
                                                className="hover:bg-gray-50 rounded-full h-7 w-7">
                                                <IconBase icon="emoji-outline" color={Colors.gray[500]} size={16} />
                                            </button>
                                        </Tooltip>
                                    </Dropdown>
                                    <ButtonIcon icon="rep-outline" size="xxs" color={Colors.gray[500]}
                                        onClick={() => data!.messageReply = item}
                                    />
                                    <Dropdown
                                        placement="bottom"
                                        trigger={["click"]}
                                        menu={{
                                            items: [
                                                {
                                                    key: "2",
                                                    label: t("forward"),
                                                },
                                                // {
                                                //     key: "1",
                                                //     label: t("delete"),
                                                //     onClick: () => onActionMessage("delete")
                                                // },
                                                {
                                                    key: "3",
                                                    label: data?.messagesPin?.find(x => x.id === item.id) ? t("unpin") : t("pin"),
                                                    onClick: () => onActionMessage("pin")
                                                },
                                            ]
                                        }}
                                    >
                                        <button
                                            className="hover:bg-gray-50 rounded-full h-7 w-7">
                                            <IconBase icon="more-2" color={Colors.gray[500]} size={16} />
                                        </button>
                                    </Dropdown>
                                </div>
                            </div>

                        </div>

                    </div>
                }
            </div>
        </div>
    );
})



const Avatar = memo(({ fullName, id }: { fullName: string, id: string }) => {
    return (
        <div
            style={{ backgroundColor: uuidToColor(id) }}
            className="w-8 h-8 rounded-full border text-white flex-none justify-center items-center flex">
            <span className="font-medium text-[20px]">{getLastName(fullName).charAt(0).toLocaleUpperCase()}</span>
        </div>
    )
}, (prev, next) => prev.fullName === next.fullName)