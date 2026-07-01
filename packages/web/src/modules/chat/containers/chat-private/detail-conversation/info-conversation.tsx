import { getLastName, uuidToColor } from "core-common";
import { SelectFileCase } from "core-modules";
import { useCoreStores } from "core-store";
import { observer } from "mobx-react";
import { memo, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { Conversation, useActionConversation, useSendMedia, useVrmWsConnector } from "react-vrm-ws-connector";
import { MemberInConversation } from "src/modules/chat/components/chat-private/info-conversation/member-in-conversation";
import { v4 } from "uuid";
import { Colors } from "web-assets";
import { CollapseExtend, IconBase, Row } from "web-components";
import { ChangeNicknameConversation } from "./change-nickname-conversation/change-nickname-conversation";
import { ListMediaFileConversation } from "./list-media-conversation";
import { ModalMessagePin } from "./modal-message-pin/modal-message-pin";
import { RenameConversation } from "./rename-conversation/rename-conversation";
interface IProps {
}
export const InfoConversation = observer(({ }: IProps) => {

    const { activeConversation, setActiveConversation } = useVrmWsConnector();
    const { sessionStore } = useCoreStores();
    const [t] = useTranslation("chat");
    const [isOpenInfo, setIsOpenInfo] = useState(false);
    const [isOpenMedia, setIsOpenMedia] = useState(false);
    const [isOpenSetting, setIsOpenSetting] = useState(false);
    const [isMember, setMember] = useState(false);
    const [isCustom, setCustom] = useState(false);
    const messagePinRef = useRef<any>();
    const [typeShowMediaFile, setTypeShowMediaFile] = useState<"MEDIA" | "FILE">();
    const { presignedUpload, uploadFiles } = useSendMedia();
    const { changeAvatarConversation } = useActionConversation();

    const onChangeAvatar = async () => {
        try {
            const uc = new SelectFileCase("image", false);
            let res = await uc.process();
            if (res && res.length > 0) {
                let filesTemp = Array.from(res)

                for (let index = 0; index < filesTemp.length; index++) {
                    const element = filesTemp[index];
                    let resPresigned = await presignedUpload({
                        conversationId: activeConversation!.conversationId,
                        userId: sessionStore.profile!.meet_id!,
                        files: Array.from([element]),
                    })
                    if (resPresigned) {
                        let resUpload = await uploadFiles(resPresigned.data, Array.from([element]));
                        if (resUpload) {
                            let res = await changeAvatarConversation(activeConversation!, resPresigned.data[0].id)
                            if (res) {
                                setActiveConversation({
                                    ...activeConversation,
                                    conversationImage: resPresigned.data[0].id
                                } as any);
                            }
                        }
                    }
                }

            }
        } catch (err) {
            console.log('error onSelectImages', err)
        }

    }

    if (!activeConversation) return null;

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

    if (typeShowMediaFile) {
        return <ListMediaFileConversation onClose={() => setTypeShowMediaFile(undefined)} type={typeShowMediaFile} />
    }

    return (
        <div className="w-[320px] h-full flex flex-col flex-none border-l">
            <div className="flex flex-col justify-center items-center p-3 space-y-2">
                <Avatar item={activeConversation} />
                <div className="flex flex-row items-center">
                    <span className="text-black text-llg font-medium text-left mr-2">{renderConversationName()}</span>
                </div>
            </div>
            <Row className="space-x-2 justify-center items-center">
                <button className="w-7 h-7 bg-gray-50 flex flex-row justify-center items-center rounded-full">
                    <IconBase icon="notification-outline" size={16} color={Colors.gray[500]} />
                </button>
                <button className="w-7 h-7 bg-gray-50 flex flex-row justify-center items-center rounded-full">
                    <IconBase icon="search-outline" size={16} color={Colors.gray[500]} />
                </button>
            </Row>
            <div className="mt-4">
                <div onClick={() => setIsOpenInfo(!isOpenInfo)} className="cursor-pointer flex flex-row items-center justify-between px-3 h-10">
                    <span className="font-medium">{t("info_chat_conversation")}</span>
                    <IconBase icon={!isOpenInfo ? "arrowdown" : "arrowup"} size={16} color={Colors.gray[500]} />
                </div>
                <CollapseExtend
                    isOpen={isOpenInfo}
                >
                    <div className="flex flex-col">
                        <div onClick={() => messagePinRef.current?.open()}
                            className="cursor-pointer flex flex-row items-center space-x-2 px-3 h-10">
                            <IconBase icon={"pin-outline"} size={16} color={Colors.gray[700]} />
                            <span className="font-medium">{t("message_pin")}</span>
                        </div>
                    </div>
                </CollapseExtend>

                <>
                    <div onClick={() => setCustom(!isCustom)} className="cursor-pointer flex flex-row items-center justify-between px-3 h-10">
                        <span className="font-medium">{t("custom_conversation")}</span>
                        <IconBase icon={!isCustom ? "arrowdown" : "arrowup"} size={16} color={Colors.gray[500]} />
                    </div>
                    <CollapseExtend
                        isOpen={isCustom}
                    >

                        <div className="flex flex-col">

                            {activeConversation.type === "GROUP" &&
                                <>
                                    <RenameConversation />
                                    <div onClick={onChangeAvatar}
                                        className="cursor-pointer flex flex-row items-center space-x-2 px-3 h-10">
                                        <IconBase icon={"image-outline"} size={16} color={Colors.gray[700]} />
                                        <span className="font-medium">{t("change_avatar_conversation")}</span>
                                    </div>
                                </>
                            }
                            <ChangeNicknameConversation />
                        </div>
                    </CollapseExtend>
                </>

                {activeConversation.type === "GROUP" &&
                    <>
                        <div onClick={() => setMember(!isMember)} className="cursor-pointer flex flex-row items-center justify-between px-3 h-10">
                            <span className="font-medium">{t("member_in_conversation")}</span>
                            <IconBase icon={!isMember ? "arrowdown" : "arrowup"} size={16} color={Colors.gray[500]} />
                        </div>
                        <CollapseExtend
                            isOpen={isMember}
                        >
                            <div className="flex flex-col">
                                <MemberInConversation />
                            </div>
                        </CollapseExtend>
                    </>
                }
                <div onClick={() => setIsOpenMedia(!isOpenMedia)}
                    className="cursor-pointer flex flex-row items-center justify-between px-3 h-10">
                    <span className="font-medium">{t("media_file")}</span>
                    <IconBase icon={!isOpenMedia ? "arrowdown" : "arrowup"} size={16} color={Colors.gray[500]} />
                </div>
                <CollapseExtend
                    isOpen={isOpenMedia}
                >
                    <div className="flex flex-col">
                        <div onClick={() => setTypeShowMediaFile("MEDIA")}
                            className="cursor-pointer flex flex-row items-center space-x-2 px-3 h-10">
                            <IconBase icon={"image-outline"} size={16} color={Colors.gray[700]} />
                            <span className="font-medium">{t("image_file")}</span>
                        </div>
                        <div onClick={() => setTypeShowMediaFile("FILE")}
                            className="cursor-pointer flex flex-row items-center space-x-2 px-3 h-10">
                            <IconBase icon={"attachfile-outline"} size={16} color={Colors.gray[700]} />
                            <span className="font-medium">{t("file")}</span>
                        </div>
                    </div>
                </CollapseExtend>
                <div onClick={() => setIsOpenSetting(!isOpenSetting)}
                    className="cursor-pointer flex flex-row items-center justify-between px-3 h-10">
                    <span className="font-medium">{t("setting_support")}</span>
                    <IconBase icon={!isOpenSetting ? "arrowdown" : "arrowup"} size={16} color={Colors.gray[500]} />
                </div>

            </div>
            <ModalMessagePin ref={messagePinRef} />
        </div>
    );
})



const Avatar = memo(({ item }: { item: Conversation }) => {
    const { sessionStore } = useCoreStores()
    if (item.participants.length > 2) {
        const participants = item?.participants?.filter(x => x.userId !== sessionStore.profile?.meet_id && !!x.userId);
        return (
            <div className="w-[80px] h-[80px] relative">
                <div
                    style={{ backgroundColor: uuidToColor(participants[0]?.userId || v4()) }}
                    className="w-[55px] h-[55px] rounded-full top-0 right-0 border absolute text-white flex-none justify-center items-center flex border-gray-200">
                    <span className="font-medium text-[40px]">{getLastName(participants[0]?.name)?.charAt(0).toLocaleUpperCase()}</span>
                </div>
                <div
                    style={{ backgroundColor: uuidToColor(participants[1]?.userId || v4()) }}
                    className="w-[55px] h-[55px] rounded-full bottom-0 left-0 border absolute text-white flex-none justify-center items-center flex border-gray-200">
                    <span className="font-medium text-[40px]">{getLastName(participants[1].name)?.charAt(0).toLocaleUpperCase()}</span>
                </div>
            </div>
        )
    } else {
        const participants = item?.participants?.filter(x => x.userId !== sessionStore.profile?.meet_id && !!x.userId);
        return (
            <div
                style={{ backgroundColor: uuidToColor(participants[0].userId) }}
                className="w-[80px] h-[80px] rounded-full border text-white flex-none justify-center items-center flex">
                <span className="font-medium text-[50px]">{getLastName(participants[0].name)?.charAt(0).toLocaleUpperCase()}</span>
            </div>
        )
    }

}, (prev, next) => false)