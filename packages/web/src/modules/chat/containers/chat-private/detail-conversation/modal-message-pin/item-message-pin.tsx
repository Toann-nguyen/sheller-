import { Dropdown } from "antd";
import classNames from "classnames";
import { getLastName, uuidToColor } from "core-common";
import { useCoreStores } from "core-store";
import { observer } from "mobx-react";
import moment from "moment";
import { memo, useRef } from "react";
import { useTranslation } from "react-i18next";
import { Message, OMEETMessageType, useActionMessage, useVrmWsConnector } from "react-vrm-ws-connector";
import { FriendItemMessageImage } from "src/modules/chat/components/chat-private/item-message/friend-item-message-image";
import { FriendItemMessageReply } from "src/modules/chat/components/chat-private/item-message/friend-item-message-reply";
import { FriendItemMessageText } from "src/modules/chat/components/chat-private/item-message/friend-item-message-text";
import { Colors } from "web-assets";
import { hideLoading, showLoading } from "web-common";
import { IconBase } from "web-components";
interface IProps {
    item: Message;
    refresh: () => void;
}
export const ItemMessagePin = observer(({ item, refresh }: IProps) => {
    const [t] = useTranslation("chat");
    const divRef = useRef<HTMLDivElement>(null)
    const { activeConversation } = useVrmWsConnector();
    const { sessionStore } = useCoreStores();
    const { pinMessage } = useActionMessage();

    const onUnPinMessage = async (message: Message) => {
        showLoading();
        await pinMessage(message.id, false);
        hideLoading();
        refresh();
    }

    const renderAvatar = () => {
        if (!item?.createdBy) return null;
        const user = activeConversation?.participants.find(x => x.userId === item?.createdBy);
        return <div className="relative h-8 w-8 flex-none">
            <Avatar fullName={user?.name!} id={user?.userId!} />
        </div>

    }

    const renderTime = () => {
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

    const renderName = () => {
        const user = activeConversation?.participants.find(x => x.userId === item?.createdBy);
        let fullName: string = user?.name || "";
        if (user?.userId === sessionStore.profile?.meet_id) {
            fullName = t("you");
        }
        return <div className="flex flex-row h-9 text-gray-500 flex-none items-center justify-between">
            <span>{fullName}</span>
            <span>{renderTime()}</span>
        </div>
    }

    return (

        <div className="flex flex-col">
            {renderName()}
            <div className="px-3 flex flex-row space-x-2 mb-2 items-end">
                <div className="w-8 flex-none">
                    {renderAvatar()}
                </div>
                <div ref={divRef} className="flex flex-row items-center group2 space-x-2">
                    <FriendItemMessageReply message={item} />

                    {item.payload?.type == OMEETMessageType.TEXT &&
                        <FriendItemMessageText item={item} />
                    }
                    {item.payload?.type == OMEETMessageType.MEDIA &&
                        <FriendItemMessageImage item={item} />
                    }
                    <div className={classNames("flex flex-row group2-hover:visible items-center space-x-1",
                    )}>
                        <Dropdown
                            placement="bottom"
                            trigger={["click"]}
                            menu={{
                                items: [
                                    {
                                        key: "3",
                                        label: t("unpin"),
                                        onClick: () => {
                                            onUnPinMessage(item);
                                        }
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