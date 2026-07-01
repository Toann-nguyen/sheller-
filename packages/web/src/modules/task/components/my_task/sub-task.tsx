import { mdiCircleOutline } from "@mdi/js";
import { Icon } from "@mdi/react";
import classNames from "classnames";
import { TYPE_TASK, TaskModel } from "core-model";
import { useMyTasksContext } from "core-modules";
import { TaskAPI } from "core-server";
import { observer } from "mobx-react";
import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { hideLoading, showLoading } from "web-common";
import { ButtonAdd } from "web-components";
import { ItemSubTask } from "./item-sub-task";
interface IProps {
    detail?: TaskModel;

}
export const SubTasks = observer(({ detail }: IProps) => {
    const [t] = useTranslation("task");
    const [isAddSubTask, setAddSubTask] = useState(false);
    const [subTasks, setSubTasks] = useState<TaskModel[]>([]);
    const getSubTasks = async () => {
        let data = []
        let res = await TaskAPI.getTasks({ parent_id: detail?.id, page: 1, page_size: 1000, });
        if (res.Status) {
            data = res.Data.data;
        }
        setSubTasks(data);
    }

    useEffect(() => {
        if (detail?.id)
            getSubTasks();
    }, [detail?.id])

    const callBackAdd = (item) => {
        setSubTasks([...subTasks, ...item])
    }

    return <div className="flex flex-col space-y-2 ">
        {(isAddSubTask || subTasks.length > 0) &&
            <span className="px-3">{t("sub_task")}</span>
        }
        <div className="flex flex-col">
            {subTasks.map((item, index) =>
                <ItemSubTask task={item} key={index} />
            )}
            {isAddSubTask &&
                <AddSubTask close={() => setAddSubTask(false)} detail={detail} callBackData={callBackAdd} />
            }
        </div>

        <div className="px-3">
            <ButtonAdd
                onClick={() => setAddSubTask(true)}
                className="border text-gray-700 hover:text-blue-400"
                iconLeft="add-outline"
                label={t("add_sub_task")!}
                template="ActionBase"
                size="xs"
                menus={[]}
            />
        </div>
    </div>
})


interface IAddTask {
    close: () => void;
    detail?: TaskModel;
    callBackData: (item: TaskModel) => void;
}
const AddSubTask = observer(({ close, detail, callBackData }: IAddTask) => {
    const [t] = useTranslation("task");
    const [task, setTask] = useState<TaskModel>(new TaskModel());
    const { addNewSubTask, filter, config } = useMyTasksContext();
    const inputRef = useRef<any>();
    useEffect(() => {
        task.type = detail?.type;
    }, [detail])

    const onAddTaskBlur = async () => {
        if (!task.subject) {
            close()
        } else {
            showLoading()
            let res = await addNewSubTask({ ...task, parent_id: detail?.id, });
            if (res) {
                callBackData(res);
            }
            hideLoading()
            close()
        }
    }
    const handleKeyDown = async (event) => {
        if (event.key === 'Enter') {
            if (task.subject) {
                showLoading()
                let res = await addNewSubTask({ ...task, parent_id: detail?.id, });
                hideLoading()
                if (res) {
                    callBackData(res);
                }
                close()
            }
        }
    };

    return <div className="w-full flex flex-row h-[36px] border-y items-center text-gray-500">
        <div className="w-full flex-none px-3 h-full flex items-center space-x-1">
            <Icon path={mdiCircleOutline} size={"20px"} color={Colors.gray[500]} />
            <input
                ref={inputRef}
                autoFocus
                className={classNames("hover:border focus:border-none focus:outline-none",
                    { "text-orange-400": task.type === TYPE_TASK.PLANNING },
                    { "text-gray-700": task.type === TYPE_TASK.IMMEDIATELY },
                )}
                onChange={(e) => {
                    task.subject = e.target.value;
                }}
                value={task.subject}
                onBlur={onAddTaskBlur}
                onKeyDown={handleKeyDown}
            />
        </div>

    </div>
})