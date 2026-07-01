import { Dropdown, Tooltip } from "antd";
import { getColorFromId } from "core-common";
import { cacheService } from "core-service";
import { useCoreStores } from "core-store";
import { observer } from "mobx-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useManagerChatContext } from "src/context/chat/manager-chat-context";
import { TagMessageDropdown } from "src/modules/chat/components/chat/detail-conversation/tag-message-dropdown";
import { Colors } from "web-assets";
import { hideLoading, showLoading } from "web-common";
import { ButtonIcon, IconBase, Row } from "web-components";
import { useStores } from "web-store";

enum TypeAction {
    is_spam = "is_spam",
    is_done = "is_done",
    is_seen = "is_seen",
    is_track = "is_track",
    is_important = "is_important"
}

export const DetailHeaderConversation = observer(() => {
    const { data, updateConver } = useManagerChatContext();
    const [t] = useTranslation("chat");
    const [isFull, setFull] = useState(false);
    const { conversationStore } = useStores();
    const { sessionStore, cacheStore } = useCoreStores()

    const onUpdateConversation = async (type: TypeAction) => {
        if (type == TypeAction.is_done)
            data!.detailConversation!.is_done = !data!.detailConversation!.is_done
        if (type == TypeAction.is_spam)
            data!.detailConversation!.is_spam = !data!.detailConversation!.is_spam;
        if (type == TypeAction.is_seen)
            data!.detailConversation!.is_seen = !data!.detailConversation!.is_seen;
        if (type == TypeAction.is_track)
            data!.detailConversation!.is_track = !data!.detailConversation!.is_track;
        if (type == TypeAction.is_important)
            data!.detailConversation!.is_important = !data!.detailConversation!.is_important;

        updateConver(data!.detailConversation);
    }

    const onUpdateTag = async (value) => {
        console.log('value', value)
        let item = JSON.parse(JSON.stringify(value))
        console.log('item', item)
        if (data?.detailConversation?.tags?.find(x => x.id === item!.id))
            data!.detailConversation!.tags = JSON.parse(JSON.stringify(data?.detailConversation!.tags.filter(x => x.id != item!.id)));
        else {
            if (data?.detailConversation?.tags && data?.detailConversation?.tags.length > 0) {
                let temp = JSON.parse(JSON.stringify(data?.detailConversation?.tags))
                data!.detailConversation!.tags = [...temp, item];
            } else {
                let temp = JSON.parse(JSON.stringify([item]))
                data!.detailConversation!.tags = temp;
            }
        }
        if (data?.detailConversation) {
            showLoading();
            updateConver(data?.detailConversation)
            hideLoading()
        }

    }

    let fullName = data?.detailConversation?.users.find(x => x.sns_friend_id === data?.detailConversation?.sns_friend_id)?.name

    let usersInActive = conversationStore.userActiveConversation.filter(x => String(x.conversation_id) === String(data?.detailConversation?.id));
    let users: any[] = [];
    if (usersInActive) {
        usersInActive.forEach((u) => {
            if (String(u.client_id) == String(sessionStore.profile?.id)) {
                return;
            }
            let userInfo = cacheService.users.find(x => String(x.id) === String(u?.client_id));
            if (userInfo) {
                users.push(userInfo)
            }
        })
    }

    return (
        <div className="px-3 py-2 h-[64px] border-b flex flex-row justify-between flex-none">
            <div className="flex flex-row space-x-3 items-center">
                <div className="relative w-[56px] h-[56px] flex-none">
                    {data?.detailConversation?.users.find(x => x.sns_friend_id === data?.detailConversation?.sns_friend_id)?.avatar ?
                        <img src={data?.detailConversation?.users.find(x => x.sns_friend_id === data?.detailConversation?.sns_friend_id)?.avatar}
                            className="w-[56px] h-[56px] rounded-full border flex-none" />
                        :
                        <div
                            style={{ backgroundColor: getColorFromId(data?.detailConversation?.id!) }}
                            className="w-[56px] h-[56px] rounded-full border text-white flex-none justify-center items-center flex">
                            <span className="font-medium text-[36px]">{fullName?.charAt(0).toLocaleUpperCase()}</span>
                        </div>
                    }
                    <div className="w-3 h-3 border border-white rounded-full bg-green-500 absolute bottom-0 right-0" />
                </div>
                <div className="flex flex-col">
                    <div className="flex flex-row items-center">
                        <span className="text-blue-600 text-llg font-medium text-left mr-2">{fullName}</span>
                        {/* <ButtonIcon icon="openpage-outline" size="xxs" /> */}
                        <ButtonIcon icon="info2-outline" size="xxs"
                            color={data?.showInfo ? Colors.blue[500] : Colors.gray[500]}
                            onClick={() => { data!.showInfo = !data?.showInfo }}
                        />
                        {users.length > 0 &&
                            <div className="flex flex-row space-x-1 items-center">
                                {users.map((user) =>
                                    <div className=" bg-blue-400 h-6 w-6 border rounded-full flex justify-center items-center flex-none">
                                        <Tooltip title={user.fullname}>
                                            {user.avatar ?
                                                <img src={user.avatar} className=" h-6 w-6 rounded-full" />
                                                :
                                                <span className="text-white">{user.fullname.slice(0, 1)}</span>
                                            }
                                        </Tooltip>
                                    </div>
                                )}
                                <span className="text-xs">{t('in_chat')}</span>
                            </div>
                        }
                        {/* <ButtonIcon icon="cart-outline" size="xxs"
                            disabled={!data?.detailContact}
                        /> */}
                    </div>
                    <div className="flex flex-row space-x-2">
                        <button>
                            <IconBase icon="female-outline" size={16} color={Colors.gray[500]} />
                        </button>
                        <button>
                            <IconBase icon="birthday-outline" size={16} color={Colors.gray[500]} />
                        </button>
                        <Dropdown
                            dropdownRender={() => <TagMessageDropdown
                                onUpdate={(item) => onUpdateTag(item)}
                                tags={data?.detailConversation?.tags}
                            />}
                            trigger={["click"]}
                        >
                            <button>
                                <IconBase icon="tag-outline" size={16} color={Colors.gray[500]} />
                            </button>
                        </Dropdown>
                    </div>
                </div>
            </div>
            <div className="flex flex-col items-end">
                {/* <TextIcon icon="takecare-outline" label="Nghĩa Trần" size="medium" /> */}

                <Row>
                    <Tooltip title={<span className="text-gray-700 text-xs">{t("check_spam")}</span>} trigger={["hover"]}
                        color={Colors.white}
                    >
                        <button
                            onClick={() => onUpdateConversation(TypeAction.is_spam)}
                            className="w-7 h-7 hover:bg-gray-200  rounded-full">
                            <IconBase icon="spam-outline" size={16}
                                color={data?.detailConversation?.is_spam ? Colors.red[400] : Colors.gray[700]} />
                        </button>
                    </Tooltip>
                    <Tooltip title={<span className="text-gray-700 text-xs">{t("follow_conversation")}</span>} trigger={["hover"]}
                        color={Colors.white}
                    >
                        <button className="w-7 h-7 hover:bg-gray-200  rounded-full"
                            onClick={() => onUpdateConversation(TypeAction.is_track)}
                        >
                            <IconBase icon="star-outline" size={16}
                                color={data?.detailConversation?.is_track ? Colors.orange[400] : Colors.gray[700]} />
                        </button>
                    </Tooltip>
                    <Tooltip title={<span className="text-gray-700 text-xs">{data?.detailConversation?.is_seen ? t("read") : t("unread_conversation")}</span>} trigger={["hover"]}
                        color={Colors.white}
                    >
                        <button className="w-7 h-7 hover:bg-gray-200  rounded-full"
                            onClick={() => onUpdateConversation(TypeAction.is_seen)}
                        >
                            <IconBase icon="mail-outline" size={16}
                                color={data?.detailConversation?.is_seen ? Colors.blue[400] : Colors.gray[700]} />

                        </button>
                    </Tooltip>
                    <Tooltip title={<span className="text-gray-700 text-xs">{t("warning")}</span>} trigger={["hover"]}
                        color={Colors.white}
                    >
                        <button className="w-7 h-7 hover:bg-gray-200  rounded-full"
                            onClick={() => onUpdateConversation(TypeAction.is_important)}
                        >
                            <IconBase icon="important-outline" size={16}
                                color={data?.detailConversation?.is_important ? Colors.red[400] : Colors.gray[700]} />

                        </button>
                    </Tooltip>
                    <Tooltip title={<span className="text-gray-700 text-xs">{t("move_done")}</span>} trigger={["hover"]}
                        color={Colors.white}
                    >
                        <button className="w-7 h-7 hover:bg-gray-200  rounded-full"
                            onClick={() => onUpdateConversation(TypeAction.is_done)}
                        >
                            <IconBase icon="done-outline" size={16}
                                color={data?.detailConversation?.is_done ? Colors.green[400] : Colors.gray[700]} />
                        </button>
                    </Tooltip>
                </Row>
                <div className="flex flex-row items-center space-x-2">
                    {data?.detailConversation?.tags?.map((tag, index) =>
                        <div key={index} className="flex flex-row space-x-1 items-center">
                            <IconBase icon="tag-outline" size={12} color={tag.color || Colors.gray[500]} />
                            <span className="text-xs" style={{ color: tag.color || Colors.gray[500] }}>{!isFull ? tag.short_name : tag.name}</span>
                        </div>
                    )}
                    {data?.detailConversation?.tags && data?.detailConversation?.tags.length > 0 &&
                        <button onClick={() => setFull(!isFull)} className="text-blue-400 rounded px-2">
                            <span>{isFull ? t("hidden") : t("full")}</span>
                        </button>
                    }
                </div>
            </div>
        </div>
    );
})