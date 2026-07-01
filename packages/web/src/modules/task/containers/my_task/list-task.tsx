import { mdiChevronDown, mdiMenu, mdiRunFast, mdiTextBoxCheckOutline } from "@mdi/js";
import { Icon } from "@mdi/react";
import { Dropdown } from "antd";
import { TYPE_TASK, TYPE_TASK_SCREEN } from "core-model";
import { useMyTasksContext } from "core-modules";
import { observer } from "mobx-react";
import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { hideLoading, showLoading } from "web-common";
import { ButtonAdd, ButtonBase, ButtonIcon } from "web-components";
import { ItemTaskCategory } from "../../components/my_task/item-task-category";

export const ItemTypes = {
    CATEGORY: 'category',
    TASK: 'task',
};

export const ListTask = observer(() => {
    return <List />
})

const List = observer(() => {
    const [t] = useTranslation("task");
    const { filter, config, addTaskTemp, sortTask, updateSortCate } = useMyTasksContext();
    const [isAddCate, setAddCate] = useState(false);
    useEffect(() => {
        if (config?.isLoading)
            showLoading();
        else hideLoading();
    }, [config?.isLoading])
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

    const onCreateTask = (is_milestone?: boolean) => {
        addTaskTemp(is_milestone);
    }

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

    return <div className="flex flex-col w-full h-full">
        <div className="px-3 py-2 flex flex-row justify-between items-center">
            <div onClick={(e) => e.stopPropagation()}>
                <ButtonAdd iconLeft="add-outline" label={t('add_task')!}
                    onClick={(e) => {
                        onCreateTask();
                        e.stopPropagation();
                    }}
                    template="ActionBlueOutline"
                    size="small"
                    menus={[
                        {
                            key: 'add_task',
                            label: t('add_task'),
                            onClick: (e) => {
                                onCreateTask();
                                e.domEvent.stopPropagation();
                            }
                        },
                        {
                            key: 'milestone',
                            label: t('milestone'),
                            onClick: (e) => {
                                onCreateTask(true);
                                e.domEvent.stopPropagation();
                            }
                        }
                    ]}
                />
            </div>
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
        <div className="w-full h-full block overflow-x-auto overflow-y-auto flex-col min-h-0 min-w-0 ">
            {/* <div className="flex flex-col w-full h-full"> */}
            <div className="w-full sticky bg-white z-50 top-0 flex flex-row h-[34px] flex-none items-center text-gray-500">
                <div className="w-[500px] xxl:w-[600px] bg-white sticky left-0 border-y flex-none px-3 border-r h-full flex items-center">
                    <span>{t("task_name")}</span>
                </div>
                <div className="flex flex-row h-full bg-white">
                    <div className="w-[250px] xxl:w-[300px] flex-none px-3 border-r border-y h-full flex items-center">
                        <span>{t("project")}</span>
                    </div>
                    {config?.type_screen === TYPE_TASK_SCREEN.ALL_TASK &&
                        <div className="w-[200px] xxl:w-[250px] flex-none px-3 border-r border-y h-full flex items-center">
                            <span>{t("assigned")}</span>
                        </div>
                    }
                    <div className="w-[200px] xxl:w-[250px] flex-none px-3 border-r border-y h-full flex items-center">
                        <span>{t("support")}</span>
                    </div>
                    <div className="w-[180px] xxl:w-[200px] flex-none px-3 border-r border-y h-full flex items-center">
                        <span>{t("start_time")}</span>
                    </div>
                    <div className="w-[180px] xxl:w-[200px] flex-none px-3 border-r border-y h-full flex items-center">
                        <span>{t("end_time")}</span>
                    </div>
                    <div className="w-[180px] xxl:w-[200px] flex-none px-3 border-r border-y h-full flex items-center">
                        <span>{t("est")}</span>
                    </div>

                    <div className="w-[180px] xxl:w-[200px] flex-none px-3 border-r border-y h-full flex items-center">
                        <span>{t("priority")}</span>
                    </div>
                    <div className="w-[180px] xxl:w-[200px] flex-none px-3 h-full border-y flex items-center">
                        <span>{t("status")}</span>
                    </div>
                </div>
            </div>
            {config?.listTask.map((item, index) =>
                <ItemTaskCategory category={item}
                    key={index}
                    index={index}
                    moveCategory={moveCategory}
                    moveTask={moveTask}
                />
            )}
            <div className="sticky left-0 h-10 flex flex-row flex-none items-center px-3">
                {isAddCate ?
                    <AddCate close={() => setAddCate(false)} />
                    :
                    <div className="">
                        <ButtonBase
                            onClick={() => setAddCate(true)}
                            iconLeft="add-outline"
                            template="ActionBlueNoBorder"
                            label={t("add_group")!}
                            size="xxs"
                        />
                    </div>
                }
            </div>
        </div>
    </div>
})


interface IAddTask {
    close: () => void;
}
const AddCate = observer(({ close }: IAddTask) => {
    const [t] = useTranslation("task");
    const [name, setName] = useState<string>();
    const { addNewCate } = useMyTasksContext();
    const inputRef = useRef<any>();
    const onAddCateBlur = async () => {
        if (name) {
            showLoading()
            await addNewCate(name);
            hideLoading()
        }
        close()
    }
    const handleKeyDown = async (event) => {
        if (event.key === 'Enter') {
            if (name) {
                showLoading()
                await addNewCate(name);
                hideLoading()
            }
            close()
        }
    }


    return <div className="w-full h-10  flex flex-row items-center flex-none">
        <input
            ref={inputRef}
            autoFocus
            className="text-llg px-1 font-medium hover:border min-w-[500px]
            focus:outline-none border rounded-[2px]"
            onChange={(e) => {
                setName(e.target.value);
            }}
            placeholder={t("enter_cate_group")!}
            value={name}
            onBlur={onAddCateBlur}
            onKeyDown={handleKeyDown}
        />
    </div>
})