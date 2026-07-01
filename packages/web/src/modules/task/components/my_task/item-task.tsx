import { mdiAccountOutline, mdiBullseyeArrow, mdiCalendarCheck, mdiCalendarOutline, mdiChatOutline, mdiCheck, mdiCheckCircleOutline, mdiChevronRight, mdiCircleOutline, mdiClose, mdiContentDuplicate, mdiEyeOutline, mdiFileTreeOutline, mdiRunFast, mdiTextBoxCheckOutline, mdiTrashCanOutline } from "@mdi/js";
import { Icon } from "@mdi/react";
import { Tooltip } from "antd";
import classNames from "classnames";
import { formatDateStringV2, getColorFromId } from "core-common";
import { TYPE_ACTION_TASK, TYPE_TASK, TYPE_TASK_SCREEN, TaskCategoryModel, TaskModel } from "core-model";
import { useMyTasksContext } from "core-modules";
import { debounce } from "debounce";
import { observer } from "mobx-react";
import moment from "moment";
import { useEffect, useReducer, useRef, useState } from "react";
import { useDrag, useDrop } from "react-dnd";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { hideLoading, showLoading } from "web-common";
import { IconBase, ImageView, Toast } from "web-components";
import { ItemTypes } from "../../containers/my_task/list-task";
import { SelectDateCustomTime } from "./select-date-custom-time";
import { SelectPriorityContainer } from "./select-priority";
import { SelectProjectContainer } from "./select-project";
import { SelectStatusTaskContainer } from "./select-status-task";
import { SelectUserSupportContainer } from "./select-user-support";

