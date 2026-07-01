import { Dropdown } from "antd";
import { FileUploadMapping } from "core-model";
import { SelectFileCase, useChatPrivateContext } from "core-modules";
import { useCoreStores } from "core-store";
import EmojiPicker from "emoji-picker-react";
import { observer } from "mobx-react";
import { useCallback, useEffect, useReducer, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import TextareaAutosize from 'react-textarea-autosize';
import { OMEETMessageType, useActionMessage, useSendMedia, useVrmWsConnector } from "react-vrm-ws-connector";
import { Colors } from "web-assets";
import { IconBase } from "web-components";
import { ListFileTyping } from "./item-message/list-file-typing";


interface IProps {
    // activeConversation: Conversation
}
export const TypingChatAction = observer(({ }: IProps) => {
    const [t] = useTranslation("chat");
    const { sessionStore } = useCoreStores()
    const [showEmoji, setShowEmoji] = useState<boolean>(false)
    const textRef = useRef<any>()
    const [, forceUpdate] = useReducer(x => x + 1, 0);
    const { activeConversation } = useVrmWsConnector();
    const { presignedUpload, uploadFiles } = useSendMedia()
    const { data } = useChatPrivateContext();
    const [files, setFiles] = useState<FileUploadMapping[]>([]);
    const fileRefs = useRef<FileUploadMapping[]>([]);
    const [value, setValue] = useState<string>("");
    const { sendMessage, sendMessageFile } = useActionMessage();

    const onSendMessage = useCallback(() => {
        if (fileRefs.current.length > 0) {
            onSendFile();
        } else {
            onSendContent();
        }
    }, [activeConversation])

    const onSendContent = () => {
        if (textRef.current.value && textRef.current.value.trim().length > 0) {
            sendMessage(textRef.current.value, data?.messageReply?.id);
            textRef.current.value = "";
            data!.messageReply = undefined;
            forceUpdate();
        }
    }

    const onSendFile = async () => {
        let checkListImage = fileRefs.current.filter(x => x.file.type.includes("image"))
        if (checkListImage.length > 0 && fileRefs.current.length !== checkListImage.length) {
            for (let index = 0; index < fileRefs.current.length; index++) {
                sendMessageFile([fileRefs.current[index].id!], data?.messageReply?.id);
            }
        } else {
            let ids: string[] = fileRefs.current.map(x => x.id!);
            sendMessageFile(ids, data?.messageReply?.id);
        }
        if (textRef.current.value) {
            setTimeout(() => {
                onSendContent();
            }, 500)
        }
        setTimeout(() => {
            textRef.current.value = "";
            data!.messageReply = undefined;
            fileRefs.current = [];
            setFiles([]);
        }, 1000)
    }

    const onSelectFiles = async () => {
        try {
            const uc = new SelectFileCase("file", true);
            let res = await uc.process();
            if (res && res.length > 0) {
                let filesTemp: FileUploadMapping[] = Array.from(res).map(x => {
                    return { file: x }
                })

                fileRefs.current = [...fileRefs.current, ...filesTemp];
                setFiles([...fileRefs.current]);
                for (let index = 0; index < fileRefs.current.length; index++) {
                    const element = fileRefs.current[index];
                    let resPresigned = await presignedUpload({
                        conversationId: activeConversation!.conversationId,
                        userId: sessionStore.profile!.meet_id!,
                        files: Array.from([element.file]),
                    })
                    if (resPresigned) {
                        let resUpload = await uploadFiles(resPresigned.data, Array.from([element.file]));
                        if (resUpload) {
                            element.id = resPresigned.data[0].id;
                        }
                    }
                }

            }
        } catch (err) {
            console.log('error onSelectImages', err)
        }
    }

    const onLike = () => {
        
        sendMessage("1f44d");
        data!.messageReply = undefined;
        forceUpdate();
    }

    useEffect(() => {
        data!.messageReply = undefined
    }, [activeConversation?.conversationId])


    useEffect(() => {
        const keyDownHandler = event => {
            // console.log('User pressed: ', event.key);
            if (event.keyCode == 13 && !event.shiftKey) {
                event.preventDefault();
                onSendMessage();
            }
        };
        document.addEventListener('keydown', keyDownHandler);
        return () => {
            document.removeEventListener('keydown', keyDownHandler);
        };
    }, [activeConversation]);

    const renderReply = () => {
        if (!data?.messageReply) return null;
        const replyUser = activeConversation?.participants.find(x => x.userId === data?.messageReply?.createdBy);
        return <div className="relative border-t flex flex-row items-center w-full px-3 pt-2.5 justify-between">
            <div>
                <div className="space-x-1 text-llg">
                    <span className="font-medium text-gray-700">{t("reply_message")}</span>
                    <span className="font-medium">{replyUser?.userId === sessionStore.profile?.meet_id ? t("is_me") : replyUser?.name}</span>
                </div>
                {data?.messageReply.payload?.type == OMEETMessageType.MEDIA &&
                    <span className="line-clamp-1 text-gray-500">[{t("image")}]</span>
                }
                {data?.messageReply.payload?.type == OMEETMessageType.TEXT &&
                    <span className="line-clamp-1 text-gray-500">{data?.messageReply.payload.content}</span>
                }
            </div>
            <button
                onClick={() => data.messageReply = undefined}
                className="w-[28px] h-[28px] flex-none flex justify-center items-center hover:bg-gray-50 rounded-full">
                <IconBase icon="close-outline" size={20} color={Colors.gray[500]} />
            </button>
        </div>
    }

    return (
        <div className="flex-none w-full flex flex-col">
            {renderReply()}
            <ListFileTyping files={files}
                onSelectFiles={onSelectFiles}
            />
            <div className="flex flex-row items-end w-full space-x-3 py-3 px-1">
                <div className="flex flex-row items-center">
                    <div className="w-[36px] h-[36px] flex-none flex justify-center items-center">
                        <button className="w-[28px] h-[28px] flex-none flex justify-center items-center hover:bg-gray-50 rounded-full">
                            <IconBase icon="add" size={20} color={Colors.blue[400]} />
                        </button>
                    </div>
                    <div className="flex flex-row items-center space-x-1">
                        <button
                            onClick={onSelectFiles}
                            className="w-[28px] h-[28px] flex-none flex justify-center items-center hover:bg-gray-50 rounded-full">
                            <IconBase icon="upload" size={20} color={Colors.blue[400]} />
                        </button>
                        <button
                            // onClick={onSelectImages}
                            className="w-[28px] h-[28px] flex-none flex justify-center items-center hover:bg-gray-50 rounded-full">
                            <IconBase icon="sticker" size={20} color={Colors.blue[400]} />
                        </button>
                        <button
                            // onClick={onSelectImages}
                            className="w-[28px] h-[28px] flex-none flex justify-center items-center hover:bg-gray-50 rounded-full">
                            <IconBase icon="gif" size={20} color={Colors.blue[400]} />
                        </button>
                    </div>
                </div>
                <div className="flex flex-row items-end w-full bg-gray-50 rounded-[20px]">
                    <div className="min-h-[36px] flex flex-row items-center w-full py-1">
                        <TextareaAutosize
                            onChange={(e) => setValue(e.target.value)}
                            placeholder={"Aa"}
                            className="w-full max-h-[150px] pl-3 bg-transparent outline-none"
                            ref={textRef}
                        />
                    </div>
                    <Dropdown trigger={["click"]}
                        placement="top"

                        dropdownRender={() => <EmojiPicker
                            onEmojiClick={(emoji) => { textRef.current.value = textRef.current.value + " " + emoji.emoji }} />}
                        open={showEmoji}
                        onOpenChange={(value) => setShowEmoji(value)}
                    >
                        <div className="py-1 pr-1">
                            <button className="w-[28px] h-[28px] flex-none flex justify-center items-center hover:bg-gray-100 rounded-full">
                                <IconBase icon="emoji" size={20} color={Colors.blue[400]} />
                            </button>
                        </div>
                    </Dropdown>
                </div>
                <div className="w-[36px] h-[36px] flex-none flex justify-center items-center">

                    <button
                        onClick={(value.length > 0 || files.length > 0) ? onSendMessage : onLike}
                        className="w-[28px] h-[28px] flex-none flex justify-center items-center hover:bg-gray-50 rounded-full">
                        <IconBase icon={(value.length > 0 || files.length > 0) ? "send" : "like"} size={20} color={Colors.blue[400]} />
                    </button>
                </div>
            </div>
        </div>
    );
})
