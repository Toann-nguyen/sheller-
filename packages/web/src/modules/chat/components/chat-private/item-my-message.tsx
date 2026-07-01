import { Dropdown, Tooltip } from "antd";
import classNames from "classnames";
import { useChatPrivateContext } from "core-modules";
import { useCoreStores } from "core-store";
import { Emoji } from "emoji-picker-react";
import { observer } from "mobx-react";
import moment from "moment";
import { useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { Message, OMeetDataReaction, OMEETMessageType, useActionMessage, useVrmWsConnector } from "react-vrm-ws-connector";
import { Colors } from "web-assets";
import { hideLoading, showLoading } from "web-common";
import { ButtonIcon, IconBase } from "web-components";
import { ItemMessageDelete } from "./item-message/item-message-delete";
import { ItemReaction } from "./item-message/item-reaction";
import { MyItemMessageImage } from "./item-message/my-item-message-image";
import { MyItemMessageReply } from "./item-message/my-item-message-reply";
import { MyItemMessageText } from "./item-message/my-item-message-text";


interface IProps {
    item: Message;
    prevItem: Message;
    nextItem: Message;
}
export const ItemMyMessage = observer(({ item, prevItem, nextItem }: IProps) => {
    const [t] = useTranslation("chat");
    const { activeConversation } = useVrmWsConnector();
    const divRef = useRef<HTMLDivElement>(null)
    const [openReaction, setOpenReaction] = useState(false);
    const { data, fetchMessagePin } = useChatPrivateContext();
    const { pinMessage, sendReaction, deleteReaction, deleteMessage } = useActionMessage();
    const { sessionStore } = useCoreStores();

    const onSendReaction = (reaction) => {
        sendReaction(item.id, reaction.icon);
        setOpenReaction(false)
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
            case "reverse":
                deleteMessage(item.id, activeConversation!.conversationId);
                console.log('reverse');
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

    return (
        <div className="flex flex-col">
            <div className="flex items-center w-full justify-center text-xs text-gray-500">
                {renderTime()}
            </div>
            {item.deleted ?
                <div ref={divRef} className="w-full flex flex-col justify-end items-end px-3 space-x-1">
                    <ItemMessageDelete item={item} />
                </div>
                :
                <div ref={divRef} className="w-full flex flex-col justify-end items-end px-3 space-x-1">
                    <div className="flex flex-row items-center space-x-4">
                        {data?.messagesPin?.find(x => x.id === item.id) &&
                            <div className="flex flex-row space-x-1 items-center">
                                <IconBase icon="pin-outline" size={14} color={Colors.red[300]} />
                                <span className="text-red-300">{t("pined")}</span>
                            </div>
                        }
                    </div>
                    <MyItemMessageReply message={item} />
                    <div className="group2 flex flex-row items-center space-x-1">
                        <div className={classNames("flex flex-row group2-hover:visible items-center space-x-1",
                            { "visible": openReaction },
                            { "invisible": !openReaction }
                        )}>
                            <Dropdown
                                placement="bottom"
                                trigger={["click"]}
                                menu={{
                                    items: [
                                        {
                                            key: "0",
                                            label: t("edit"),
                                            onClick: () => onActionMessage("edit")
                                        },
                                        {
                                            key: "1",
                                            label: t("reverse"),
                                            onClick: () => onActionMessage("reverse")
                                        },
                                        {
                                            key: "2",
                                            label: t("forward"),
                                            onClick: () => onActionMessage("forward")
                                        },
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
                        </div>
                        <Tooltip title={renderTooltipTime()} placement="left">
                            <>
                                {item.payload?.type == OMEETMessageType.TEXT &&
                                    <MyItemMessageText item={item} />
                                }
                                {item.payload?.type == OMEETMessageType.MEDIA &&
                                    <MyItemMessageImage item={item} />
                                }
                            </>
                        </Tooltip>
                    </div>
                    <ItemReaction item={item} activeConversation={activeConversation} />
                    {/* <div>
                    {item.status === MessageStatus.SUCCESS &&
                        <IconBase icon="complete" size={12} color={Colors.gray[400]} />
                    }
                    {item.status === MessageStatus.NEW &&
                        <IconBase icon="round" size={12} color={Colors.gray[200]} />
                    }
                    {item.status !== MessageStatus.SUCCESS && item.status !== MessageStatus.NEW &&
                        <IconBase icon="close" size={12} color={Colors.red[200]} />
                    }
                </div> */}
                </div>
            }
        </div>
    );
})

