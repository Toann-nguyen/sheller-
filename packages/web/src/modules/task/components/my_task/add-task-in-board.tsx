import { mdiCircleOutline } from "@mdi/js";
import { Icon } from "@mdi/react";
import classNames from "classnames";
import { TYPE_TASK, TaskModel } from "core-model";
import { useMyTasksContext } from "core-modules";
import { observer } from "mobx-react";
import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { hideLoading, showLoading } from "web-common";
interface IAddTask {
    close: () => void;
    category?: any;
    forceUpdate: () => void;
    isFirstTask?: boolean;
    itemDarft?: TaskModel;
}
export const AddTaskInBoard = observer(({ isFirstTask, close, category, itemDarft, forceUpdate }: IAddTask) => {
    const [t] = useTranslation("task");
    const [task, setTask] = useState<TaskModel>(new TaskModel());
    const { addNewTask, filter } = useMyTasksContext();
    const inputRef = useRef<any>();
    useEffect(() => {
        if (isFirstTask) {
            task.type = filter?.type === "all" ? TYPE_TASK.PLANNING : filter?.type;
            task.category_id = category.id;
            task.is_first_cate = true;
        }
    }, [isFirstTask])

    useEffect(() => {
        if (itemDarft) {
            setTask(itemDarft)
        }
    }, [itemDarft])


    // Hàm để cập nhật kích thước của ô input
    const updateInputSize = () => {
        if (inputRef.current && task.subject?.length) {
            inputRef.current.size = Math.max(1, task.subject.length);
        }
    };

    useEffect(() => {
        updateInputSize();
    }, [task.subject]);

    const onAddTaskBlur = async () => {
        if (!task.subject) {
            close()
        } else {
            showLoading()
            await addNewTask(category, task);
            hideLoading()
            close()
        }
    }
    const handleKeyDown = async (event) => {
        if (event.key === 'Enter') {
            if (task.subject) {
                showLoading()
                await addNewTask(category, JSON.parse(JSON.stringify(task)));
                hideLoading()
                let newTask = new TaskModel();
                Object.assign(task, newTask);
                forceUpdate();
                inputRef.current.value = "";
            }
        }
    };

    return <div className="w-full mb-2 p-2 space-x-1 flex flex-row border bg-white rounded items-center text-gray-500">
        <Icon path={mdiCircleOutline} size={"20px"} color={Colors.gray[500]} />
        <input
            ref={inputRef}
            autoFocus
            className={classNames("text-orange-400 hover:border focus:border-none focus:outline-none",
                { "text-orange-400": filter?.type === TYPE_TASK.PLANNING },
                { "text-gray-700": filter?.type === TYPE_TASK.IMMEDIATELY },
            )}
            onChange={(e) => {
                task.subject = e.target.value;
            }}
            placeholder={t("enter_subject")!}
            value={task.subject}
            onBlur={onAddTaskBlur}
            onKeyDown={handleKeyDown}
        />
    </div>
})