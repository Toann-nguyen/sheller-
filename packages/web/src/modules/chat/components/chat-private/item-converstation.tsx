import { Dropdown, Modal } from "antd";
import classNames from "classnames";
import { getLastName, uuidToColor } from "core-common";
import { DOMAIN_OMEET } from "core-config";
import { useChatPrivateContext } from "core-modules";
import { useCoreStores } from "core-store";
import { Emoji } from "emoji-picker-react";
import moment from "moment";
import { memo, useReducer, useState } from "react";
import { useTranslation } from "react-i18next";
import { Conversation, OMEETMessageType, useActionConversation, useActionMessage } from "react-vrm-ws-connector";
import { v4 } from "uuid";
import { Colors } from "web-assets";
import { IconBase, Row } from "web-components";
const { confirm } = Modal;
interface IProps {
    item: Conversation;
    activeConversation: Conversation | undefined;
    setActiveConversation: (conversation: Conversation) => void;
    msgPayload?: string;
    lastSeen?: number;
    conversationName?: string;
    deleteConv: (conversationId: string) => void;

}
export const ItemConversation = memo(({ conversationName, item, activeConversation, setActiveConversation, deleteConv }: IProps) => {
    const [isShowAction, setIsShowAction] = useState(false);
    const [t] = useTranslation("chat");
    const [, forceUpdate] = useReducer(x => x + 1, 0);
    moment.updateLocale('vi', {
        relativeTime: {
            future: 'in %s',
            past: '%s',
            s: 'giây trước',
            ss: '%d giây',
            m: '1 phút',
            mm: '%d phút',
            h: '1 giờ',
            hh: '%d giờ',
            d: '1 ngày',
            dd: '%d ngày',
            M: '1 tháng',
            MM: '%d tháng',
            y: '1 năm',
            yy: '%d năm'
        }
    });
    const { data } = useChatPrivateContext();
    const { deleteConversation } = useActionConversation()
    const { markSeen } = useActionMessage();
    const { sessionStore } = useCoreStores()
    const onAction = async () => {
        data!.isAddConversation = false;
        setActiveConversation(item);
    }

    const renderConversationName = () => {
        if (item.participants?.length > 2) {
            if (item?.conversationName) {
                return item?.conversationName;
            } else {
                return item?.participants?.map(x => x?.name).join(', ');
            }
        } else {
            let user = item?.participants?.find(x => x?.userId !== sessionStore.profile?.meet_id);
            return user?.name;
        }
    }


    const onActionConversation = (type) => {
        switch (type) {
            case "read":
                markSeen(item.conversationId, -1);
                let user = item.participants?.find(x => x?.userId === sessionStore.profile?.meet_id);
                if (user) {
                    user.lastSeen = -1;
                    forceUpdate();
                }
                break;
            case "unread":
                markSeen(item.conversationId, item.currentSequence);
                let user1 = item.participants?.find(x => x?.userId === sessionStore.profile?.meet_id);
                if (user1) {
                    user1.lastSeen = item.currentSequence;
                    forceUpdate();
                }
                break;
            case "notification":
                break;
            case "delete_conversation":
                confirm({
                    title: t("delete_conversation"),
                    content: t("confirm_delete_conversation"),
                    async onOk() {
                        let res = await deleteConversation(item.conversationId);
                        if (res) {
                            deleteConv(item.conversationId);
                        }
                    },
                    onCancel() {
                        console.log('Cancel');
                    },
                });

                break;
            default:
                break
        }
    }

    const renderLastMessage = () => {
        if (!item.msgPayload) return null;
        let user = item.participants?.find(x => x?.userId === item?.msgCreator);
        let textLastMessage = item.msgPayload?.content;
        if (item.msgPayload?.type === OMEETMessageType.MEDIA) {
            textLastMessage = t("image");
        }
        if (item.msgPayload?.type === 'text' && item.msgPayload?.content.includes(DOMAIN_OMEET)) {
            textLastMessage = t("call_message");
        }
        if (item.msgDeleted) {
            textLastMessage = t("message_deleted");
        }

        let name: string = user?.name || '';
        if (user?.userId === sessionStore.profile?.meet_id) {
            name = t("you");
        }


        return <div className={classNames("line-clamp-1 flex flex-row text-lmd text-left",
            { "text-black font-medium": item.lastSeen !== item.currentSequence }
        )}>
            {item.msgPayload.content === '1f44d' ?
                <div className="flex flex-row items-center space-x-2">
                    <span>{getLastName(name)}:</span>
                    <Emoji unified={item.msgPayload?.content} size={16} />
                </div>
                :
                <span>{getLastName(name)}: {textLastMessage}</span>
            }
        </div>
    }

    return (
        <div
            onClick={onAction}
            className={classNames("cursor-pointer relative group2", { "bg-gray-50 hover:bg-gray-50": activeConversation?.conversationId === item?.conversationId },
                { "hover:bg-gray-50": activeConversation?.conversationId !== item?.conversationId }
            )}
        >
            <div className="w-full h-[84px] px-3  flex flex-row items-center space-x-3 overflow-hidden">
                <div className="relative flex-none">
                    <Avatar item={item} />
                </div>
                <div className="flex flex-col w-full h-16 py-0 space-y-1">
                    <Row className="w-full justify-between items-center text-gray-700 space-x-1">
                        <span className={classNames("line-clamp-1 text-left text-lg ",
                        )}
                        >
                            {renderConversationName()}
                        </span>
                        {item.msgCreatedAt &&
                            <span className="text-xs text-gray-500 flex-none">{moment(item.msgCreatedAt).fromNow()}</span>
                        }
                    </Row>
                    <Row className="w-full flex items-center justify-between text-gray-500">
                        <div className="flex flex-row items-center">
                            {renderLastMessage()}
                        </div>
                        {item?.lastSeen !== item.currentSequence &&
                            <div className="w-2 h-2 flex justify-center items-center rounded-full bg-blue-400" />
                        }
                    </Row>
                </div>
                <Dropdown
                    placement="bottom"
                    trigger={["click"]}
                    open={isShowAction}
                    onOpenChange={(open) => setIsShowAction(open)}
                    menu={{
                        items: [
                            {
                                key: "0",
                                label: item?.lastSeen === item.currentSequence ? t("check_unread_conversation") : t("check_read_conversation"),
                                onClick: (e) => {
                                    onActionConversation(item?.lastSeen !== item.currentSequence ? "unread" : "read")
                                    e.domEvent.stopPropagation()
                                }
                            },
                            {
                                key: "1",
                                label: t("turn_off_notification"),
                                onClick: (e) => {
                                    onActionConversation("notification")
                                    e.domEvent.stopPropagation()
                                }
                            },
                            {
                                key: "3",
                                label: t("delete_conversation"),
                                onClick: (e) => {
                                    onActionConversation("delete_conversation")
                                    e.domEvent.stopPropagation()
                                }
                            },
                        ]
                    }}
                >
                    <button
                        onClick={(e) => {
                            setIsShowAction(true)
                            e.stopPropagation()
                        }}
                        className="hover:bg-gray-50 z-20 bg-white shadow-lg  hidden group2-hover:block  rounded-full absolute right-5 h-10 w-10">
                        <IconBase icon="more" color={Colors.gray[500]} size={20} />
                    </button>
                </Dropdown>
            </div>

        </div>
    );
}, (prev, next) => prev.activeConversation === next.activeConversation
    && prev.setActiveConversation === next.setActiveConversation
    && JSON.stringify(prev.item) === JSON.stringify(next.item)
    && prev.msgPayload === next.msgPayload
    && prev.lastSeen === next.lastSeen
    && prev.conversationName === next.conversationName

);

