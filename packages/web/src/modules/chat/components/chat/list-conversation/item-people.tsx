import { Dropdown, Tooltip } from "antd";
import classNames from "classnames";
import { getColorFromId, getLastName } from "core-common";
import { ConversationModel, MessageTypeModel, TypeConversationModel } from "core-model";
import { cacheService } from "core-service";
import { useCoreStores } from "core-store";
import { observer } from "mobx-react";
import moment from "moment";
import { useTranslation } from "react-i18next";
import { useConversationContext } from "src/context/chat/conversation-context";
import { useManagerChatContext } from "src/context/chat/manager-chat-context";
import { IconBase, Row } from "web-components";
import { useStores } from "web-store";
interface IProps {
    item: ConversationModel;
    onNavigation?: (item) => void;
}
export const ItemPeople = observer(({ item, onNavigation }: IProps) => {
    const { conversationStore } = useStores();
    const { cacheStore } = useCoreStores();
    const { data, selectPeopleConversation } = useManagerChatContext();
    const [t] = useTranslation("chat");
    const conversationContext = useConversationContext();
    const { sessionStore } = useCoreStores();
    const onAction = () => {
        if (onNavigation) {
            onNavigation(item);
        } else {
            selectPeopleConversation(item)
        }
    }

    let avatarPage;
    if (item.type === "zalo_oa" || item.type === "facebook_page") {
        avatarPage = item.users.find(x => x.sns_friend_id === item.sns_account_id)?.avatar;
    }

    let userInActive = conversationStore.userActiveConversation.find(x => String(x.conversation_id) === String(item.id) && String(x.client_id) !== String(sessionStore.profile?.id));
    let userInfo: any = undefined;
    if (userInActive)
        userInfo = cacheService.users.find(x => String(x.id) === String(userInActive?.client_id));

    let accountChat = cacheStore.accountChat.find(x => x.sns_account_id === item?.sns_account_id);
    // console.log('accountChat', accountChat)
    let isMe = item.latest_message?.from_sns_id === accountChat?.sns_account_id;
    let content = "";
    // console.log('isMe', isMe)
    if (isMe) {
        content = t("you")
    } else {
        content = getLastName(item.users.find(x => x.sns_friend_id === item.latest_message?.from_sns_id)?.name || "");
    }
    if (item.latest_message?.message_type === MessageTypeModel.TEXT) {
        content = content + ": " + `${item.latest_message?.content}`;
    }
    if (item.latest_message?.message_type === MessageTypeModel.IMAGE) {
        content = content + ": " + t("send_photo");
    }

    return (
        <div
            onClick={onAction}
            className={classNames("cursor-pointer", { "bg-gray-50 hover:bg-gray-50": data?.detailConversation?.id === item.id },
                { "hover:bg-gray-50": data?.detailConversation?.id !== item.id }
            )}>
            <div className="w-full h-[84px] px-3  flex flex-row items-center space-x-3 overflow-hidden">
                <div className="relative flex-none">
                    {item.users.find(x => x.sns_friend_id === item?.sns_friend_id)?.avatar ?
                        <img src={item.users.find(x => x.sns_friend_id === item?.sns_friend_id)?.avatar} className="w-[56px] h-[56px] rounded-full border flex-none" />
                        :
                        <div
                            style={{ backgroundColor: getColorFromId(item.id!) }}
                            className="w-[56px] h-[56px] rounded-full border text-white flex-none justify-center items-center flex">
                            <span className="font-medium text-[42px]">{item.users.find(x => x.sns_friend_id === item?.sns_friend_id)?.name?.charAt(0).toLocaleUpperCase()}</span>
                        </div>
                    }

                    {userInfo &&
                        <div className="absolute bottom-0 right-0 bg-blue-400 h-6 w-6 border rounded-full flex justify-center items-center flex-none">
                            <Tooltip title={userInfo.fullname}>
                                {userInfo.avatar ?
                                    <img src={userInfo.avatar} className=" h-6 w-6 rounded-full" />
                                    :
                                    <span className="text-white">{userInfo.fullname.slice(0, 1)}</span>
                                }
                            </Tooltip>
                        </div>
                    }
                </div>
                <div className="flex flex-col w-full h-16 py-0 space-y-1">

                    <Row className="w-full justify-between items-center text-gray-700">
                        <span className={classNames("line-clamp-1 text-left text-lg ", { "text-black font-medium": item.count && Number(item.count) > 0 || !item.is_seen })}>{item?.users?.find(x => x.sns_friend_id === item.sns_friend_id)?.name}</span>
                        <Tooltip title={accountChat?.name}>
                            {item.type === TypeConversationModel.ZALO &&
                                <div className="border-blue-300 border text-blue-300 h-5 flex justify-center items-center px-1 rounded">
                                    <span className="text-lsm ">{"Zalo"}</span>
                                </div>
                            }
                            {item.type === TypeConversationModel.FACEBOOK &&
                                <div className="border-blue-300 text-blue-300 border h-5 flex justify-center items-center px-1 rounded">
                                    <span className="text-lsm ">{"FB"}</span>
                                </div>
                            }
                            {item.type === TypeConversationModel.FACEBOOK_PAGE &&
                                <div className="border-blue-300 border text-blue-300 h-5 space-x-1 flex justify-center items-center px-1 rounded">
                                    {avatarPage &&
                                        <img src={avatarPage} className="w-4 h-4 rounded-full border" />
                                    }
                                    <span className="text-lsm ">{"FB Page"}</span>
                                </div>
                            }
                            {item.type === TypeConversationModel.ZALO_OA &&
                                <div className="border-blue-300 border text-blue-300 space-x-1 h-5 flex justify-center items-center px-1 rounded ">
                                    {avatarPage &&
                                        <img src={avatarPage} className="w-4 h-4 rounded-full border" />
                                    }
                                    <span className="text-lsm ">{"Zalo OA"}</span>
                                </div>
                            }
                        </Tooltip>
                    </Row>
                    <Row className="w-full flex items-center justify-between text-gray-500">
                        <div className="flex flex-row">
                            <span className={classNames("line-clamp-1 w-[120px] text-lmd text-left", { "text-black font-medium": (item.count && item.count > 0) || !item.is_seen })}>{content}</span>
                            {String(item.count) && String(item.count) != "0" &&
                                <div className="w-4 h-4 flex justify-center items-center rounded-full bg-red-300">
                                    <span className="text-lsm text-white">{item.count}</span>
                                </div>
                            }
                        </div>

                        {item.latest_message &&
                            <span className="text-lxs">{moment(item.latest_message.created_at).format('HH:mm DD/MM/YYYY')}</span>
                        }
                    </Row>
                    {item.tags && item.tags.length > 0 &&
                        <div className="flex flex-row gap-1 flex-wrap">
                            {item.tags?.slice(0, 3).map((tag, tIndex) =>
                                <div key={tIndex}
                                    className={classNames("flex flex-row items-center space-x-1 rounded-full px-1",
                                    )}
                                >
                                    <IconBase icon="tag-outline" size={12} color={tag.color} />
                                    <span className="text-xs" style={{ color: tag.color }}>{conversationContext.data?.isFullTag ? tag.name : tag.short_name}</span>
                                </div>
                            )}
                            {item.tags.length > 4 &&
                                <Dropdown
                                    menu={{
                                        style: { borderRadius: 0, padding: 0 },
                                        items: item.tags?.slice(3, item.tags.length).map(x => { return { key: String(x.id), label: <span className="text-xs" style={{ color: x.color }}>{conversationContext.data?.isFullTag ? x.name : x.short_name}</span> } })
                                    }}
                                >
                                    <button className="text-blue-400">
                                        <span className="text-xs">+{item.tags.length - 3} {t("tag_more")}</span>
                                    </button>
                                </Dropdown>
                            }
                        </div>
                    }
                </div>
            </div>
        </div>
    );
})