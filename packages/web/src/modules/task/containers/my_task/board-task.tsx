import React, { useEffect, useReducer, useRef, useState } from 'react';

import { mdiChevronDown, mdiCircleOutline, mdiClose, mdiDotsHorizontal, mdiMenu, mdiPlus, mdiRadioboxMarked, mdiRunFast, mdiTextBoxCheckOutline } from '@mdi/js';
import { Icon } from '@mdi/react';
import { Dropdown, Modal } from 'antd';
import { TYPE_TASK, TYPE_TASK_SCREEN, TaskCategoryModel, TaskModel } from 'core-model';
import { useMyTasksContext } from 'core-modules';
import { observer } from 'mobx-react';
import { useDrag, useDrop } from 'react-dnd';
import { useTranslation } from 'react-i18next';
import { Colors } from 'web-assets';
import { hideLoading, showLoading } from 'web-common';
import { ButtonBase, ButtonIcon } from 'web-components';
import { AddTaskInBoard } from '../../components/my_task/add-task-in-board';
import { TaskKanbanCard } from '../../components/my_task/task-kanban-card';
import { ItemTypes } from './list-task';
interface IProps {
    category: TaskCategoryModel;
    index: number;
    moveCategory: (dragIndex: number, hoverIndex: number) => void;
    moveTask: (fromTaskId: number, fromCategoryId?: number, toTaskId?: number, toCategoryId?: number) => void;
}
const TaskList = observer(({ index, category, moveCategory, moveTask }: IProps) => {
    const [t] = useTranslation("task");
    const { filter, config, addTaskInBoard, updateCategory, deleteCategory } = useMyTasksContext();
    const [data, setData] = useState<TaskModel[]>([])
    const [, forceUpdate] = useReducer(x => x + 1, 0);
    const [openModalDelete, setOpenModalDelete] = useState(false);
    const [typeDelete, setTypeDelete] = useState<1 | 2>(1);
    const [editName, setEditName] = useState(false);
    let inputRef = useRef<any>();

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

    const [{ isDragging, clientOffset }, drag] = useDrag({
        type: ItemTypes.CATEGORY,
        item: { type: ItemTypes.CATEGORY, index },
        collect: monitor => ({
            isDragging: monitor.isDragging(),
            canDrop: monitor.canDrag(),
            clientOffset: monitor.getClientOffset(),
        }),
    });
    const [, drop] = useDrop({
        accept: [ItemTypes.CATEGORY, ItemTypes.TASK],
        drop(item: any, monitor) {
            if (item.type === ItemTypes.CATEGORY) {
                if (!dragRef.current || index === item.index || !category.id) {
                    return;
                }
                const dragIndex = item.index;
                const hoverIndex = index;
                moveCategory(dragIndex, hoverIndex);
                item.index = hoverIndex;
            }
            if (item.type === ItemTypes.TASK) {
                if (config!.isDragging) return;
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

    const onAddTaskTemp = (type: "BOTTOM" | "TOP") => {
        addTaskInBoard(category?.id, type);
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

    return (
        <div ref={category.id != null ? dragRef : null}
            // style={{ opacity: isDragging ? 0.5 : 1, backgroundColor: isDragging ? Colors.gray[200] : Colors.white }}
            className='cursor-pointer flex flex-col h-full bg-gray-50 min-h-0'>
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
            <div className='px-3 py-3 w-full flex flex-row items-center justify-between'>
                {category?.id === null &&
                    <div className='h-8 flex flex-row items-center'>
                        <span className='text-llg  font-medium'>{t("category_unknow")} ({category.total_task || 0})</span>
                    </div>
                }
                {category?.id !== null &&
                    <>
                        {!editName ?
                            <div onClick={() => setEditName(true)} className='cursor-pointer w-full h-8 flex flex-row items-center'>
                                <span className='text-llg font-medium w-full'>{category.name} ({category.total_task || 0})</span>
                            </div>
                            :
                            <input
                                autoFocus
                                value={category.name}
                                ref={inputRef}
                                className="font-medium text-llg  h-8 px-1 w-full bg-transparent focus:outline-none focus:ring rounded"
                                onChange={(e) => {
                                    category.name = e.target.value;
                                    forceUpdate();
                                }}
                                onBlur={() => {
                                    updateCategory(category)
                                    setEditName(false)
                                }}
                            />
                        }
                    </>
                }
                <div className='space-x-1 flex flex-row flex-none'>
                    <button onClick={() => onAddTaskTemp("TOP")}>
                        <Icon path={mdiPlus} size={"16px"} />
                    </button>
                    <Dropdown trigger={["click"]}
                        dropdownRender={() =>
                            <div className="shadow-lg bg-white text-gray-700 border rounded w-[128px]">
                                <button onClick={() => {
                                    inputRef.current.focus();
                                }}
                                    className="h-[36px] w-full hover:bg-gray-50 flex items-center px-2.5">
                                    <span>{t("edit_group_name")}</span>
                                </button>
                                <button onClick={(e) => {
                                    onDeleteCategory()
                                    e.preventDefault();
                                }}
                                    className="h-[36px] w-full hover:bg-gray-50 flex items-center px-2.5">
                                    <span>{t("remove_group")}</span>
                                </button>
                            </div>
                        }>
                        <button>
                            <Icon path={mdiDotsHorizontal} size={"16px"} />
                        </button>
                    </Dropdown>

                </div>
            </div>

            <div className='flex flex-col px-3 overflow-y-auto w-[270px]'>
                {data.map((task, index) => {
                    if (task.is_darft) {
                        return <AddTaskInBoard
                            category={category}
                            close={() => {
                                if (!task.subject) {
                                    config!.tasks = config!.tasks.filter(x => x.id !== task.id);
                                    forceUpdate();
                                }
                            }}
                            forceUpdate={forceUpdate} />
                    } 
                    else {
                        return <TaskKanbanCard key={task.id} task={task} group={category} index={index} moveTask={moveTask} />
                    }
                })}
                <button onClick={() => onAddTaskTemp("BOTTOM")}
                    className='flex flex-row items-center rounded hover:bg-gray-100 w-full flex-none h-10 bg-gray-50 justify-center'>
                    <Icon path={mdiPlus} size={"20px"} />
                    <span className='text-lmd'>{t("add_task")}</span>
                </button>
            </div>
        </div>
    );
});

export const TaskListKanban = observer(React.forwardRef(({ }, ref) => {
    const { filter, config, updateSortCate, sortTask } = useMyTasksContext();
    const [t] = useTranslation("task");
    const menuType = [
        {
            key: "all",
            label: t('all'),
            icon: mdiMenu,
            color: Colors.gray[900]
        },
        {
            key: TYPE_TASK.PLANNING,
            label: t('planning'),
            icon: mdiTextBoxCheckOutline,
            color: Colors.orange[400]
        },
        {
            key: TYPE_TASK.IMMEDIATELY,
            label: t('immediately'),
            icon: mdiRunFast,
            color: Colors.gray[700]
        },
    ]

    const moveCategory = async (dragIndex, hoverIndex) => {
        const dragCategory = config?.listTask[dragIndex];
        config?.listTask.splice(dragIndex, 1);
        config?.listTask.splice(hoverIndex, 0, dragCategory!);
        let indexMove: number | undefined;
        let toCategoryId: number | null | undefined = null;
        if (config?.type_screen === TYPE_TASK_SCREEN.ALL_TASK) {
            if (hoverIndex - 1 >= 0)
                indexMove = config?.listTask[hoverIndex - 1].sort_order!;
            toCategoryId = config?.listTask[hoverIndex - 1].id!;
        }
        if (config?.type_screen === TYPE_TASK_SCREEN.MY_TASK) {
            if (hoverIndex - 1 >= 0) {
                indexMove = config?.listTask[hoverIndex - 1].sort_order_my_task!;
                toCategoryId = config?.listTask[hoverIndex - 1].id!;
            }
        }
        showLoading()
        await updateSortCate(config?.listTask[hoverIndex].id!, indexMove, toCategoryId)
        hideLoading();

    };

    const moveTask = async (fromTaskId: number, fromCategoryId?: number, toTaskId?: number, toCategoryId?: number) => {
        console.log("toTaskId", toTaskId)
        if (toTaskId) {
            let taskFromIndex = config?.tasks.findIndex(x => x.id === fromTaskId);
            let taskToIndex = config?.tasks.findIndex(x => x.id === toTaskId);
            if (taskFromIndex === undefined || taskToIndex === undefined || taskFromIndex === -1 || taskToIndex === -1) return;
            if (config?.type_screen === TYPE_TASK_SCREEN.ALL_TASK) {
                config!.tasks[taskFromIndex].category_in_all = toCategoryId;
            }
            if (config?.type_screen === TYPE_TASK_SCREEN.MY_TASK) {
                config!.tasks[taskFromIndex].category_id = toCategoryId;
            }
            const newTasks = [...JSON.parse(JSON.stringify(config?.tasks)) || []];
            const dragTask = newTasks[taskFromIndex];
            newTasks.splice(taskFromIndex, 1);
            newTasks.splice(taskToIndex, 0, dragTask);
            showLoading()
            await sortTask(dragTask.id)
            hideLoading();
        } else {
            let taskFromIndex = config?.tasks.findIndex(x => x.id === fromTaskId);
            if (!taskFromIndex) return;
            if (config?.type_screen === TYPE_TASK_SCREEN.ALL_TASK) {
                config!.tasks[taskFromIndex].category_in_all = toCategoryId;
            }
            if (config?.type_screen === TYPE_TASK_SCREEN.MY_TASK) {
                config!.tasks[taskFromIndex].category_id = toCategoryId;
            }
            const newTasks = [...config!.tasks || []];
            const dragTask = newTasks[taskFromIndex];
            newTasks.splice(taskFromIndex, 1);
            newTasks.push(dragTask);
            showLoading()
            await sortTask(dragTask.id!)
            hideLoading();
        }
    };


    return (
        <div className='w-full h-full flex flex-col'>
            <div className="px-3 py-2 flex flex-row justify-between items-center">
                <div />
                {/* <ButtonAdd iconLeft="add-outline" label={t('add_task')!}
                    onClick={() => { onCreateTask(); }}
                    template="ActionBlueOutline"
                    size="xxs"
                    menus={[
                        {
                            key: 'add_task',
                            label: t('add_task'),
                            onClick: () => {
                                onCreateTask();
                            }
                        },
                        {
                            key: 'milestone',
                            label: t('milestone'),
                            onClick: () => {
                                onCreateTask(true);
                            }
                        }
                    ]}
                /> */}
                <div className="flex flex-row items-center space-x-2">
                    <Dropdown menu={{
                        items: menuType.map((item) => ({ key: item.key, label: item.label })),
                        selectable: true,
                        selectedKeys: [filter?.type!],
                        onClick: (e) => {
                            filter!.type = e.key as any;
                        }
                    }}
                        trigger={["click"]}
                    >
                        <div className="flex cursor-pointer flex-row items-center space-x-1">
                            <Icon path={menuType.find(x => x.key === filter?.type)?.icon!} size={"16px"}
                                color={menuType.find(x => x.key === filter?.type)?.color}
                            />
                            <span style={{ color: menuType.find(x => x.key === filter?.type)?.color }}>{menuType.find(x => x.key === filter?.type)?.label}</span>
                            <Icon path={mdiChevronDown} size={"16px"} />
                        </div>
                    </Dropdown>
                    <ButtonIcon icon="sort-outline" size="xs" />
                    <ButtonIcon icon="filter-outline" size="xs" />
                </div>
            </div>
            <div className='flex flex-row h-full overflow-x-auto gap-x-2 px-2'>
                {config?.listTask.map((category, listIndex) => {
                    return <TaskList key={category.id} index={listIndex}
                        category={category}
                        moveCategory={moveCategory}
                        moveTask={moveTask} />;
                })}
            </div>
        </div>
    );
}));