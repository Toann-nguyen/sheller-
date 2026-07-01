import { Dropdown } from "antd";
import classNames from "classnames";
import { SelectFileCase } from "core-modules";
import EmojiPicker from 'emoji-picker-react';
import { observer } from "mobx-react";
import { forwardRef, useEffect, useImperativeHandle, useReducer, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import TextareaAutosize from 'react-textarea-autosize';
import { useCommentContext } from "src/context/chat/comment-context";
import { useManagerCommentPostContext } from "src/context/chat/manager-comment-post-context";
import { IconBase } from "web-components";
interface IProps {
    commentId?: string;
}
export const TypingComment = observer(forwardRef(({ commentId }: IProps, ref) => {
    const [t] = useTranslation("post-comment");
    const [showEmoji, setShowEmoji] = useState<boolean>(false)
    const textRef = useRef<any>()
    const { data } = useManagerCommentPostContext();
    const { uploadFile, sendComment } = useCommentContext()
    const [, forceUpdate] = useReducer(x => x + 1, 0);

    const onFocus = () => {
        textRef.current.focus();
    }

    useImperativeHandle(ref, () => ({
        onFocus
    }))

    const onSelectFiles = async () => {
        const uc = new SelectFileCase("file", false);
        let res = await uc.process();
        if (res && res.length > 0) {
            let resFiles = await uploadFile(res);
            if (resFiles && resFiles.status) {
                textRef.current.value = resFiles.data.url
                onSendMessage(commentId || data?.detailPost?.sns_post_id);
            }
        }
    }

    const onSelectImages = async () => {
        const uc = new SelectFileCase("image", false);
        let res = await uc.process();
        if (res && res.length > 0) {
            let resFiles = await uploadFile(res);
            if (resFiles && resFiles.status) {
                textRef.current.value = resFiles.data.url
                onSendMessage(commentId || data?.detailPost?.sns_post_id);
            }
        }
    }

    const onSendMessage = (id) => {
        let paramMessage = {
            content: textRef.current.value,
            sns_reply_id: id,
            account_id: data?.detailPost?.account_id,
        }
        sendComment(paramMessage);
        textRef.current.value = "";
    }

    useEffect(() => {
        const keyDownHandler = event => {
            if (event.keyCode == 13 && !event.shiftKey) {
                event.preventDefault();
                if (!textRef.current.value) return;
                onSendMessage(commentId || data?.detailPost?.sns_post_id)
                forceUpdate();
            }
        };
        document.addEventListener('keydown', keyDownHandler);
        return () => {
            document.removeEventListener('keydown', keyDownHandler);
        };
    }, [commentId, data?.detailPost?.id]);

    return (
        <div className="flex-none p-2 bg-white w-full flex flex-row">
            <div className={classNames("rounded-lg w-full h-full ")}>
                <div className="flex flex-row w-full space-x-3">
                    <div className="rounded-full w-8 h-8 flex-none bg-white">
                        <img src={data?.detailPost?.from?.avatar}
                            className={classNames("rounded-full w-8 h-8 flex-none", { "h-6 w-6": commentId })}
                        />
                    </div>
                    <div className="flex flex-row w-full bg-gray-100 rounded-2xl items-center px-3">
                        <TextareaAutosize
                            // value={text}
                            placeholder={t("enter_comment")!}
                            className="w-full max-h-[150px] outline-none bg-transparent py-1"
                            // onChange={(e) => setText(e.target.value)}
                            ref={textRef}
                        />
                        <div className="flex flex-row items-center justify-end">
                            <button className="w-8 h-8"
                                onClick={onSelectFiles}
                            >
                                <IconBase icon="link-outline" size={16} />
                            </button>
                            <Dropdown trigger={["click"]}
                                placement="top"
                                dropdownRender={()=><EmojiPicker
                                    onEmojiClick={(emoji) => { textRef.current.value = textRef.current.value + " " + emoji.emoji }} />}
                                open={showEmoji}
                                onOpenChange={(value) => setShowEmoji(value)}
                            >
                                <button className="w-8 h-8">
                                    <IconBase icon="emoji-outline" size={16} />
                                </button>
                            </Dropdown>
                            <button className="w-8 h-8"
                                onClick={onSelectImages}
                            >
                                <IconBase icon="uploadimage-outline" size={16} />
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}))