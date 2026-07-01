import { mdiDotsVertical } from "@mdi/js";
import { Icon } from "@mdi/react";
import { Dropdown } from "antd";
import { TaskCommentModel, TaskModel } from "core-model";
import { TaskAPI } from "core-server";
import { observer } from "mobx-react";
import moment from "moment";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { hideLoading, showLoading } from "web-common";
import { ImageView } from "web-components";
import { CreateCommentTask } from "./create-comment-task";

interface IProps {
    detail?: TaskModel;

}
export const CommentTask = observer(({ detail }: IProps) => {
    const [t] = useTranslation("task");
    const [comments, setComments] = useState<TaskCommentModel[]>([]);
    const getSubTasks = async () => {
        let data = []
        let res = await TaskAPI.getComments(detail?.id);
        if (res.Status) {
            data = res.Data.data;
        }
        setComments(data);
    }

    useEffect(() => {
        if (detail?.id)
            getSubTasks();
    }, [detail?.id])

    const callBack = (item) => {
        setComments([...comments, item])
    }

    const onDeleteInList = (item) => {
        let index = comments.findIndex(x => x.id === item.id);
        if (index !== -1) {
            comments.splice(index, 1);
            setComments([...comments]);
        }
    }

    return <div className="bg-gray-50 px-3 w-full h-full pb-3">
        <div className="h-9 items-center flex flex-row">
            <span className="font-medium">{t("comment")}</span>
        </div>
        {comments.length === 0 &&
            <div className="w-full h-20 flex flex-col justify-center items-center">
                <span>{t("no_comment")}</span>
            </div>
        }
        <div className="flex flex-col space-y-4">
            {comments.map((item) =>
                <ItemComment item={item} key={item.id} onDeleteCallBack={onDeleteInList} />
            )}
        </div>
        <CreateCommentTask detail={detail} callBackData={callBack} />
    </div>
})

interface ICommentProps {
    item: TaskCommentModel;
    onDeleteCallBack: (item) => void;
}
const ItemComment = ({ item, onDeleteCallBack }: ICommentProps) => {
    const [t] = useTranslation("task");
    const [isEdit, setIsEdit] = useState(false);
    const [inputEdit, setInputEdit] = useState('');
    const onDelete = async () => {
        showLoading();
        let res = await TaskAPI.deleteComment(item.id);
        hideLoading();
        if (res.Status) {
            onDeleteCallBack(item);
        }
    }

    const onUpdateComment = async () => {
        showLoading();
        let param = {
            id: item.id,
            content: inputEdit
        }
        let res = await TaskAPI.updateComment(param);
        hideLoading();
        if (res.Status) {
            item.content = inputEdit;
            setIsEdit(false);
        }
    }

    return <div className="flex flex-row space-x-2">
        <div className="flex-none flex">
            {item?.avatar_image_id ?
                <ImageView id={item.avatar_image_id} className="w-7 h-7 flex-none object-cover rounded-full" />
                :
                <div className="w-7 h-7 rounded-full bg-white flex border justify-center items-center">
                    <span className="text-lmd">{item.created_by_name?.charAt(0)}</span>
                </div>
            }
        </div>
        <div className="flex flex-col space-y-2 w-full">
            <div className="flex flex-row w-full items-center justify-between">
                <div className="flex flex-row items-center space-x-1">
                    <span className="font-medium">{item.created_by_name}</span>
                    <span> - </span>
                    <span className="text-xs text-gray-500">{moment(item.created_at).fromNow()}</span>
                </div>
                <Dropdown
                    menu={{
                        items: [
                            {
                                key: "edit",
                                label: t("edit"),
                                onClick: () => {
                                    setIsEdit(true)
                                    setInputEdit(JSON.parse(JSON.stringify(item.content)))
                                }
                            },
                            {
                                key: "delete",
                                label: t("delete"),
                                onClick: onDelete
                            }
                        ]
                    }}
                >
                    <button>
                        <Icon path={mdiDotsVertical} size={"16px"} />
                    </button>
                </Dropdown>
            </div>
            {isEdit ?
                <div className="flex flex-col w-full bg-white p-2">
                    <textarea
                        value={inputEdit}
                        onChange={(e) => setInputEdit(e.target.value)}
                        className="w-full h-14 focus:outline-none rounded-md" placeholder="Nhập bình luận" />
                    <div className="flex flex-row justify-end">
                        <button
                            onClick={onUpdateComment}
                            className="px-3 py-1 bg-blue-500 text-white rounded-md">{t("comment")}</button>
                    </div>
                </div>
                :
                <span className="text-gray-700">{item.content}</span>
            }

        </div>
    </div >
}