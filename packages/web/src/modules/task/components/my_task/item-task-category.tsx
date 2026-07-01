import { mdiCircleOutline, mdiClose, mdiRadioboxMarked } from "@mdi/js";
import { Icon } from "@mdi/react";
import { Modal } from "antd";
import classNames from "classnames";
import { TYPE_TASK, TYPE_TASK_SCREEN, TaskCategoryModel, TaskModel } from "core-model";
import { useMyTasksContext } from "core-modules";
import { observer } from "mobx-react";
import { useEffect, useReducer, useRef, useState } from "react";
import { Collapse } from "react-collapse";
import { useDrag, useDrop } from "react-dnd";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { hideLoading, showLoading } from "web-common";
import { ButtonBase, IconBase } from "web-components";
import { ItemTypes } from "../../containers/my_task/list-task";
import { ItemTask } from "./item-task";
interface IProps {
    category: TaskCategoryModel;
    index: number;
    moveCategory: (dragIndex: number, hoverIndex: number) => void;
    moveTask: (fromTaskId: number, fromCategoryId?: number, toTaskId?: number, toCategoryId?: number) => void;
}
export const ItemTaskCategory = observer(({ category, index, moveCategory, moveTask }: IProps) => {
    const [t] = useTranslation("task");
    const [isOpen, setOpen] = useState(true);
    const [isAddTask, setAddTask] = useState(false);
    const [isFirstTask, setFirstTask] = useState(false);
    const [menuPosition, setMenuPosition] = useState({ x: 0, y: 0 });
    const [showAction, setShowAction] = useState<boolean>(false);
    const inputRef = useRef<any>();
    const { config, updateCategory, deleteCategory } = useMyTasksContext();
    const [data, setData] = useState<TaskModel[]>([])
    const [, forceUpdate] = useReducer(x => x + 1, 0);
    const [openModalDelete, setOpenModalDelete] = useState(false);
    const [typeDelete, setTypeDelete] = useState<1 | 2>(1);
    const hideMenu = () => {
        setShowAction(false)
    }

    const getTasks = () => {
        if (category?.id != null) {
            if (config?.type_screen === TYPE_TASK_SCREEN.ALL_TASK) {
                let temp: TaskModel[] = config?.tasks.filter(x => x.category_in_all === category.id) || [];
                temp = temp.sort((a, b) => a.sort_order! - b.sort_order!)
                setData(temp)
            }
            if (config?.type_screen === TYPE_TASK_SCREEN.MY_TASK) {
                let temp: TaskModel[] = config?.tasks.filter(x => x.category_id === category.id) || [];
                temp = temp.sort((a, b) => a.sort_order_my_task! - b.sort_order_my_task!)
                setData(temp)
            }

        } else {
            if (config?.type_screen === TYPE_TASK_SCREEN.ALL_TASK) {
                let temp: TaskModel[] = config?.tasks.filter(x => x.category_in_all == null) || [];
                temp = temp.sort((a, b) => a.sort_order! - b.sort_order!)
                setData(temp)
            }
            if (config?.type_screen === TYPE_TASK_SCREEN.MY_TASK) {
                let temp: TaskModel[] = config?.tasks.filter(x => x.category_id == null) || [];
                temp = temp.sort((a, b) => a.sort_order_my_task! - b.sort_order_my_task!)
                setData(temp)
            }
        }
    }

    useEffect(() => {
        getTasks()
    }, [config?.tasks, category?.id])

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

    // Hàm để cập nhật kích thước của ô input
    const updateInputSize = () => {
        if (inputRef.current && category.name) {
            inputRef.current.size = Math.max(1, category.name.length);
        }
    };

    useEffect(() => {
        updateInputSize();
    }, [category.name]);

    const onDeleteCategory = () => {
        setOpenModalDelete(true)
    }

    const onSubmitDelete = async () => {
        showLoading();
        await deleteCategory(category.id, typeDelete);
        hideLoading();
        setOpenModalDelete(false);
    }

    const [{ isDragging }, drag] = useDrag({
        type: ItemTypes.CATEGORY,
        item: { type: ItemTypes.CATEGORY, index },
        collect: monitor => ({
            isDragging: monitor.isDragging(),
        }),
    });

    const [, drop] = useDrop({
        accept: [ItemTypes.CATEGORY, ItemTypes.TASK],
        drop(item: any, monitor) {
            if (item.type === ItemTypes.CATEGORY) {
                if (!dragRef.current || index === item.index) {
                    return;
                }
                const dragIndex = item.index;
                const hoverIndex = index;
                moveCategory(dragIndex, hoverIndex);
                item.index = hoverIndex;
            }
            if (item.type === ItemTypes.TASK) {
                const hoverIndex = category.id;
                const fromTaskId = item.id;
                let fromCategoryId = undefined;
                if (config?.type_screen === TYPE_TASK_SCREEN.ALL_TASK) {
                    fromCategoryId = item.category_in_all;
                }
                if (config?.type_screen === TYPE_TASK_SCREEN.MY_TASK) {
                    fromCategoryId = item.category_id;
                }

                const toTaskId = item.id;
                const toCategoryId = category.id;
                moveTask(fromTaskId, fromCategoryId, undefined, toCategoryId as any);
                item.index = index;
            }
        },
    });

    const dragRef = useRef(null);
    drag(drop(dragRef));

    let prevItemCate: any = undefined;
    if (data.length > 0) {
        config?.tasks.forEach(task => {
            if (task.category_id !== category.id)
                prevItemCate = task;
            else
                return;
        });
    } else {
        let indexCate = config?.listTask.findIndex(x => x.id === category.id);
        if (indexCate && indexCate > 0) {
            for (let i = indexCate - 1; i >= 0; i--) {
                let listTaskPrevCate = config?.tasks.filter(x => x.category_id === config.listTask[i].id);
                if (listTaskPrevCate && listTaskPrevCate.length > 0) {
                    prevItemCate = listTaskPrevCate[listTaskPrevCate.length - 1];
                    break;
                }
            }
        }
    }

    return <div >
        <Modal open={openModalDelete}
            footer={null}
            closeIcon={null}
            closable={false}
        >
            <div className="-m-5">
                <div className="flex flex-row items-center justify-between border-b px-3 py-3">
                    <span className="text-llg text-gray-700 font-medium">{t("notification")}</span>
                    <button onClick={() => setOpenModalDelete(false)}>
                        <Icon path={mdiClose} size={"20px"} color={Colors.gray[900]} />
                    </button>
                </div>
                <div className="p-3 space-y-2">
                    <span>{t("content_delete1")} {data.length} {t("task")}</span>
                    <div onClick={() => { setTypeDelete(1) }}
                        className="cursor-pointer flex flex-row items-center space-x-1">
                        <Icon path={typeDelete === 1 ? mdiRadioboxMarked : mdiCircleOutline} size={"16px"} color={Colors.gray[700]} />
                        <span>{t("delete_and_move")}</span>
                    </div>
                    <div onClick={() => { setTypeDelete(2) }}
                        className="cursor-pointer flex flex-row items-center space-x-1">
                        <Icon path={typeDelete === 2 ? mdiRadioboxMarked : mdiCircleOutline} size={"16px"} color={Colors.gray[700]} />
                        <span>{t("delete_all")}</span>
                    </div>
                </div>
                <div className="px-3 py-2 flex flex-row justify-end space-x-3 border-t">
                    <ButtonBase
                        size="xs"
                        onClick={() => { setOpenModalDelete(false) }}
                        label={t("cancel")!}
                    />
                    <ButtonBase
                        template="ActionBlue"
                        size="xs"
                        onClick={() => { onSubmitDelete() }}
                        label={t("confirm")!}
                    />
                </div>
            </div>
        </Modal>
        {category.id !== null &&
            <div
                style={{ opacity: isDragging ? 0.5 : 1 }}
                ref={dragRef}
                // style={{ opacity }}
                onContextMenu={(e) => { onContextMenu(e) }}
                className={classNames("flex flex-row cursor-pointer w-full items-center border-b ",
                    { "xxl:w-[2400px] w-[2040px]": config?.type_screen === TYPE_TASK_SCREEN.ALL_TASK },
                    { "xxl:w-[2150px] w-[1840px]": config?.type_screen === TYPE_TASK_SCREEN.MY_TASK }
                )}
            >
                <div className="sticky left-0 z-10 bg-white px-3 h-[44px] flex flex-row group2 space-x-2 items-center">
                    <button onClick={() => setOpen(!isOpen)}>
                        <IconBase icon={isOpen ? "arrowup" : "arrowdown"} size={16} color={Colors.gray[900]} />
                    </button>
                    <div onClick={(e) => e.stopPropagation()}
                        className="flex flex-col items-start flex-none">
                        <input
                            value={category.name}
                            ref={inputRef}
                            className="font-medium text-llg mx-1 w-full bg-transparent focus:outline-none focus:ring rounded"
                            onChange={(e) => {
                                category.name = e.target.value;
                                forceUpdate();
                            }}
                            onBlur={() => { updateCategory(category) }}
                        />
                    </div>
                    <button className="group2-hover:visible invisible" onClick={(e) => {
                        setFirstTask(true);
                    }}>
                        <IconBase icon={"add-outline"} size={16} color={Colors.gray[900]} />
                    </button>
                </div>
            </div>
        }
        {showAction && (
            <div
                style={{
                    position: "fixed",
                    top: `${menuPosition.y}px`,
                    left: `${menuPosition.x}px`,
                    zIndex: 2000
                }}
            >
                <div className="shadow-lg bg-white text-gray-700 border rounded w-[128px]">
                    <button onClick={() => {
                        inputRef.current.focus();
                        setShowAction(false)
                    }}
                        className="h-[36px] w-full hover:bg-gray-50 flex items-center px-2.5">
                        <span>{t("edit_group_name")}</span>
                    </button>
                    <button onClick={() => {
                        onDeleteCategory()
                        setShowAction(false)
                    }}
                        className="h-[36px] w-full hover:bg-gray-50 flex items-center px-2.5">
                        <span>{t("remove_group")}</span>
                    </button>
                </div>
            </div>
        )}
        {!isDragging && isFirstTask &&
            <AddTask
                prevItem={prevItemCate}
                isFirstTask
                close={() => setFirstTask(false)}
                category={category}
                forceUpdate={forceUpdate}
            />
        }
        <Collapse isOpened={isDragging ? false : isOpen}>
            {data?.map((obj, i) => {
                if (obj.is_darft) {
                    return <AddTask
                        prevItem={config?.tasks?.findIndex(x => x.id === obj.id) != -1 ? config?.tasks[config?.tasks.findIndex(x => x.id === obj.id) - 1] : undefined}
                        key={obj.id}
                        itemDarft={obj}
                        close={() => {
                            if (!obj.subject) {
                                config!.tasks = config!.tasks.filter(x => x.id !== obj.id)
                                forceUpdate();
                            }
                        }}
                        category={category}
                        forceUpdate={forceUpdate}
                    />
                } else
                    return <ItemTask task={obj} key={obj.id}
                        group={category}
                        moveTask={moveTask}
                        index={i}
                    />
            }
            )}
        </Collapse>

        {isAddTask &&
            <AddTask close={() => setAddTask(false)}
                category={category}
                forceUpdate={forceUpdate}
                prevItem={data.length > 0 ? data[data.length - 1] : prevItemCate}
            />
        }
        {!isDragging &&
            <div className={classNames("border-b ",
                { "xxl:w-[2400px] w-[2040px]": config?.type_screen === TYPE_TASK_SCREEN.ALL_TASK },
                { "xxl:w-[2150px] w-[1840px]": config?.type_screen === TYPE_TASK_SCREEN.MY_TASK }
            )}>
                <button onClick={() => setAddTask(true)}
                    className="h-[36px] px-8 sticky left-0 z-10">
                    <span className="text-gray-500">{t("add_task")}...</span>
                </button>
            </div>
        }
    </div >
})
interface IAddTask {
    close: () => void;
    category?: any;
    forceUpdate: () => void;
    isFirstTask?: boolean;
    itemDarft?: TaskModel;
    prevItem?: TaskModel;
}
const AddTask = observer(({ isFirstTask, close, category, itemDarft, forceUpdate, prevItem }: IAddTask) => {
    const [t] = useTranslation("task");
    const [task, setTask] = useState<TaskModel>(new TaskModel());
    const { addNewTask, filter, config } = useMyTasksContext();
    const inputRef = useRef<any>();
    useEffect(() => {
        if (isFirstTask) {
            if (config?.type_screen === TYPE_TASK_SCREEN.ALL_TASK) {
                task.category_in_all = category.id;
            }
            if (config?.type_screen === TYPE_TASK_SCREEN.MY_TASK) {
                task.category_id = category.id;
            }
            task.is_first_cate = true;
            task.type = filter?.type === "all" ? TYPE_TASK.PLANNING : filter?.type;
        }
    }, [isFirstTask])

    useEffect(() => {
        if (itemDarft) {
            setTask({
                ...itemDarft,
                type: filter?.type === "all" ? TYPE_TASK.PLANNING : filter?.type
            })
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
            await addNewTask(category, {
                ...task,
                type: filter?.type === "all" ? TYPE_TASK.PLANNING : filter?.type
            }, prevItem);
            hideLoading()
            close()
        }
    }
    const handleKeyDown = async (event) => {
        if (event.key === 'Enter') {
            if (task.subject) {
                showLoading()
                await addNewTask(category, JSON.parse(JSON.stringify({
                    ...task,
                    type: filter?.type === "all" ? TYPE_TASK.PLANNING : filter?.type
                })), prevItem);
                hideLoading()
                let newTask = new TaskModel();
                Object.assign(task, newTask);
                forceUpdate();
                inputRef.current.value = "";
            }
        }
    };

    return <div className="w-full flex flex-row h-[36px] border-y items-center text-gray-500">
        <div className="w-[40%] flex-none px-3 h-full flex items-center space-x-1 pl-8">
            {task.is_milestone === 1 ?
                <IconBase icon="milestone-outline" size={19} color={Colors.green[400]} />
                :
                <Icon path={mdiCircleOutline} size={"20px"} color={Colors.gray[500]} />
            }
            <input
                ref={inputRef}
                autoFocus
                className={classNames(" hover:border focus:border-none focus:outline-none min-w-[100px]",
                    { "text-orange-400": filter?.type === TYPE_TASK.PLANNING || filter?.type === "all" },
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
        <div className="flex flex-row w-full h-full">
            {/* <div className="w-[28%] px-3 border-r h-full flex items-center">
                <span>{t("project")}</span>
            </div>
            <div className="w-[20%] px-3 border-r h-full flex items-center">
                <span>{t("support")}</span>
            </div>
            <div className="w-[13%] px-3 border-r h-full flex items-center">
                <span>{t("start_time")}</span>
            </div>
            <div className="w-[13%] px-3 border-r h-full flex items-center">
                <span>{t("end_time")}</span>
            </div>
            <div className="w-[13%] px-3 border-r h-full flex items-center">
                <span>{t("priority")}</span>
            </div>
            <div className="w-[13%] px-3 h-full flex items-center">
                <span>{t("status")}</span>
            </div> */}
        </div>
    </div >
})