
import { observer } from "mobx-react";
import moment from "moment";
import { useTranslation } from "react-i18next";
import { useCommentContext } from "src/context/chat/comment-context";
import { useManagerCommentPostContext } from "src/context/chat/manager-comment-post-context";
import { Colors } from "web-assets";
import { IconBase } from "web-components";
import { ListComment } from "./comment-list";

export const FullPostContent = observer(({ }) => {
    const { data } = useManagerCommentPostContext();
    const commentContext = useCommentContext();
    const { t } = useTranslation('post-comment')
    if (!data?.detailPost) return;
    return (
        <div className="flex flex-col bg-white rounded w-[500px] h-full pb-6">
            <div className="flex flex-row space-x-3 p-3">
                <div className="flex-none">
                    <img src={data?.detailPost.photo || data?.detailPost.from?.avatar} className="w-10 h-10 rounded-full" />
                </div>
                <div className="flex flex-col w-full justify-center">
                    <div className="flex flex-col justify-between overflow-hidden space-y-1">
                        <span className="text-lmd font-medium text-gray-900 w-2/3 truncate text-ellipsis">{data.detailPost.from?.name}</span>
                        <span className="text-xs text-gray-700">{moment(data?.detailPost.timestamp).format('HH:mm DD/MM/YYYY')}</span>
                    </div>
                </div>
            </div>
            <div>
                {data.detailPost.content &&
                    <div className="px-3">
                        <span>{data.detailPost.content}</span>
                    </div>
                }
                {data.detailPost.photo &&
                    <img src={data.detailPost.photo} className="w-full full" />
                }
            </div>
            <div className="flex-none h-10 flex justify-end mx-3 border-b">
                <div className="flex flex-row items-center">
                    <span className="text-lxs">{commentContext.data?.list.length || 0}</span>
                    <IconBase icon="comment-outline" color={Colors.gray[500]} size={16} />
                </div>
            </div>
            <div className="border-b mx-3 py-0.5">
                <button className="w-1/3 py-2 space-x-2 hover:bg-gray-100 rounded">
                    <IconBase icon="like-outline" color={Colors.gray[600]} size={18} />
                    <span>{t("like")}</span>
                </button>
                <button className="w-1/3 py-2 space-x-2 hover:bg-gray-100 rounded">
                    <IconBase icon="comment-outline" color={Colors.gray[600]} size={18} />
                    <span>{t("comment")}</span>
                </button>
                <button className="w-1/3 py-2 space-x-2 hover:bg-gray-100 rounded">
                    <IconBase icon="share-outline" color={Colors.gray[600]} size={18} />
                    <span>{t("share")}</span>
                </button>
            </div>
            <ListComment />
        </div>
    );
})

