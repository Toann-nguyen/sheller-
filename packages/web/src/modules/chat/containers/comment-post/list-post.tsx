import { Tooltip } from "antd";
import classNames from "classnames";
import { observer } from "mobx-react";
import moment from "moment";
import { useTranslation } from "react-i18next";
import { useManagerCommentPostContext } from "src/context/chat/manager-comment-post-context";
import { usePostCommentContext } from "src/context/chat/post-comment-context";
interface IProps {
}
export const ListPost = observer(({ }: IProps) => {
    const [t] = useTranslation("chat");
    const { data } = usePostCommentContext();
    const manager = useManagerCommentPostContext()
    return (
        <div className="w-[340px] overflow-y-auto flex-none border-r flex flex-col" style={{ minHeight: 0 }}>
            {data?.list.map((item) =>
                <div
                    onClick={() => manager.data!.detailPost = item}
                    className={classNames("flex flex-row p-3 border-b space-x-3 hover:bg-gray-50 cursor-pointer",
                        { "bg-gray-50": manager.data?.detailPost?.id === item.id }
                    )}>
                    <div className="flex-none relative">
                        <img src={item.photo || item.from?.avatar} className="w-[58px] h-[58px] rounded-full" />
                        <img src={"/images/icons-new/icon-facebook.png"} className="w-5 h-5 rounded-full absolute right-0 bottom-0 z-10 border-2 border-white" />
                    </div>
                    <div className="flex flex-col w-full overflow-hidden">
                        <div className="flex flex-row justify-between ">
                            <Tooltip title={item.content}
                            >
                                <span className="text-lmd text-gray-900 w-2/3 truncate text-ellipsis">{item.content}</span>
                            </Tooltip>
                            <span className="text-xs text-gray-500">{moment(item.created_at).format('HH:mm DD/MM/YY')}</span>
                        </div>
                        {item.latest_comment &&
                            <div className="truncate text-ellipsis">
                                <span className="text-lxs ">{item.latest_comment?.from?.name} - {item.latest_comment?.content}</span>
                            </div>
                        }
                    </div>
                </div>
            )}
        </div>
    );
})