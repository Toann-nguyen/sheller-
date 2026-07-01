import { mdiAccountOutline, mdiArrowCollapseRight, mdiCalendarOutline, mdiChevronRight, mdiClose, mdiDotsHorizontal, mdiFileSearch, mdiListStatus, mdiPriorityHigh } from "@mdi/js";
import { Icon } from "@mdi/react";
import { Dropdown, Tooltip } from "antd";
import classNames from "classnames";
import { formatDateStringV2, getColorFromId } from "core-common";
import { TYPE_ACTION_TASK, TYPE_TASK } from "core-model";
import { useMyTasksContext } from "core-modules";
import { TaskAPI } from "core-server";
import { observer } from "mobx-react";
import moment from "moment";
import { useEffect, useReducer, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import ReactTextareaAutosize from "react-textarea-autosize";
import { Colors } from "web-assets";
import { hideLoading, showLoading } from "web-common";
import { IconBase, ImageView, Toast } from "web-components";
import { CommentTask } from "../../components/my_task/comment-task";
import { menuTask } from "../../components/my_task/item-task";
import { SelectDateCustomTime } from "../../components/my_task/select-date-custom-time";
import { SelectPriorityContainer } from "../../components/my_task/select-priority";
import { SelectProjectContainer } from "../../components/my_task/select-project";
import { SelectStatusContainer } from "../../components/my_task/select-status";
import { SelectUserSupportContainer } from "../../components/my_task/select-user-support";
import { SubTasks } from "../../components/my_task/sub-task";

export const DetailTask = observer(() => {
    const [t] = useTranslation("task");
    const { config, updateTask, getDetailTask, duplicateTask, deleteTask } = useMyTasksContext();
    const [, forceUpdate] = useReducer(x => x + 1, 0);
    const [paths, setPaths] = useState<any[]>([]);
    let detail = config!.taskDetail;
    let inputSubject = useRef<any>(null);
    let inputESTRef = useRef<any>(null);

    const onUpdateTask = async () => {
        showLoading();
        let res = await updateTask(config!.taskDetail);
        hideLoading();
        if (!res?.Status) {
            Toast(res.Message, "error")
        }
    }
    
    const getPathParentTask = async () => {
        let res = await TaskAPI.getPathTask(config!.taskDetail?.id);
        if (res.Status)
            setPaths(res.Data.data.reverse());
    }
    useEffect(() => {
        if (config!.taskDetail?.id)
            getPathParentTask()
    }, [config!.taskDetail?.id])

    const getDetail = async () => {
        showLoading();
        let res = await getDetailTask(config!.taskDetail?.id);
        hideLoading();
        if (res) {
            inputSubject.current.value = config?.taskDetail?.subject;
            config!.taskDetail = res;
        }
    }

    useEffect(() => {
        if (inputSubject.current)
            inputSubject.current.value = config?.taskDetail?.subject;
    }, [config?.taskDetail?.subject])

    useEffect(() => {
        if (inputESTRef.current)
            inputESTRef.current.value = config?.taskDetail?.estimated_hours;
    }, [config?.taskDetail?.estimated_hours])

    useEffect(() => {
        if (config?.taskDetail?.id) {
            getDetail();
        }
    }, [config?.taskDetail?.id])

    const handleInputChange = (event) => {
        config!.taskDetail!.subject = event.target.value;
    };

    if (!config?.isShowDetail) return null;

    const onClickTask = async (id) => {
        let checkInTasks = config!.tasks.find((item) => item.id == id);
        if (checkInTasks) {
            config!.taskDetail = checkInTasks;
        } else {
            let res = await TaskAPI.detailTask(id);
            if (res.Status) {
                config!.taskDetail = res.Data.data;
            }
        }
    }
    const onActionMenu = async (type: TYPE_ACTION_TASK) => {
        switch (type) {
            case TYPE_ACTION_TASK.DONE:
                detail!.is_done = 1;
                onUpdateTask();
                break;
            case TYPE_ACTION_TASK.INPROGESS:
                detail!.is_done = 0;
                onUpdateTask();
                break;
            case TYPE_ACTION_TASK.DETAIL:
                config!.isShowDetail = true
                config!.taskDetail = detail!;
                break;
            case TYPE_ACTION_TASK.DUPLICATE:
                showLoading();
                await duplicateTask(detail!.id);
                hideLoading();
                break;
            case TYPE_ACTION_TASK.MILESTONE:
                detail!.is_milestone = 1;
                onUpdateTask();
                break;
            case TYPE_ACTION_TASK.UN_MILESTONE:
                detail!.is_milestone = 0;
                onUpdateTask();
                break;
            case TYPE_ACTION_TASK.CHANGE_IMMEDIATELY:
                detail!.type = TYPE_TASK.IMMEDIATELY;
                onUpdateTask();
                break;
            case TYPE_ACTION_TASK.CHANGE_PLANNING:
                detail!.type = TYPE_TASK.PLANNING;
                onUpdateTask();
                break;
            case TYPE_ACTION_TASK.DELETE:
                showLoading();
                await deleteTask(detail!.id);
                hideLoading();
                forceUpdate()
                break;
            default:
                break;
        }
    }

    const handleInputESTChange = (e) => {
        const value = e.target.value;
        // Ensure value is a valid number before updating
        if (value === "" || isNaN(Number(value))) {
            inputESTRef.current.value = "";  // Clear input if invalid
            return;
        }

        config!.taskDetail!.estimated_hours = Number(value); // Update config with the numeric value
    }



    const renderRightMenu = () => {
        let menu = menuTask;
        menu = menu.filter(x => x.type !== TYPE_ACTION_TASK.DETAIL)
        if (detail?.is_milestone) {
            menu = menu.filter(x => x.type !== TYPE_ACTION_TASK.MILESTONE)
        }
        if (!detail?.is_milestone) {
            menu = menu.filter(x => x.type !== TYPE_ACTION_TASK.UN_MILESTONE)
        }
        if (detail?.is_done) {
            menu = menu.filter(x => x.type !== TYPE_ACTION_TASK.DONE)
        }
        if (!detail?.is_done) {
            menu = menu.filter(x => x.type !== TYPE_ACTION_TASK.INPROGESS)
        }
        if (detail?.type === TYPE_TASK.IMMEDIATELY) {
            menu = menu.filter(x => x.type !== TYPE_ACTION_TASK.CHANGE_IMMEDIATELY)
            if (detail?.is_done) {
                menu = menu.filter(x => x.type !== TYPE_ACTION_TASK.CHANGE_PLANNING)
            }
        }
        if (detail?.type === TYPE_TASK.PLANNING) {
            menu = menu.filter(x => x.type !== TYPE_ACTION_TASK.CHANGE_PLANNING && x.type !== TYPE_ACTION_TASK.DONE)
        }
        return <div className="shadow-lg bg-white text-gray-700 border rounded w-[200px]">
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
    }

    return <div className="flex flex-col fixed z-50 bg-white border-l right-0 bottom-0 top-0 w-[600px] h-full">
        <div className="h-[52px] px-4 py-3 flex flex-row border-b justify-between items-center">
            <button
                disabled={!detail?.is_done && detail?.type === TYPE_TASK.PLANNING}
                onClick={() => {
                    detail!.is_done = detail?.is_done ? 0 : 1;
                    onUpdateTask();
                    forceUpdate();
                }}
                className={classNames("space-x-1 flex hover:border-green-400 hover:text-green-400 flex-row items-center py-1 px-2.5 border",
                    { "border-green-400 text-green-400": detail?.is_done }
                )}>
                <IconBase icon="done-outline" size={16} color={"currentColor"} />
                <span>{detail?.is_done ? t("done") : t("check_done")}</span>
            </button>
            <div className="flex flex-row">
                <Dropdown
                    trigger={["click"]}
                    dropdownRender={() => renderRightMenu()}
                >
                    <button className="w-7 h-7 justify-center items-center flex">
                        <Icon path={mdiDotsHorizontal} size={"16px"} />
                    </button>
                </Dropdown>

                <button onClick={() => {
                    config!.isShowDetail = false
                    config!.taskDetail = undefined;
                }}
                    className="w-7 h-7 justify-center items-center flex">
                    <Icon path={mdiArrowCollapseRight} size={"16px"} />
                </button>
            </div>
        </div>
        <div data-overlayscrollbars-initialize className="pb-60  flex flex-col space-y-3">
            <div className="p-4 flex flex-col  space-y-3">
                {paths.length > 0 &&
                    <div className="flex flex-row space-x-1 items-center">
                        {paths.map((item, index) =>
                            <>
                                <button onClick={() => {
                                    onClickTask(item.id)
                                }}
                                    className="flex flex-row group">
                                    <span className="line-clamp-1 max-w-[150px] text-gray-500 text-left group-hover:text-blue-600 group-hover:underline">{item.name}</span>
                                </button>
                                {index < paths.length - 1 &&
                                    <div>
                                        <Icon path={mdiChevronRight} size={"16px"} color={Colors.gray[400]} />
                                    </div>
                                }
                            </>
                        )}
                    </div>
                }
                {detail?.is_milestone === 1 &&
                    <div className="space-x-2 flex flex-row items-center">
                        {!detail?.is_done ?
                            <IconBase icon="milestone-outline" size={19} color={Colors.green[400]} />
                            :
                            <IconBase icon="donemilestone-outline" size={19} color={Colors.green[400]} />
                        }
                        <span className="text-llg">{t('milestone')}</span>
                    </div>

                }
                <div className="mb-2 -mx-2">
                    <ReactTextareaAutosize
                        ref={inputSubject}
                        onKeyDown={(e) => { if (e.key === "Enter") e.preventDefault() }}
                        className={classNames("w-full px-2 py-2 text-llg font-medium rounded focus:outline-none focus:ring",
                            { "text-orange-400": config.taskDetail?.type === TYPE_TASK.PLANNING },
                            { "text-gray-700": config.taskDetail?.type === TYPE_TASK.IMMEDIATELY },
                        )}
                        // value={detail?.subject}
                        onChange={handleInputChange}
                        onBlur={() => onUpdateTask()}
                    />

                </div>
                <div className="flex flex-row h-7 items-center">
                    <div className="w-[120px] flex-none">
                        <span>{t("assigned")}</span>
                    </div>
                    <SelectUserSupportContainer onSelect={(item) => {
                        detail!.assigned = item;
                        onUpdateTask();
                        forceUpdate();
                    }}>
                        <div className="w-full h-[36px] flex items-center ">
                            {!detail?.assigned ?
                                <div className="border rounded-full border-dashed w-7 h-7 justify-center items-center flex">
                                    <Icon path={mdiAccountOutline} size={"18px"} color={Colors.gray[500]} />
                                </div>
                                :
                                <Tooltip title={detail!.assigned?.fullname}>
                                    <div className="flex flex-row items-center space-x-1">
                                        {detail!.assigned.avatar_image_id ?
                                            <ImageView id={detail!.assigned.avatar_image_id} className="w-4 h-4 object-cover rounded-full" />
                                            :
                                            <div style={{ backgroundColor: getColorFromId(detail.assigned.id!) }}
                                                className="w-4 h-4 rounded-full flex justify-center items-center">
                                                <span className="text-white text-[10px]">{detail.assigned?.fullname?.charAt(0).toLocaleUpperCase()}</span>
                                            </div>
                                        }
                                        <span className="line-clamp-1 text-lmd">{detail!.assigned?.fullname}</span>
                                    </div>
                                </Tooltip>
                            }
                        </div>
                    </SelectUserSupportContainer>
                </div>
                <div className="flex flex-row h-7 items-center">
                    <div className="w-[120px] flex-none">
                        <span>{t("support")}</span>
                    </div>
                    <SelectUserSupportContainer onSelect={(item) => {
                        detail!.supporter = item;
                        onUpdateTask();
                        forceUpdate();
                    }}>
                        <div className="w-full h-[36px] flex items-center ">
                            {!detail?.supporter ?
                                <div className="border rounded-full border-dashed w-7 h-7 justify-center items-center flex">
                                    <Icon path={mdiAccountOutline} size={"18px"} color={Colors.gray[500]} />
                                </div>
                                :
                                <Tooltip title={detail?.supporter?.fullname}>
                                    <div className="flex flex-row items-center space-x-1">
                                        {detail?.supporter?.avatar_image_id ?
                                            <ImageView id={detail?.supporter?.avatar_image_id} className="w-4 h-4 object-cover rounded-full" />
                                            :
                                            <div style={{ backgroundColor: getColorFromId(detail.supporter.id!) }}
                                                className="w-4 h-4 rounded-full flex justify-center items-center">
                                                <span className="text-white text-[10px]">{detail.supporter?.fullname?.charAt(0).toLocaleUpperCase()}</span>
                                            </div>
                                        }
                                        <span className="line-clamp-1 text-lmd">{detail?.supporter?.fullname}</span>
                                    </div>
                                </Tooltip>
                            }
                        </div>
                    </SelectUserSupportContainer>
                </div>
                <div className="flex flex-row h-7 items-center">
                    <div className="w-[120px] flex-none">
                        <span>{t("start_time")}</span>
                    </div>
                    <div className="flex flex-row items-center flex-none space-x-2">
                        <SelectDateCustomTime
                            date={moment(detail?.start_date || new Date())}
                            onChange={(value) => {
                                detail!.start_date = value;
                                onUpdateTask();
                                forceUpdate();
                            }}
                        >
                            <Tooltip title={moment(detail?.start_date).format("HH:mm") === "00:00" ? moment(detail?.start_date).format('DD MMMM') : moment(detail?.start_date).format('HH:mm DD MMMM')}>
                                <div className="w-full h-[36px] flex items-center pt-0.5">
                                    {!detail?.start_date ?
                                        <div className="group2-hover:visible invisible border rounded-full border-dashed w-7 h-7 justify-center items-center flex">
                                            <Icon path={mdiCalendarOutline} size={"18px"} color={Colors.gray[500]} />
                                        </div>
                                        :
                                        <div className="flex flex-row items-center space-x-1">
                                            <div className="border rounded-full border-dashed w-7 h-7 justify-center items-center flex">
                                                <Icon path={mdiCalendarOutline} size={"18px"} color={Colors.gray[500]} />
                                            </div>
                                            <span className="text-lmd text-gray-700">
                                                {moment(detail?.start_date).format("DD/MM/YYYY") === moment().format('DD/MM/YYYY') ? formatDateStringV2(detail?.start_date) : moment(detail?.start_date).format("DD MMMM")}
                                            </span>
                                        </div>
                                    }
                                </div>
                            </Tooltip>
                        </SelectDateCustomTime>
                        {detail?.start_date &&
                            <button onClick={() => {
                                detail!.start_date = undefined;
                                onUpdateTask();
                                forceUpdate();
                            }}>
                                <IconBase icon="close-outline" size={16} color={Colors.gray[500]} />
                            </button>
                        }
                    </div>
                    <div className="ml-10 flex-none mr-2">
                        <span>{t("end_time")}</span>
                    </div>
                    <div className="flex flex-row items-center flex-none space-x-2">
                        <SelectDateCustomTime
                            date={moment(detail?.due_date || new Date())}
                            onChange={(value) => {
                                detail!.due_date = value;
                                onUpdateTask();
                                forceUpdate();
                            }}
                        >
                            <Tooltip title={moment(detail?.due_date).format("HH:mm") === "00:00" ? moment(detail?.due_date).format('DD MMMM') : moment(detail?.due_date).format('HH:mm DD MMMM')}>
                                <div className="w-full h-[36px] flex items-center pt-0.5">
                                    {!detail?.due_date ?
                                        <div className="group2-hover:visible invisible border rounded-full border-dashed w-7 h-7 justify-center items-center flex">
                                            <Icon path={mdiCalendarOutline} size={"18px"} color={Colors.gray[500]} />
                                        </div>
                                        :
                                        <div className="flex flex-row items-center space-x-1">
                                            <div className="border rounded-full border-dashed w-7 h-7 justify-center items-center flex">
                                                <Icon path={mdiCalendarOutline} size={"18px"} color={Colors.gray[500]} />
                                            </div>
                                            <span className="text-lmd text-gray-700">
                                                {moment(detail?.due_date).format("DD/MM/YYYY") === moment().format('DD/MM/YYYY') ? formatDateStringV2(detail?.due_date) : moment(detail?.due_date).format("DD MMMM")}
                                            </span>
                                        </div>
                                    }
                                </div>
                            </Tooltip>
                        </SelectDateCustomTime>
                        {detail?.due_date &&
                            <button onClick={() => {
                                detail!.due_date = undefined;
                                onUpdateTask();
                                forceUpdate();
                            }}>
                                <IconBase icon="close-outline" size={16} color={Colors.gray[500]} />
                            </button>
                        }
                    </div>
                </div>
                <div className="flex flex-row h-7 items-center">
                    <div className="w-[120px] flex-none">
                        <span>{t("est")}</span>
                    </div>
                    <input
                        onKeyDown={(e) => { if (e.key === "Enter") e.preventDefault() }}
                        onChange={handleInputESTChange}
                        ref={inputESTRef}
                        onBlur={onUpdateTask}
                        placeholder={t("enter_est")!}
                        className={classNames(`border-b border-white focus:border-gray-200 w-full px-1 bg-transparent 
                            border-transparent focus:outline-none`,
                        )}
                    />
                </div>
                <div className="flex flex-row h-7 items-center">
                    <div className="w-[120px] flex-none">
                        <span>{t("project")}</span>
                    </div>
                    <SelectProjectContainer
                        onSelect={(item) => {
                            detail!.project = { id: item.id, name: item.name, color: item.color };
                            onUpdateTask();
                            forceUpdate();
                        }}>
                        <div className="w-full h-full ">
                            {!detail?.project?.id ?
                                <div className="border rounded-full border-dashed w-7 h-7 justify-center items-center flex">
                                    <Icon path={mdiFileSearch} size={"18px"} color={Colors.gray[500]} />
                                </div>

                                :
                                <div className="flex flex-col items-start justify-start">
                                    <div className="flex flex-row space-x-1 items-center rounded-full px-2 py-1 bg-gray-100">
                                        <div className="w-2 h-2 rounded-[2px] flex-none"
                                            style={{ backgroundColor: detail?.project?.color }}
                                        />
                                        <span className="">{detail.project?.name}</span>
                                        <button onClick={(e) => {
                                            detail!.project = undefined;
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
                <div className="flex flex-row h-7 items-center">
                    <div className="w-[120px] flex-none">
                        <span>{t("priority")}</span>
                    </div>
                    <SelectPriorityContainer
                        onSelect={(item) => {
                            detail!.priority = item;
                            onUpdateTask();
                            forceUpdate();
                        }}>
                        {detail?.priority ?
                            <div className="flex">
                                <div className="rounded-full px-2.5 py-1"
                                    style={{ backgroundColor: detail.priority?.color }}
                                >
                                    <span className="text-white">{detail.priority?.name}</span>
                                </div>
                            </div>
                            :
                            <div className="border rounded-full border-dashed w-7 h-7 justify-center items-center flex">
                                <Icon path={mdiPriorityHigh} size={"18px"} color={Colors.gray[500]} />
                            </div>

                        }
                    </SelectPriorityContainer>
                </div>
                <div className="flex flex-row h-7 items-center">
                    <div className="w-[120px] flex-none">
                        <span>{t("status")}</span>
                    </div>
                    <SelectStatusContainer
                        onSelect={(item) => {
                            detail!.status = item;
                            onUpdateTask();
                            forceUpdate();
                        }}>
                        {detail?.status ?
                            <div className="flex">
                                <div className="rounded-full px-2.5 py-1"
                                    style={{ backgroundColor: detail.status?.color }}
                                >
                                    <span className="text-white">{detail.status?.name}</span>
                                </div>
                            </div>
                            :
                            <div className="border rounded-full border-dashed w-7 h-7 justify-center items-center flex">
                                <Icon path={mdiListStatus} size={"18px"} color={Colors.gray[500]} />
                            </div>

                        }
                    </SelectStatusContainer>
                </div>
                <div className="flex flex-col space-y-2">
                    <span>{t("description")}</span>
                    <div className=" -mx-2">
                        <textarea
                            placeholder={t("enter_description")!}
                            value={detail?.description}
                            onChange={(e) => {
                                detail!.description = e.target.value;
                            }}
                            onBlur={onUpdateTask}
                            autoComplete="off"
                            className={`focus:outline-none hover:border-gray-200 border focus:border-gray-200 
                        p-2 bg-transparent focus:ring-2 border-white
                    focus:ring-transparent w-full h-[100px] hover:none `}
                        />
                    </div>
                </div>
            </div>
            <SubTasks detail={detail} />
            <CommentTask detail={detail} />
        </div>

    </div >
})