import { Tooltip } from "antd";
import { getLastName, uuidToColor } from "core-common";
import { DOMAIN_OMEET } from "core-config";
import { useChatPrivateContext } from "core-modules";
import { useCoreStores } from "core-store";
import { observer } from "mobx-react";
import { memo } from "react";
import { useTranslation } from "react-i18next";
import { Conversation, useActionMessage, useVrmWsConnector } from "react-vrm-ws-connector";
import { v4 } from "uuid";
import { Colors } from "web-assets";
import { IconBase, Row } from "web-components";

export const HeaderDetailConversation = observer(() => {
    const [t] = useTranslation("chat");
    const { activeConversation } = useVrmWsConnector();
    const { data } = useChatPrivateContext();
    const { sessionStore } = useCoreStores();
    const { sendMessage } = useActionMessage();

    const renderConversationName = () => {
        if (activeConversation?.participants && activeConversation?.participants?.length > 2) {
            if (activeConversation?.conversationName) {
                return activeConversation?.conversationName;
            } else {
                return activeConversation?.participants?.map(x => x?.name).join(', ');
            }
        } else {
            let user = activeConversation?.participants?.find(x => x?.userId !== sessionStore.profile?.meet_id);
            return user?.name;
        }
    }

    const onCreateMeetingRoom = () => {
        const url = DOMAIN_OMEET + "invite/" + v4();
        sendMessage(url)
    }

    return (
        <div className="px-3 py-2 h-[64px] border-b flex flex-row justify-between items-center flex-none">
            <div className="flex flex-row space-x-3 items-center">
                {activeConversation &&
                    <Avatar item={activeConversation} />
                }
                <div className="flex flex-col">
                    <div className="flex flex-row items-center">
                        <span className="text-black text-llg font-medium text-left mr-2">{renderConversationName()}</span>
                    </div>
                    {/* <div className="flex flex-row space-x-2">
                        <button>
                            <IconBase icon="female-outline" size={16} color={Colors.gray[500]} />
                        </button>
                        <button>
                            <IconBase icon="birthday-outline" size={16} color={Colors.gray[500]} />
                        </button>
                    </div> */}
                </div>
            </div>
            <div className="flex flex-col items-center">
                <Row className="space-x-2">
                    {/* <button className="w-7 h-7 hover:bg-gray-200  rounded-full"
                        onClick={() => { }}
                    >
                        <IconBase icon="call-outline" size={16}
                            color={Colors.gray[500]} />
                    </button>
                    <button className="w-7 h-7 hover:bg-gray-200  rounded-full"
                        onClick={() => { }}
                    >
                        <IconBase icon="videocall-outline" size={16}
                            color={Colors.gray[500]} />
                    </button> */}
                    <Tooltip title={t("create_meeting_room")}>
                        <button
                            className="w-7 h-7 hover:bg-gray-200  rounded-full"
                            onClick={() => { onCreateMeetingRoom() }}
                        >
                            <IconBase icon="facetoface" size={16}
                                color={Colors.gray[500]} />
                        </button>
                    </Tooltip>
                    <button className="w-7 h-7 hover:bg-gray-200  rounded-full"
                        onClick={() => { }}
                    >
                        <IconBase icon="tag-outline" size={16}
                            color={Colors.gray[500]} />
                    </button>
                    <button className="w-7 h-7 hover:bg-gray-200  rounded-full"
                        onClick={() => { }}
                    >
                        <IconBase icon="star-outline" size={16}
                            color={Colors.gray[500]} />
                    </button>
                    <button className="w-7 h-7 hover:bg-gray-200  rounded-full"
                        onClick={() => { }}
                    >
                        <IconBase icon="important-outline" size={16}
                            color={Colors.gray[500]} />
                    </button>
                    <button className="w-7 h-7 hover:bg-gray-200  rounded-full"
                        onClick={() => { data!.showInfo = !data!.showInfo }}
                    >
                        <IconBase icon="spam-outline" size={16}
                            color={Colors.gray[500]} />

                    </button>
                </Row>
            </div>
        </div>
    );
})

const Avatar = memo(({ item }: { item: Conversation }) => {
    const { sessionStore } = useCoreStores()
    if (item.participants.length > 2) {
        const participants = item?.participants?.filter(x => x.userId !== sessionStore.profile?.meet_id && !!x.userId);
        return (
            <div className="w-[40px] h-[40px] relative">
                <div
                    style={{ backgroundColor: uuidToColor(participants[0]?.userId || v4()) }}
                    className="w-[30px] h-[30px] rounded-full top-0 right-0 border absolute text-white flex-none justify-center items-center flex border-gray-200">
                    <span className="font-medium text-[20px]">{getLastName(participants[0]?.name)?.charAt(0).toLocaleUpperCase()}</span>
                </div>
                <div
                    style={{ backgroundColor: uuidToColor(participants[1]?.userId || v4()) }}
                    className="w-[30px] h-[30px] rounded-full bottom-0 left-0 border absolute text-white flex-none justify-center items-center flex border-gray-200">
                    <span className="font-medium text-[20px]">{getLastName(participants[1].name)?.charAt(0).toLocaleUpperCase()}</span>
                </div>
            </div>
        )
    } else {
        const participants = item?.participants?.filter(x => x.userId !== sessionStore.profile?.meet_id && !!x.userId);
        return (
            <div
                style={{ backgroundColor: uuidToColor(participants[0].userId) }}
                className="w-[40px] h-[40px] rounded-full border text-white flex-none justify-center items-center flex">
                <span className="font-medium text-[28px]">{getLastName(participants[0].name)?.charAt(0).toLocaleUpperCase()}</span>
            </div>
        )
    }

}, (prev, next) => false)