export const menuTask = [
    {
        icon: mdiCheck,
        name: "check_done",
        type: TYPE_ACTION_TASK.DONE,
    },
    {
        icon: mdiCheck,
        name: "check_in_progess",
        type: TYPE_ACTION_TASK.INPROGESS,
    },
    {
        icon: mdiEyeOutline,
        name: "view_detail",
        type: TYPE_ACTION_TASK.DETAIL,
        border: true,
    },
    {
        icon: mdiContentDuplicate,
        name: "duplicate",
        type: TYPE_ACTION_TASK.DUPLICATE,
    },
    {
        icon: mdiBullseyeArrow,
        name: "check_point",
        type: TYPE_ACTION_TASK.MILESTONE,
    },
    {
        icon: mdiCalendarCheck,
        name: "uncheck_point",
        type: TYPE_ACTION_TASK.UN_MILESTONE,
    },
    {
        icon: mdiRunFast,
        name: "move_inprogess",
        type: TYPE_ACTION_TASK.CHANGE_IMMEDIATELY,
    },
    {
        icon: mdiTextBoxCheckOutline,
        name: "move_planning",
        type: TYPE_ACTION_TASK.CHANGE_PLANNING,
        border: true,
    },
    {
        icon: mdiTrashCanOutline,
        name: "delete",
        type: TYPE_ACTION_TASK.DELETE,
    },
]
interface IProps {
    task: TaskModel;
    group: TaskCategoryModel;
    moveTask: (fromTaskId: number, fromCategoryId?: number, toTaskId?: number, toCategoryId?: number) => void;
    index: number;
}
export const ItemTask = observer(({ task, group, moveTask, index }: IProps) => {
    const [t] = useTranslation("task");
    const [menuPosition, setMenuPosition] = useState({ x: 0, y: 0 });
    const [showAction, setShowAction] = useState<boolean>(false);
    const [, forceUpdate] = useReducer(x => x + 1, 0);
    const inputRef = useRef<any>();
    const inputESTRef = useRef<any>();
    const {
        updateTask, config,
        deleteTask, duplicateTask,
    } = useMyTasksContext();
    const hideMenu = () => {
        setShowAction(false)
    }

    useEffect(() => {
        window.eventEmiter.on('hide_menu', hideMenu)
        return () => {
            window.eventEmiter.off('hide_menu', hideMenu)
        }
    }, []);
    const handleContextMenu = (e) => {
        e.preventDefault();
        const posX = e.pageX;
        const posY = e.pageY;
        setMenuPosition({ x: posX, y: posY });
    };

    const onContextMenu = (e) => {
        e.preventDefault()
        window.eventEmiter.emit('hide_menu')
        setShowAction(true)
        handleContextMenu(e)
        e.stopPropagation()
    }

    const onUpdateTask = async () => {
        showLoading();
        let res = await updateTask(task);
        hideLoading();
        if (!res?.Status) {
            Toast(res.Message, "error")
        }
    }

    const updateInputSize = () => {
        if (inputRef.current && task.subject?.length) {
            inputRef.current.size = Math.max(1, task.subject!.length);
        }
    };

    useEffect(() => {
        updateInputSize();
    }, [task.subject]);

    const [{ isDragging }, drag] = useDrag({
        type: ItemTypes.TASK,
        item: { type: ItemTypes.TASK, id: task.id, index, category_id: group.id, category_in_all: group.id },
        collect: monitor => ({
            isDragging: monitor.isDragging(),
        }),
    });

    const [, drop] = useDrop({
        accept: ItemTypes.TASK,
        drop(item: any, monitor) {
            const hoverIndex = task.id;
            const fromTaskId = item.id;
            let fromCategoryId = undefined;
            if (config?.type_screen === TYPE_TASK_SCREEN.ALL_TASK) {
                fromCategoryId = item.category_in_all;
            }
            if (config?.type_screen === TYPE_TASK_SCREEN.MY_TASK) {
                fromCategoryId = item.category_id;
            }
            const toTaskId = task.id;
            const toCategoryId = group.id;
            if (fromTaskId === toTaskId) {
                return;
            }

            moveTask(fromTaskId, fromCategoryId, toTaskId as any, toCategoryId as any);
            item.index = index;
        },
    });

    const dragRef = useRef(null);
    drag(drop(dragRef));



    const onActionMenu = async (type: TYPE_ACTION_TASK) => {
        switch (type) {
            case TYPE_ACTION_TASK.DONE:
                task.is_done = 1;
                onUpdateTask();
                break;
            case TYPE_ACTION_TASK.INPROGESS:
                task.is_done = 0;
                onUpdateTask();
                break;
            case TYPE_ACTION_TASK.DETAIL:
                config!.isShowDetail = true
                config!.taskDetail = task;
                break;
            case TYPE_ACTION_TASK.DUPLICATE:
                showLoading();
                await duplicateTask(task.id);
                hideLoading();
                break;
            case TYPE_ACTION_TASK.MILESTONE:
                task.is_milestone = 1;
                onUpdateTask();
                break;
            case TYPE_ACTION_TASK.UN_MILESTONE:
                task.is_milestone = 0;
                onUpdateTask();
                break;
            case TYPE_ACTION_TASK.CHANGE_IMMEDIATELY:
                task.type = TYPE_TASK.IMMEDIATELY;
                onUpdateTask();
                break;
            case TYPE_ACTION_TASK.CHANGE_PLANNING:
                task.type = TYPE_TASK.PLANNING;
                onUpdateTask();
                break;
            case TYPE_ACTION_TASK.DELETE:
                showLoading();
                await deleteTask(task.id);
                hideLoading();
                forceUpdate()
                break;
            default:
                break;
        }
    }
    const renderRightMenu = () => {
        let menu = menuTask;
        if (task.is_milestone) {
            menu = menu.filter(x => x.type !== TYPE_ACTION_TASK.MILESTONE)
        }
        if (!task.is_milestone) {
            menu = menu.filter(x => x.type !== TYPE_ACTION_TASK.UN_MILESTONE)
        }
        if (task.is_done) {
            menu = menu.filter(x => x.type !== TYPE_ACTION_TASK.DONE)
        }
        if (!task.is_done) {
            menu = menu.filter(x => x.type !== TYPE_ACTION_TASK.INPROGESS)
        }
        if (task.type === TYPE_TASK.IMMEDIATELY) {
            menu = menu.filter(x => x.type !== TYPE_ACTION_TASK.CHANGE_IMMEDIATELY)
            if (task.is_done) {
                menu = menu.filter(x => x.type !== TYPE_ACTION_TASK.CHANGE_PLANNING)
            }
        }
        if (task.type === TYPE_TASK.PLANNING) {
            menu = menu.filter(x => x.type !== TYPE_ACTION_TASK.CHANGE_PLANNING && x.type !== TYPE_ACTION_TASK.DONE)
        }
        return <div
            style={{
                position: "fixed",
                top: `${menuPosition.y}px`,
                left: `${menuPosition.x}px`,
                zIndex: 2000
            }}
        >
            <div className="shadow-lg bg-white text-gray-700 border rounded w-[200px]">
                {menu.map((item, index) =>
                    <button key={index}
                        onClick={() => {
                            onActionMenu(item.type)
                        }}
                        className={classNames("h-[36px] w-full hover:bg-gray-50 flex items-center px-2.5 space-x-2",
                            { "border-b": item.border }
                        )}>
                        <Icon path={item.icon} size={"16px"} />
                        <span>{t(item.name)}</span>
                    </button>
                )}
            </div>
        </div>
    }

    const handleInputChange = (e) => {
        task.subject = e.target.value;
    };

    const onBlueInput = () => {
        onUpdateTask()
    }

    const handleInputESTChange = debounce((e) => {
        if (isNaN(Number(e.target.value))) {
            inputESTRef.current.value = "";
            return;
        }
        task.estimated_hours = Number(e.target.value);
        onUpdateTask()
    }, 1000);

    useEffect(() => {
        if (inputESTRef.current)
            inputESTRef.current.value = task.estimated_hours ? task.estimated_hours : "";
    }, [task.estimated_hours])

    useEffect(() => {
        inputRef.current.value = task.subject;
    }, [task.subject])

    return <>
        {showAction && (
            renderRightMenu()
        )}

        <div
            ref={node => drag(drop(node))} style={{ opacity: isDragging ? 0.5 : 1 }}
            onContextMenu={(e) => {
                onContextMenu(e)
                config!.itemSelectGroup = group;
                config!.itemSelectTask = task;
                e.stopPropagation();
            }}
            onClick={(e) => {
                config!.itemSelectGroup = group;
                config!.itemSelectTask = task;
                config!.taskDetail = task;
                config!.isShowDetail = true;
                window.eventEmiter.emit('hide_menu')
                e.stopPropagation();
            }}
            className={classNames(" group2 cursor-pointer flex  flex-row h-[36px] items-center text-lmd border-b",
                { "bg-blue-50 hover:bg-blue-50": config!.itemSelectTask?.id === task?.id },
                { "hover:bg-gray-50 bg-white": config!.itemSelectTask?.id !== task?.id },
                { "xxl:w-[2400px] w-[2040px]": config?.type_screen === TYPE_TASK_SCREEN.ALL_TASK },
                { "xxl:w-[2150px] w-[1840px]": config?.type_screen === TYPE_TASK_SCREEN.MY_TASK }
            )}>
            <div className={classNames("w-[500px] xxl:w-[600px] sticky left-0 z-10 group2 flex-none justify-between pl-8 border-r h-full flex items-center space-x-1 border-r-gray-200 border border-transparent hover:border-gray-400",
                { "bg-white group2-hover:bg-gray-50": config!.itemSelectTask?.id !== task?.id },
                { "bg-blue-50 group2-hover:bg-blue-50": config!.itemSelectTask?.id === task?.id },
            )
            }>
                <div className="flex flex-row w-full items-center">
                    <button disabled={!task.is_done && task.type === TYPE_TASK.PLANNING}
                        onClick={() => {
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
                            className={classNames(` border w-full group2-hover:bg-white group2-hover:border-gray-200 px-1 bg-transparent 
                            border-transparent focus:border-none focus:border-white focus:outline-none focus:bg-transparent`,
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
                    <button
                        disabled={task.is_done === 1 && task.type === TYPE_TASK.IMMEDIATELY}
                        onClick={(e) => {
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
            <div className="flex flex-row w-full h-full">
                <div onClick={(e) => e.stopPropagation()} className="w-[250px] xxl:w-[300px] flex-none px-3 border-r h-full flex items-center group2 border-r-gray-200 border border-transparent hover:border-gray-400">
                    <SelectProjectContainer
                        onSelect={(item) => {
                            task.project = item;
                            onUpdateTask();
                            forceUpdate();
                        }}>
                        <div className="w-full h-full ">
                            {!task?.project?.id ?
                                <div className="w-full h-[32px] ">
                                    <span></span>
                                </div>
                                :
                                <div className="flex flex-col items-start justify-start">
                                    <div className="flex flex-row space-x-1 items-center rounded-full px-2 py-1 bg-gray-100">
                                        <div className="w-2 h-2 rounded-[2px] flex-none"
                                            style={{ backgroundColor: task.project?.color }}
                                        />
                                        <span className="">{task.project?.name}</span>
                                        <button onClick={(e) => {
                                            task.project = null;
                                            onUpdateTask();
                                            forceUpdate();
                                            e.stopPropagation()
                                        }}>
                                            <Icon path={mdiClose} size={"14px"} color={Colors.gray[500]} />
                                        </button>
                                    </div>
                                </div>
                            }
                        </div>
                    </SelectProjectContainer>
                </div>
                {config?.type_screen === TYPE_TASK_SCREEN.ALL_TASK &&
                    <div onClick={(e) => e.stopPropagation()} className="w-[200px] xxl:w-[250px] flex-none px-3 border-r h-full group2 flex items-center border-r-gray-200 border border-transparent hover:border-gray-400">
                        <SelectUserSupportContainer onSelect={(item) => {
                            task.assigned = item;
                            onUpdateTask();
                            forceUpdate();
                        }}>
                            <div className="w-full h-[36px] flex items-center ">
                                {!task.assigned ?
                                    <div className="group2-hover:visible invisible border rounded-full border-dashed w-7 h-7 justify-center items-center flex">
                                        <Icon path={mdiAccountOutline} size={"18px"} color={Colors.gray[500]} />
                                    </div>
                                    :
                                    <Tooltip title={task.assigned?.fullname}>
                                        <div className="flex flex-row items-center space-x-1">
                                            {task.assigned?.avatar_image_id ?
                                                <ImageView id={task.assigned.avatar_image_id} className="w-4 h-4 object-cover rounded-full" />
                                                :
                                                <div style={{ backgroundColor: getColorFromId(task.assigned.id!) }}
                                                    className="w-4 h-4 rounded-full flex justify-center items-center">
                                                    <span className="text-white text-[10px]">{task.assigned?.fullname?.charAt(0).toLocaleUpperCase()}</span>
                                                </div>
                                            }
                                            < span className="line-clamp-1 text-lmd">{task.assigned?.fullname}</span>
                                        </div>
                                    </Tooltip>
                                }
                            </div>
                        </SelectUserSupportContainer>
                    </div>
                }
                <div onClick={(e) => e.stopPropagation()} className="w-[200px] xxl:w-[250px] flex-none px-3 border-r h-full group2 flex items-center border-r-gray-200 border border-transparent hover:border-gray-400">
                    <SelectUserSupportContainer onSelect={(item) => {
                        task.supporter = item;
                        onUpdateTask();
                        forceUpdate();
                    }}>
                        <div className="w-full h-[36px] flex items-center ">
                            {!task.supporter ?
                                <div className="group2-hover:visible invisible border rounded-full border-dashed w-7 h-7 justify-center items-center flex">
                                    <Icon path={mdiAccountOutline} size={"18px"} color={Colors.gray[500]} />
                                </div>
                                :
                                <Tooltip title={task.supporter?.fullname}>
                                    <div className="flex flex-row items-center space-x-1">
                                        {task.supporter?.avatar_image_id ?
                                            <ImageView id={task.supporter.avatar_image_id} className="w-4 h-4 object-cover rounded-full" />
                                            :
                                            <div style={{ backgroundColor: getColorFromId(task.supporter.id!) }}
                                                className="w-4 h-4 rounded-full flex justify-center items-center">
                                                <span className="text-white text-[10px]">{task.supporter?.fullname?.charAt(0).toLocaleUpperCase()}</span>
                                            </div>
                                        }
                                        < span className="line-clamp-1 text-lmd">{task.supporter?.fullname}</span>
                                    </div>
                                </Tooltip>
                            }
                        </div>
                    </SelectUserSupportContainer>
                </div>
                <div onClick={(e) => e.stopPropagation()} className="w-[180px] xxl:w-[200px] flex-none border-r h-full px-1 flex group2 items-center border-r-gray-200 border border-transparent hover:border-gray-400">
                    <SelectDateCustomTime
                        date={moment(task.start_date || new Date())}
                        onChange={(value) => {
                            task.start_date = value;
                            onUpdateTask();
                            forceUpdate();
                        }}
                    >
                        <Tooltip title={moment(task.start_date).format("HH:mm") === "00:00" ? moment(task.start_date).format('DD MMMM') : moment(task.start_date).format('HH:mm DD MMMM')}>
                            <div className="w-full h-[36px] flex items-center pt-0.5">
                                {!task.start_date ?
                                    <div className="group2-hover:visible invisible border rounded-full border-dashed w-7 h-7 justify-center items-center flex">
                                        <Icon path={mdiCalendarOutline} size={"18px"} color={Colors.gray[500]} />
                                    </div>
                                    :
                                    <span className="text-lmd text-gray-700">
                                        {moment(task.start_date).format("DD/MM/YYYY") === moment().format('DD/MM/YYYY') ? formatDateStringV2(task.start_date) : moment(task.start_date).format("DD MMMM")}
                                    </span>
                                }
                            </div>
                        </Tooltip>
                    </SelectDateCustomTime>
                </div>
                <div onClick={(e) => e.stopPropagation()} className="w-[180px]  xxl:w-[200px] flex-none px-1 border-r h-full flex group2 items-center border-r-gray-200 border border-transparent hover:border-gray-400">
                    <SelectDateCustomTime
                        date={moment(task.due_date || new Date())}
                        onChange={(value) => {
                            task.due_date = value;
                            onUpdateTask();
                            forceUpdate();
                        }}
                    >
                        <Tooltip title={moment(task.due_date).format("HH:mm") === "00:00" ? moment(task.due_date).format('DD MMMM') : moment(task.due_date).format('HH:mm DD MMMM')}>
                            <div className="w-full flex h-full flex-row items-center pt-0.5">
                                {!task.due_date ?
                                    <div className="group2-hover:visible invisible border rounded-full border-dashed w-7 h-7 justify-center items-center flex">
                                        <Icon path={mdiCalendarOutline} size={"18px"} color={Colors.gray[500]} />
                                    </div>
                                    :
                                    <div>
                                        <span className="text-lmd text-gray-700">
                                            {moment(task.due_date).format("DD/MM/YYYY") === moment().format('DD/MM/YYYY') ? formatDateStringV2(task.due_date) : moment(task.due_date).format("DD MMMM")}
                                        </span>
                                    </div>
                                }
                            </div>
                        </Tooltip>
                    </SelectDateCustomTime>
                </div>
                <div onClick={(e) => e.stopPropagation()} className="w-[180px] xxl:w-[200px] flex-none border-r h-full flex group2 items-center border-r-gray-200 border border-transparent hover:border-gray-400">
                    <input
                        onKeyDown={(e) => { if (e.key === "Enter") e.preventDefault() }}
                        onChange={handleInputESTChange}
                        ref={inputESTRef}
                        className={classNames(`bg-transparent border w-full h-full focus:bg-white active:bg-white group2-hover:border-gray-200 px-2 
                            border-transparent focus:border-none focus:border-white focus:outline-none`,
                        )}
                    />
                </div>
                <div onClick={(e) => e.stopPropagation()} className="w-[180px] xxl:w-[200px] flex-none px-3 border-r h-full flex items-center border border-r-gray-200 border-transparent hover:border-gray-400">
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
                <div onClick={(e) => e.stopPropagation()} className="w-[180px] xxl:w-[200px] flex-none px-3 h-full flex items-center border border-transparent hover:border-gray-400">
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
            </div >
        </div >
    </>
})

