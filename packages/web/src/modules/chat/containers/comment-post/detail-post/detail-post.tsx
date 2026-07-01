import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { CommentContextProvider } from "src/context/chat/comment-context";
import { useManagerCommentPostContext } from "src/context/chat/manager-comment-post-context";
import { PostContent } from "./post-content";
interface IProps {
}
export const DetailPost = observer(({ }: IProps) => {
    const { data } = useManagerCommentPostContext();
    const [t] = useTranslation("post-comment");
    return (
        <div className="w-full h-full flex flex-col">
            <CommentContextProvider postId={data?.detailPost?.id}>
                <PostContent />
            </CommentContextProvider>

            {!data?.detailPost &&
                <div className="w-full h-full justify-center items-center flex">
                    <span className="font-medium text-gray-500 text-lg">{t("not_found")}</span>
                </div>
            }
        </div>
    );
})