const Avatar = memo(({ item }: { item: Conversation }) => {
    const { sessionStore } = useCoreStores()


    if (item.participants.length > 2) {
        const participants = item?.participants?.filter(x => x.userId !== sessionStore.profile?.meet_id && !!x.userId);
        return (
            <div className="w-[60px] h-[60px] relative">
                <div
                    style={{ backgroundColor: uuidToColor(participants[0]?.userId || v4()) }}
                    className="w-[40px] h-[40px] rounded-full top-0 right-0 border absolute text-white flex-none justify-center items-center flex border-gray-200">
                    <span className="font-medium text-[28px]">{getLastName(participants[0]?.name)?.charAt(0).toLocaleUpperCase()}</span>
                </div>
                <div
                    style={{ backgroundColor: uuidToColor(participants[1]?.userId || v4()) }}
                    className="w-[40px] h-[40px] rounded-full bottom-0 left-0 border absolute text-white flex-none justify-center items-center flex border-gray-200">
                    <span className="font-medium text-[28px]">{getLastName(participants[1].name)?.charAt(0).toLocaleUpperCase()}</span>
                </div>
            </div>
        )
    } else {
        const participants = item?.participants?.filter(x => x.userId !== sessionStore.profile?.meet_id && !!x.userId);
        if (participants.length === 0) {
            return null;
        }
        return (
            <div
                style={{ backgroundColor: uuidToColor(participants[0].userId) }}
                className="w-[60px] h-[60px] rounded-full border text-white flex-none justify-center items-center flex">
                <span className="font-medium text-[40px]">{getLastName(participants[0].name)?.charAt(0).toLocaleUpperCase()}</span>
            </div>
        )
    }

}, (prev, next) => false)