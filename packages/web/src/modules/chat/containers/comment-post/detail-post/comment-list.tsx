import classNames from "classnames";
import Linkify from "linkify-react";
import { observer } from "mobx-react";
import moment from "moment";
import { useRef } from "react";
import { useTranslation } from "react-i18next";
import { useCommentContext } from "src/context/chat/comment-context";
import { useManagerCommentPostContext } from "src/context/chat/manager-comment-post-context";
import { hideLoading, showLoading } from "web-common";
import { TypingComment } from "./typing-comment";
interface IProps {
}
export const ListComment = observer(({ }: IProps) => {

    const { data } = useCommentContext();

    return (
        <div className="bg-white flex-none border-r flex flex-col pt-4" style={{ minHeight: 0 }}>
            {data?.list.map((item, index) =>
                <ItemComment item={item} key={index} />
            )}
        </div>
    );
})

const ItemComment = observer(({ item }) => {
    const [t] = useTranslation("post-comment");
    let typingRef = useRef<any>();
    const { data } = useManagerCommentPostContext();
    const commentContext = useCommentContext();
    const onHideComment = async (id) => {
        showLoading();
        let paramMessage = {
            sns_reply_id: id,
            account_id: data?.detailPost?.account_id,
        }
        await commentContext.toggleHideComment(paramMessage);
        hideLoading();
    }

    return <div>
        <div
            className={classNames("flex flex-row px-3 py-1 space-x-2", { "opacity-50": item.is_hide })}>
            <div className="flex-none">
                <img src={item.from?.avatar} className="w-8 h-8 rounded-full" />
            </div>
            <div className="flex flex-col space-y-1 items-start overflow-hidden">
                <div className="flex flex-col bg-gray-100 p-2 rounded-lg justify-start max-w-[90%]">
                    <span className="text-lmd font-medium">{item.from?.name}</span>
                    <Linkify>
                        <span className="text-lmd text-gray-900 break-words">{item.content}</span>
                    </Linkify>
                </div>
                <div className="space-x-4 flex flex-row items-center ">
                    <span className="text-xs text-gray-600">{moment(item.created_at).format('HH:mm DD/MM/YYYY')}</span>
                    <button
                        onClick={() => { typingRef.current.onFocus() }}
                    >
                        <span className="font-medium hover:underline text-gray-600">{t("reply")}</span>
                    </button>
                    {data?.detailPost?.from?.id !== item.from?.id &&
                        <>
                            <button>
                                <span className="font-medium hover:underline text-blue-500">{t("send_message")}</span>
                            </button>
                            <button onClick={() => {
                                onHideComment(item.sns_comment_id);
                            }}>
                                {item.is_hide ?
                                    <span className="font-medium hover:underline text-gray-600">{t("un_hide")}</span>
                                    :
                                    <span className="font-medium hover:underline text-gray-600">{t("hide")}</span>
                                }
                            </button>
                        </>
                    }
                </div>
            </div>
        </div>
        <div className="pl-10">
            {item.reply_comments.map((obj, i) =>
                <div key={i}
                    className={classNames("flex flex-row px-3 py-1 space-x-2", { "opacity-50": item.is_hide })}>
                    <div className="flex-none">
                        <img src={obj.from?.avatar} className="w-6 h-6 rounded-full" />
                    </div>
                    <div className="flex flex-col space-y-1 items-start">
                        <div className="flex flex-col bg-gray-100 p-2 rounded-lg justify-start">
                            <span className="text-lmd font-medium">{obj.from?.name}</span>
                            <Linkify>
                                <span className="text-lmd text-gray-900 break-words">{obj.content}</span>
                            </Linkify>
                        </div>
                        <div className="space-x-4 flex flex-row items-center ">
                            <span className="text-xs text-gray-600">{moment(obj.created_at).format('HH:mm DD/MM/YYYY')}</span>
                            <button
                                onClick={() => { typingRef.current.onFocus() }}
                            >
                                <span className="font-medium hover:underline text-gray-600">{t("reply")}</span>
                            </button>
                            {data?.detailPost?.from?.id !== item.from?.id &&
                                <>
                                    <button>
                                        <span className="font-medium hover:underline text-blue-500">{t("send_message")}</span>
                                    </button>
                                    <button onClick={() => {
                                        onHideComment(obj.sns_comment_id);
                                    }}>
                                        {obj.is_hide ?
                                            <span className="font-medium hover:underline text-gray-600">{t("un_hide")}</span>
                                            :
                                            <span className="font-medium hover:underline text-gray-600">{t("hide")}</span>
                                        }

                                    </button>
                                </>
                            }
                        </div>
                    </div>
                </div>
            )}
            <TypingComment commentId={item.sns_comment_id} ref={typingRef} />
        </div>
    </div>
})