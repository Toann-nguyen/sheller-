
import { sChatSocketService } from "core-service";
import { observer } from "mobx-react";
import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { useLocation } from "react-router-dom";
import { ManagerCommentPostContextProvider, useManagerCommentPostContext } from "src/context/chat/manager-comment-post-context";
import { PostCommentContextProvider } from "src/context/chat/post-comment-context";
import { DetailPost } from "../containers/comment-post/detail-post/detail-post";
import { ListPost } from "../containers/comment-post/list-post";
export const PostScreen = observer(() => {

    return (
        <ManagerCommentPostContextProvider>
            <ContentPost />
        </ManagerCommentPostContextProvider>
    );
})

export const ContentPost = observer(() => {
    const { data } = useManagerCommentPostContext();
    const [t] = useTranslation("chat");
    const location = useLocation();
    useEffect(() => {
        return () => {
            sChatSocketService.exitConversation()
        }
    }, [])

    return (
        <div className="w-full h-full flex flex-col " >
            <div className="flex flex-row w-full h-full relative" style={{ minHeight: 0 }}>
                <PostCommentContextProvider>
                    <ListPost />
                </PostCommentContextProvider>
                <DetailPost />
            </div>
        </div>
    );
})