import { mdiCalendarOutline, mdiChatOutline, mdiCheckCircleOutline, mdiChevronRight, mdiCircleOutline, mdiFileTreeOutline } from "@mdi/js";
import { Icon } from "@mdi/react";
import classNames from "classnames";
import { TYPE_TASK, TaskModel } from "core-model";
import { useMyTaskDashboardContext } from "core-modules";
import { observer } from "mobx-react";
import moment from "moment";
import { useEffect, useReducer, useRef } from "react";
import { useTranslation } from "react-i18next";
import { SelectDateCustomTime } from "src/modules/task/components/my_task/select-date-custom-time";
import { SelectPriorityContainer } from "src/modules/task/components/my_task/select-priority";
import { SelectStatusTaskContainer } from "src/modules/task/components/my_task/select-status-task";
import { Colors } from "web-assets";
import { hideLoading, showLoading } from "web-common";
import { IconBase } from "web-components";

interface IProps {
    task: TaskModel;
}
export const ItemTask = observer(({ task }: IProps) => {
    const [t] = useTranslation("task");
    const [, forceUpdate] = useReducer(x => x + 1, 0);
    const inputRef = useRef<any>();
    const {
        updateTask, config,
    } = useMyTaskDashboardContext();

    const onUpdateTask = async () => {
        showLoading();
        await updateTask(task);
        hideLoading();
    }

    const updateInputSize = () => {
        if (inputRef.current && task.subject?.length) {
            inputRef.current.size = Math.max(1, task.subject!.length);
        }
    };

    useEffect(() => {
        updateInputSize();
    }, [task.subject]);


    const handleInputChange = (e) => {
        task.subject = e.target.value;
    };

    const onBlueInput = () => {
        onUpdateTask()
    }

    useEffect(() => {
        if (inputRef.current)
            inputRef.current.value = task.subject;
    }, [task.subject])

    return <>
        <div
            onClick={(e) => {
                config!.itemSelectTask = task;
                config!.taskDetail = task;
                config!.isShowDetail = true;
                window.eventEmiter.emit('hide_menu')
                e.stopPropagation();
            }}
            className={classNames(" group2 cursor-pointer flex  flex-row h-[36px] items-center text-lmd border-b",
                { "bg-blue-50 hover:bg-blue-50": config!.itemSelectTask?.id === task?.id },
                { "hover:bg-gray-50 bg-white": config!.itemSelectTask?.id !== task?.id },
            )}>
            <div className={classNames("w-full sticky left-0 z-10 group2 justify-between pl-8 border-r h-full flex items-center space-x-1 border-r-gray-200 border border-transparent hover:border-gray-400",
                { "bg-white group2-hover:bg-gray-50": config!.itemSelectTask?.id !== task?.id },
                { "bg-blue-50 group2-hover:bg-blue-50": config!.itemSelectTask?.id === task?.id },
            )
            }>
                <div className="flex flex-row w-full items-center">
                    <button onClick={() => {
                        task.is_done = task.is_done == 1 ? 0 : 1;
                        onUpdateTask();
                        forceUpdate();
                    }}>
                        {task.is_milestone === 1 ?
                            <>
                                {!task.is_done ?
                                    <IconBase icon="milestone-outline" size={19} color={Colors.green[400]} />
                                    :
                                    <IconBase icon="donemilestone-outline" size={19} color={Colors.green[400]} />
                                }
                            </>
                            :
                            <>
                                {!task.is_done ?
                                    <Icon path={mdiCircleOutline} size={"20px"} color={Colors.gray[500]} />
                                    :
                                    <Icon path={mdiCheckCircleOutline} size={"20px"} color={Colors.green[400]} />
                                }
                            </>
                        }
                    </button>
                    <div className="flex flex-row justify-start"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <input
                            onKeyDown={(e) => { if (e.key === "Enter") e.preventDefault() }}
                            onChange={handleInputChange}
                            ref={inputRef}
                            className={classNames(` border group2-hover:bg-white group2-hover:border-gray-200 px-1 bg-transparent 
                            border-transparent focus:border-none focus:border-white focus:outline-none`,
                                { "text-orange-400": task.type === TYPE_TASK.PLANNING },
                                { "text-gray-700": task.type === TYPE_TASK.IMMEDIATELY },
                                { "opacity-50": task.is_done }
                            )}
                            onBlur={onBlueInput}
                        />
                    </div>
                    <div className="flex flex-row items-center ml-2">
                        {task.total_comment != undefined && task.total_comment > 0 &&
                            <button className="flex flex-row px-1 space-x-0.5">
                                <span className="text-gray-500">{task.total_comment}</span>
                                <Icon path={mdiChatOutline} size={"16px"} color={Colors.gray[500]} />
                            </button>
                        }
                        {task?.total_children != undefined && task?.total_children > 0 &&
                            <button className="flex flex-row px-1 space-x-0.5">
                                <span className="text-gray-500">{task.total_children}</span>
                                <Icon path={mdiFileTreeOutline} size={"16px"} color={Colors.gray[500]} />
                            </button>
                        }

                    </div>
                </div>
                <div className="flex flex-row items-center flex-none invisible group2-hover:visible">
                    <button onClick={(e) => {
                        task.type = task.type === TYPE_TASK.IMMEDIATELY ? TYPE_TASK.PLANNING : TYPE_TASK.IMMEDIATELY;
                        onUpdateTask();
                        forceUpdate();
                        e.stopPropagation();
                    }}
                        className="w-7 h-7">
                        <IconBase icon="convert-outline" size={16} color={Colors.gray[500]} />
                    </button>
                    <button className="w-7 h-7"
                        onClick={() => {
                            config!.isShowDetail = true
                            config!.taskDetail = task;
                        }}
                    >
                        <Icon path={mdiChevronRight} size={"16px"} color={Colors.gray[500]} />
                    </button>

                </div>
            </div>
            <div className="flex flex-row h-full">
                <div onClick={(e) => e.stopPropagation()} className="w-[120px] xxl:w-[150px] flex-none border-r h-full px-1 flex group2 items-center border-r-gray-200 border border-transparent hover:border-gray-400">
                    <SelectDateCustomTime
                        date={moment(task.start_date || new Date())}
                        onChange={(value) => {
                            task.start_date = value;
                            onUpdateTask();
                            forceUpdate();
                        }}
                    >
                        <div className="w-full h-[36px] flex items-center pt-0.5">
                            {!task.start_date ?
                                <div className="group2-hover:visible invisible border rounded-full border-dashed w-7 h-7 justify-center items-center flex">
                                    <Icon path={mdiCalendarOutline} size={"18px"} color={Colors.gray[500]} />
                                </div>
                                :
                                <span className="text-lmd text-gray-700">{moment(task.start_date).format("HH:mm") == "00:00" ? moment(task.start_date).format("DD MMM") : moment(task.start_date).format("DD/MM HH:mm")}</span>
                            }
                        </div>
                    </SelectDateCustomTime>
                </div>
                <div onClick={(e) => e.stopPropagation()} className="w-[120px] xxl:w-[150px] flex-none px-1 border-r h-full flex group2 items-center border-r-gray-200 border border-transparent hover:border-gray-400">
                    <SelectDateCustomTime
                        date={moment(task.due_date || new Date())}
                        onChange={(value) => {
                            task.due_date = value;
                            onUpdateTask();
                            forceUpdate();
                        }}
                    >
                        <div className="w-full flex h-full flex-row items-center pt-0.5">
                            {!task.due_date ?
                                <div className="group2-hover:visible invisible border rounded-full border-dashed w-7 h-7 justify-center items-center flex">
                                    <Icon path={mdiCalendarOutline} size={"18px"} color={Colors.gray[500]} />
                                </div>
                                :
                                <div>
                                    <span className="text-gray-700">{moment(task.due_date).format("HH:mm") == "00:00" ? moment(task.due_date).format("DD MMM") : moment(task.due_date).format("DD/MM HH:mm")}</span>
                                </div>
                            }
                        </div>
                    </SelectDateCustomTime>
                </div>

                <div onClick={(e) => e.stopPropagation()} className="w-[120px] xxl:w-[150px] flex-none px-3 border-r h-full flex items-center border border-r-gray-200 border-transparent hover:border-gray-400">
                    <SelectPriorityContainer
                        onSelect={(item) => {
                            task.priority = item;
                            onUpdateTask();
                            forceUpdate();
                        }}>
                        {task.priority ?
                            <div className="flex">
                                <div className="rounded-full px-2.5 py-1"
                                    style={{ backgroundColor: task.priority?.color }}
                                >
                                    <span className="text-white">{task.priority?.name}</span>
                                </div>
                            </div>
                            :
                            <div className="w-full h-[36px] flex items-center" />
                        }
                    </SelectPriorityContainer>
                </div>
                <div onClick={(e) => e.stopPropagation()} className="w-[120px] xxl:w-[150px] flex-none px-3 h-full flex items-center border border-transparent hover:border-gray-400">
                    <SelectStatusTaskContainer
                        onSelect={(item) => {
                            task.status = item;
                            onUpdateTask();
                            forceUpdate();
                        }}>
                        {task.status ?
                            <div className="flex">
                                <div className="rounded-full px-2.5 py-1 flex"
                                    style={{ backgroundColor: task.status?.color }}
                                >
                                    <span className="text-white">{task.status?.name}</span>
                                </div>
                            </div>
                            :
                            <div className="w-full h-[36px] flex items-center" />
                        }
                    </SelectStatusTaskContainer>
                </div>
            </div>
        </div>
    </>
})

