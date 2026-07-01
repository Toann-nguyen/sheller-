import { observer } from "mobx-react";
import moment from "moment";
import { useManagerCommentPostContext } from "src/context/chat/manager-comment-post-context";
import { FullPostContent } from "./full-content-post";
import { TypingComment } from "./typing-comment";

export const PostContent = observer(({ }) => {
    const { data } = useManagerCommentPostContext();
    if (!data?.detailPost) return;
    return (
        <div className="flex flex-col w-full h-full">
            <div
                className="flex flex-row p-3 border-b space-x-3 hover:bg-gray-50 cursor-pointer">
                <div className="flex-none">
                    <img src={data?.detailPost.photo || data?.detailPost.from?.avatar} className="w-[48px] h-[48px] rounded-full" />
                </div>
                <div className="flex flex-col w-full justify-center">
                    <div className="flex flex-col justify-between overflow-hidden">
                        <span className="text-llg font-medium text-gray-900 w-2/3 truncate text-ellipsis">{data?.detailPost.content}</span>
                        <span className="text-xs text-gray-700">{moment(data?.detailPost.created_at).format('HH:mm DD/MM/YYYY')}</span>
                    </div>
                </div>
            </div>
            <div className="bg-gray-100 flex w-full h-full flex-col items-center py-6 overflow-y-auto">
                <FullPostContent />
            </div>
            <TypingComment />
        </div>
    );
})

