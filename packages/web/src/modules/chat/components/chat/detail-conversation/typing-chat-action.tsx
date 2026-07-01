import { Dropdown } from "antd";
import classNames from "classnames";
import { getColorFromId } from "core-common";
import { MessageTypeModel } from "core-model";
import { SelectFileCase } from "core-modules";
import { useCoreStores } from "core-store";
import EmojiPicker from 'emoji-picker-react';
import { observer } from "mobx-react";
import { memo, useEffect, useReducer, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import TextareaAutosize from 'react-textarea-autosize';
import { IMessageParam, useMessageContext } from "src/context/chat/message-context";
import { Colors } from "web-assets";
import { ButtonIcon, IconBase, ImageView } from "web-components";
import { SelectMessageTemplate } from "./select-message-template";
interface IProps {
    conversation_id: number;
}
export const TypingChatAction = observer(({ conversation_id }: IProps) => {
    const [t] = useTranslation("chat");
    const { sessionStore } = useCoreStores()
    const [showEmoji, setShowEmoji] = useState<boolean>(false)
    const [showMessageTemplate, setShowMessageTemplate] = useState<boolean>(false)
    const { sendMessage, sendPhotoMessage, conversation, data, uploadFile } = useMessageContext()
    const textRef = useRef<any>()
    const [, forceUpdate] = useReducer(x => x + 1, 0);
    const onSelectFiles = async () => {
        const uc = new SelectFileCase("file", true);
        let res = await uc.process();
        if (res && res.length > 0) {

            let resFiles = await uploadFile(res);
            if (resFiles && resFiles.status) {
                textRef.current.value = resFiles.data.url
                onSendMessage(conversation_id);
            }
        }
    }

    const onSelectImages = async () => {
        const uc = new SelectFileCase("image", true);
        let res = await uc.process();
        if (res && res.length > 0) {
            for (let i = 0; i < res.length; i++) {
                let resFiles = await uploadFile([res[i]]);
                if (resFiles && resFiles.status) {
                    let param: IMessageParam = {
                        text: "",
                        conversation_id,
                        reply_message_id: undefined,
                        photo_id: resFiles.data.id
                    }
                    sendPhotoMessage(param);
                }
            }
        }
    }

    const onSendMessage = (conversation_id,) => {
        let paramMessage: IMessageParam = {
            text: textRef.current.value, conversation_id,
            reply_message_id: undefined,
        }
        if (data.replyMessage) {
            paramMessage.reply_message_id = String(data.replyMessage.id);
        }
        sendMessage(paramMessage);
        textRef.current.value = "";
        data.replyMessage = undefined;
    }

    useEffect(() => {
        const keyDownHandler = event => {
            // console.log('User pressed: ', event.key);
            if (event.keyCode == 13 && !event.shiftKey) {
                event.preventDefault();
                onSendMessage(conversation_id)
                forceUpdate();
            }
        };
        document.addEventListener('keydown', keyDownHandler);
        return () => {
            document.removeEventListener('keydown', keyDownHandler);
        };
    }, [conversation_id]);

    // if (!conversation || !conversation.is_active) {
    //     return <div className="w-full flex py-3 justify-center items-center">
    //         <span className="italic text-red-400">{t("account_disconnection_or_block")}</span>
    //     </div>
    // }
    let userReply = data?.conversation?.users?.find(x => x.sns_friend_id === data?.replyMessage?.from_sns_id);
    return (
        <div className="flex-none p-3 w-full  flex flex-row">
            <div className={classNames("border rounded-lg w-full h-full ", { "bg-gray-100 bg-opacity-100": !conversation || !conversation.is_active })}>
                <div className="flex flex-row w-full space-x-3 p-3">
                    <div className="flex-none ">
                        {sessionStore.profile?.avatar_image_id ?
                            <ImageView id={sessionStore.profile.avatar_image_id}
                                className="rounded-full w-8 h-8 flex-none "
                            />
                            :
                            <Avatar fullname={sessionStore.profile?.fullname} id={sessionStore.profile?.id} />
                        }
                    </div>
                    <div className="flex flex-col w-full">
                        {data.replyMessage &&
                            <div className="relative mb-1 flex flex-row items-center bg-gray-100 w-full p-2 rounded-lg space-x-2">
                                <div className="h-full w-[2px] bg-blue-300" />
                                {data.replyMessage.message_type == MessageTypeModel.IMAGE &&
                                    <img src={data.replyMessage.attach?.url} className="w-9 h-9 flex-none rounded" />
                                }
                                <div>
                                    <div className="space-x-2">
                                        <span className="text-xs text-gray-700">{t("reply_message")}</span>
                                        <span className="font-medium">{userReply?.name}</span>
                                    </div>
                                    {data.replyMessage.message_type == MessageTypeModel.IMAGE &&
                                        <span className="text-xs text-gray-500">[{t("image")}]</span>
                                    }
                                    {data.replyMessage.message_type == MessageTypeModel.TEXT &&
                                        <span className="text-xs text-gray-500">{data.replyMessage.content}</span>
                                    }
                                </div>
                                <button className="absolute right-1 top-0"
                                    onClick={() => data.replyMessage = undefined}
                                >
                                    <IconBase icon="close" size={16} color={Colors.gray[500]} />
                                </button>
                            </div>
                        }
                        <TextareaAutosize
                            disabled={!conversation || !conversation.is_active}
                            // value={text}
                            placeholder={t("enter_message")!}
                            className="w-full min-h-[62px] max-h-[150px] bg-transparent outline-none"
                            // onChange={(e) => setText(e.target.value)}
                            ref={textRef}
                        />
                    </div>
                </div>
                <div className="flex flex-row items-center justify-end">
                    <Dropdown trigger={["click"]}
                        placement="topRight"
                        arrow
                        open={showMessageTemplate}
                        onOpenChange={(value) => setShowMessageTemplate(value)}
                        dropdownRender={() => <SelectMessageTemplate
                            onSelect={(item) => {
                                textRef.current.value = item.content;
                                setShowMessageTemplate(false)
                            }}
                        />}
                    >
                        <ButtonIcon icon="sms-outline" size="small" />
                    </Dropdown>
                    <ButtonIcon icon="link-outline" size="small"
                        onClick={onSelectFiles}
                        disabled={!conversation || !conversation.is_active}
                    />
                    <Dropdown trigger={["click"]}
                        placement="top"
                        disabled={!conversation || !conversation.is_active}
                        dropdownRender={() => <EmojiPicker
                            onEmojiClick={(emoji) => { textRef.current.value = textRef.current.value + " " + emoji.emoji }} />}
                        open={showEmoji}
                        onOpenChange={(value) => setShowEmoji(value)}
                    >
                        <ButtonIcon icon="emoji-outline" size="small" />
                    </Dropdown>
                    <ButtonIcon
                        disabled={!conversation || !conversation.is_active}
                        icon="uploadimage-outline" size="small"
                        onClick={onSelectImages}
                    />
                    <ButtonIcon
                        disabled={!conversation || !conversation.is_active}
                        icon="like-outline" size="small" />
                </div>
            </div>
        </div>
    );
})


const Avatar = memo(({ fullname, id }: { fullname?: string, id?: number }) => {
    return <div style={{ backgroundColor: getColorFromId(id!) }}
        className='w-8 h-8 rounded-full flex justify-center items-center flex-none'>
        <span className='text-[24px] text-white font-medium'>{fullname?.charAt(0).toLocaleUpperCase()}</span>
    </div>
}, (prev, next) => prev.fullname === next.fullname || prev.id === next.id)