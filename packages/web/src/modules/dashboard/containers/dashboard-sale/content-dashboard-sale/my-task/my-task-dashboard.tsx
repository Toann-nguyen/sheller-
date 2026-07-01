import { mdiCircleOutline } from "@mdi/js";
import Icon from "@mdi/react";
import classNames from "classnames";
import { TYPE_TASK_ADD, TYPE_TASK_SCREEN, TaskModel } from "core-model";
import { MyTaskDashboardProvider, useDashboardSaleContext, useMyTaskDashboardContext } from "core-modules";
import { observer } from "mobx-react";
import moment from "moment";
import { useEffect, useReducer, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { ItemTask } from "src/modules/dashboard/components/dashboard-sale/item-task";
import { Colors } from "web-assets";
import { hideLoading, showLoading } from "web-common";
import { IconBase } from "web-components";
export const MyTaskDashboard = observer(() => {
    return <MyTaskDashboardProvider
        type={TYPE_TASK_ADD.MY_TASK}
        type_screen={TYPE_TASK_SCREEN.MY_TASK}>
        <MyTaskContainer />
    </MyTaskDashboardProvider>
});

export const MyTaskContainer = observer(() => {
    const [t,] = useTranslation("dashboard", { keyPrefix: 'dashboard_sale' });
    let { config, filter } = useMyTaskDashboardContext();
    const saleDashboardContext = useDashboardSaleContext();
    const [isAddTask, setAddTask] = useState(false);
    const [, forceUpdate] = useReducer(x => x + 1, 0);
    const [t2] = useTranslation("task");
    useEffect(() => {
        filter!.startTime = moment(saleDashboardContext.data.filter?.timeDate.start);
        filter! .endTime = moment(saleDashboardContext.data.filter?.timeDate.end);

    }, [saleDashboardContext.data.filter?.timeDate.start, saleDashboardContext.data.filter?.timeDate.end])

    return <div className="w-full border rounded flex flex-col">
        <div className="h-11 items-center flex flex-row px-3">
            <span className="font-medium text-llg">{t("title_task")}</span>
        </div>
        <div className="flex flex-col overflow-y-auto min-h-0 h-[300px]">
            <div className="w-full sticky bg-white z-50 top-0 flex flex-row h-[34px] flex-none items-center text-gray-500">
                <div className="w-full bg-white border-y px-3 border-r h-full flex items-center">
                    <span>{t2("task_name")}</span>
                </div>
                <div className="flex flex-row h-full bg-white">
                    <div className="w-[120px] xxl:w-[150px] flex-none px-3 border-r border-y h-full flex items-center">
                        <span>{t2("start_time")}</span>
                    </div>
                    <div className="w-[120px] xxl:w-[150px] flex-none px-3 border-r border-y h-full flex items-center">
                        <span>{t2("end_time")}</span>
                    </div>
                    <div className="w-[120px] xxl:w-[150px] flex-none px-3 border-r border-y h-full flex items-center">
                        <span>{t2("priority")}</span>
                    </div>
                    <div className="w-[120px] xxl:w-[150px] flex-none px-3 h-full border-y flex items-center">
                        <span>{t2("status")}</span>
                    </div>
                </div>
            </div>
            {config?.tasks.map((obj, index) =>
                <ItemTask
                    key={index}
                    task={obj}
                />
            )}
            {!isAddTask &&
                <div className={classNames("border-b ",
                )}>
                    <button onClick={() => setAddTask(true)}
                        className="h-[36px] px-8 sticky left-0 z-10">
                        <span className="text-blue-400">{t2("add_task")}...</span>
                    </button>
                </div>
            }
            {isAddTask &&
                <AddTask close={() => setAddTask(false)}
                    forceUpdate={forceUpdate}
                />
            }
        </div>
    </div>
});


interface IAddTask {
    close: () => void;
    forceUpdate: () => void;
}
const AddTask = observer(({ close, forceUpdate }: IAddTask) => {
    const [t] = useTranslation("task");
    const [task, setTask] = useState<TaskModel>(new TaskModel());
    const { addTaskFromDashboard } = useMyTaskDashboardContext();
    const inputRef = useRef<any>();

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
            await addTaskFromDashboard(task);
            hideLoading()
            close()
        }
    }
    const handleKeyDown = async (event) => {
        if (event.key === 'Enter') {
            if (task.subject) {
                showLoading()
                await addTaskFromDashboard(JSON.parse(JSON.stringify(task)));
                hideLoading()
                let newTask = new TaskModel();
                Object.assign(task, newTask);
                forceUpdate();
                inputRef.current.value = "";
            }
        }
    };

    return <div className="w-full flex flex-row flex-none h-[36px] border-y items-center text-gray-500">
        <div className="w-full flex-none px-3 h-full flex items-center space-x-1 pl-8">
            {task.is_milestone === 1 ?
                <IconBase icon="milestone-outline" size={19} color={Colors.green[400]} />
                :
                <Icon path={mdiCircleOutline} size={"20px"} color={Colors.gray[500]} />
            }
            <input
                ref={inputRef}
                autoFocus
                className={classNames(" hover:border focus:border-none focus:outline-none min-w-[100px]")}
                onChange={(e) => {
                    task.subject = e.target.value;
                }}
                placeholder={t("enter_subject")!}
                value={task.subject}
                onBlur={onAddTaskBlur}
                onKeyDown={handleKeyDown}
            />
        </div>
        <div className="flex flex-row w-full h-full">
        </div>
    </div>
})