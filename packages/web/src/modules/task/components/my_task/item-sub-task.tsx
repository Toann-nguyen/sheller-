import { mdiAccountOutline, mdiBullseyeArrow, mdiCalendarCheck, mdiCalendarOutline, mdiChatOutline, mdiCheck, mdiCheckCircleOutline, mdiChevronRight, mdiCircleOutline, mdiContentDuplicate, mdiEyeOutline, mdiFileTreeOutline, mdiRunFast, mdiTextBoxCheckOutline, mdiTrashCanOutline } from "@mdi/js";
import { Icon } from "@mdi/react";
import { Tooltip } from "antd";
import classNames from "classnames";
import { TYPE_ACTION_TASK, TYPE_TASK, TaskModel } from "core-model";
import { useMyTasksContext } from "core-modules";
import { observer } from "mobx-react";
import moment from "moment";
import { useEffect, useReducer, useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { hideLoading, showLoading } from "web-common";
import { IconBase, ImageView, Toast } from "web-components";
import { SelectDateCustomTime } from "./select-date-custom-time";
import { SelectUserSupportContainer } from "./select-user-support";


interface IProps {
    task: TaskModel;
}
export const ItemSubTask = observer(({ task }: IProps) => {
    const [t] = useTranslation("task");
    const [menuPosition, setMenuPosition] = useState({ x: 0, y: 0 });
    const [showAction, setShowAction] = useState<boolean>(false);
    const [, forceUpdate] = useReducer(x => x + 1, 0);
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


    const menuTask = [
        {
            icon: mdiCheck,
            name: t("check_done"),
            type: TYPE_ACTION_TASK.DONE,
        },
        {
            icon: mdiCheck,
            name: t("check_in_progess"),
            type: TYPE_ACTION_TASK.INPROGESS,
        },
        {
            icon: mdiEyeOutline,
            name: t("view_detail"),
            type: TYPE_ACTION_TASK.DETAIL,
            border: true,
        },
        {
            icon: mdiContentDuplicate,
            name: t("duplicate"),
            type: TYPE_ACTION_TASK.DUPLICATE,
        },
        {
            icon: mdiBullseyeArrow,
            name: t("check_point"),
            type: TYPE_ACTION_TASK.MILESTONE,
        },
        {
            icon: mdiCalendarCheck,
            name: t("uncheck_point"),
            type: TYPE_ACTION_TASK.UN_MILESTONE,
        },
        {
            icon: mdiRunFast,
            name: t("move_inprogess"),
            type: TYPE_ACTION_TASK.CHANGE_IMMEDIATELY,
        },
        {
            icon: mdiTextBoxCheckOutline,
            name: t("move_planning"),
            type: TYPE_ACTION_TASK.CHANGE_PLANNING,
            border: true,
        },
        {
            icon: mdiTrashCanOutline,
            name: t("delete"),
            type: TYPE_ACTION_TASK.DELETE,
        },
    ]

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
                        <span>{item.name}</span>
                    </button>
                )}
            </div>
        </div>
    }
    return <>
        {showAction && (
            renderRightMenu()
        )}

        <div onContextMenu={(e) => {
            onContextMenu(e)
            config!.itemSelectSubTask = task;
        }}
            onClick={() => {
                config!.itemSelectSubTask = task;
            }}
            className={classNames("w-full cursor-pointer flex group2 flex-row h-[36px] items-center text-lmd border-b",
                { "bg-blue-50 hover:bg-blue-50": config?.itemSelectSubTask?.id === task?.id },
                { "hover:bg-gray-50": config?.itemSelectSubTask?.id !== task?.id }
            )}>
            <div className="w-full px-3 h-full flex items-center space-x-1">
                <div className="flex flex-row w-full items-center">
                    <button
                        disabled={!task.is_done && task.type === TYPE_TASK.PLANNING}
                        onClick={() => {
                            task.is_done = task.is_done == 1 ? 0 : 1;
                            onUpdateTask();
                            forceUpdate();
                        }}>
                        {task.is_milestone ?
                            <>
                                {!task.is_done ?
                                    <IconBase icon="milestone-outline" size={20} color={Colors.gray[500]} />
                                    :
                                    <IconBase icon="donemilestone-outline" size={20} color={Colors.green[400]} />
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
                    <div className="flex flex-row w-full justify-start">
                        <input value={task.subject}
                            className={classNames(`w-full px-1 bg-transparent focus:outline-none`,
                                { "text-orange-400": task.type === TYPE_TASK.PLANNING },
                                { "text-gray-700": task.type === TYPE_TASK.IMMEDIATELY }
                            )}
                            onChange={(e) => {
                                task.subject = e.target.value;
                                forceUpdate();
                                onUpdateTask()
                            }}
                        />
                    </div>

                </div>
            </div>
            <div className="flex flex-row flex-none w h-full space-x-1 items-center">
                {task?.total_children != undefined && task?.total_children > 0 &&
                    <div>
                        <Icon path={mdiFileTreeOutline} size={"16px"} color={Colors.gray[500]} />
                    </div>
                }
                <SelectUserSupportContainer
                    onlyAvatar={true}
                    onSelect={(item) => {
                        task.supporter = item;
                        onUpdateTask();
                        forceUpdate();
                    }}>
                    <div className="h-[36px] flex items-center flex-none">
                        {!task.supporter ?
                            <div className="group2-hover:visible invisible rounded-full border w-7 h-7 justify-center items-center flex">
                                <Icon path={mdiAccountOutline} size={"18px"} color={Colors.gray[500]} />
                            </div>
                            :
                            <Tooltip title={task.supporter?.fullname}>
                                <div className="flex-none flex">
                                    {task.supporter?.avatar_image_id ?
                                        <ImageView id={task.supporter.avatar_image_id} className="w-7 h-7 flex-none object-cover rounded-full" />
                                        :
                                        <div className="w-7 h-7 rounded-full bg-gray-50 flex border justify-center items-center">
                                            <span className="text-lmd">{task.supporter?.fullname?.charAt(0)}</span>
                                        </div>
                                    }
                                </div>
                            </Tooltip>
                        }
                    </div>
                </SelectUserSupportContainer>
                <SelectDateCustomTime
                    date={moment(task.start_date || new Date())}
                    onChange={(value) => {
                        task.start_date = value;
                        onUpdateTask();
                        forceUpdate();
                    }}
                >
                    <div className="h-[36px] w-[40px] justify-center flex items-center">
                        {!task.start_date ?
                            <div className="group2-hover:visible invisible border rounded-full border-dashed w-7 h-7 justify-center items-center flex">
                                <Icon path={mdiCalendarOutline} size={"18px"} color={Colors.gray[500]} />
                            </div>
                            :
                            <div>
                                {moment(task.start_date).format("HH:mm") == "00:00" ?

                                    <span className="text-lxs text-gray-700">{moment(task.start_date).format("DD MMM")}</span>
                                    :
                                    <div className="flex flex-col">
                                        <span className="text-lxs text-gray-700">{moment(task.start_date).format("DD/MM")}</span>
                                        <span className="text-lxs text-gray-700">{moment(task.start_date).format("HH:mm")}</span>
                                    </div>
                                }
                            </div>
                        }
                    </div>
                </SelectDateCustomTime>
                <SelectDateCustomTime
                    date={moment(task.due_date || new Date())}
                    onChange={(value) => {
                        task.due_date = value;
                        onUpdateTask();
                        forceUpdate();
                    }}
                >
                    <div className="h-[36px] w-[40px] justify-center flex items-center">
                        {!task.due_date ?
                            <div className="group2-hover:visible invisible border rounded-full border-dashed w-7 h-7 justify-center items-center flex">
                                <Icon path={mdiCalendarOutline} size={"18px"} color={Colors.gray[500]} />
                            </div>
                            :
                            <div>
                                {moment(task.due_date).format("HH:mm") == "00:00" ?

                                    <span className="text-lxs text-gray-700">{moment(task.due_date).format("DD MMM")}</span>
                                    :
                                    <div className="flex flex-col">
                                        <span className="text-lxs text-gray-700">{moment(task.due_date).format("DD/MM")}</span>
                                        <span className="text-lxs text-gray-700">{moment(task.due_date).format("HH:mm")}</span>
                                    </div>
                                }
                            </div>

                        }
                    </div>
                </SelectDateCustomTime>
            </div >
            <button
                className="flex flex-row items-center ml-2 group2-hover:visible invisible"
                onClick={() => {
                    config!.isShowDetail = true
                    config!.taskDetail = task;
                }}
            >
                {task.total_comment != undefined && task.total_comment > 0 &&
                    <Icon path={mdiChatOutline} size={"16px"} color={Colors.gray[500]} />
                }
                <Icon path={mdiChevronRight} size={"16px"} color={Colors.gray[500]} />
            </button>
        </div>
    </>
})

