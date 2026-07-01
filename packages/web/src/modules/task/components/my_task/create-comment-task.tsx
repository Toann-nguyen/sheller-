import { TaskCommentModel, TaskModel } from "core-model";
import { TaskAPI } from "core-server";
import { useCoreStores } from "core-store";
import { observer } from "mobx-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { hideLoading, showLoading } from "web-common";
import { ImageView } from "web-components";

interface IProps {
    detail?: TaskModel;
    callBackData: (item: TaskCommentModel) => void;
}
export const CreateCommentTask = observer(({ detail, callBackData }: IProps) => {
    const { sessionStore } = useCoreStores();
    const [t] = useTranslation("task");
    const [input, setInput] = useState("");

    const onSubmit = async () => {
        showLoading()
        let param = {
            task_id: detail?.id,
            content: input
        }
        let res = await TaskAPI.addComment(param);
        hideLoading()
        if (res.Status) {
            setInput('')
            callBackData(res.Data.data)
        }
    }

    const handleKeyDown = async (event) => {
        if (event.key === 'Enter') {
            if (input) {
                onSubmit()
            }
        }
    };

    return <div className="absolute bottom-0 left-0 right-0 h-[124px] w-full bg-gray-50 border-t">
        <div className="flex flex-row p-3 space-x-3">
            <div className="flex-none">
                {sessionStore.profile?.avatar_image_id ?
                    <ImageView id={sessionStore.profile?.avatar_image_id} className="w-8 h-8 flex-none object-cover rounded-full" />
                    :
                    <div className="w-8 h-8 rounded-full bg-white flex border justify-center items-center">
                        <span className="text-lmd">{sessionStore.profile?.fullname?.charAt(0)}</span>
                    </div>
                }
            </div>
            <div className="flex flex-col w-full bg-white p-2">
                <textarea
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    className="w-full h-14 focus:outline-none rounded-md" placeholder="Nhập bình luận" />
                <div className="flex flex-row justify-end">
                    <button
                        onClick={onSubmit}
                        className="px-3 py-1 bg-blue-500 text-white rounded-md">{t("comment")}</button>
                </div>
            </div>
        </div>
    </div>
})