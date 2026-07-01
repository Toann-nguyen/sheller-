
import { makeObservable, observable } from "mobx";
import { observer } from "mobx-react";
import moment from "moment";
import React, { useContext, useEffect, useState } from "react";
import { BaseResponse, UserAPI } from "../../../based/servers";
import { TaskAPI } from "../../../based/servers/api/task.api";
import { IUser, TYPE_EDIT_STATUS, TYPE_TASK, TYPE_TASK_ADD, TYPE_TASK_SCREEN, TaskCategoryModel, TaskModel, TaskPriorityModel, TaskStatusModel } from "../../../models";

export class FilterMyTask {
    @observable type?: TYPE_TASK | "all" = "all";
    @observable time_fillter_type: "start_date" | "due_date" | "created_at" = "start_date";
    @observable startTime: moment.Moment = moment().add(-10, 'days');
    @observable endTime: moment.Moment = moment().add(20, 'days');
    constructor() {
        makeObservable(this);
    }
}
export class ConfigMyTask {
    @observable isShowDetail: boolean = false;
    @observable taskDetail?: TaskModel = undefined;
    @observable usersSupport: IUser[] = [];
    @observable isLoading: boolean = false;
    @observable itemSelectSubTask?: TaskModel = undefined;
    @observable listPriority: TaskPriorityModel[] = [];
    @observable listStatus: TaskStatusModel[] = [];
    @observable itemSelectTask?: TaskModel = undefined;
    @observable itemSelectGroup?: any = undefined;
    @observable listTask: TaskCategoryModel[] = [];
    @observable tasks: TaskModel[] = [];
    @observable type?: TYPE_TASK_ADD = undefined;
    @observable type_screen?: TYPE_TASK_SCREEN = undefined;
    @observable isDragging: boolean = false;
    constructor() {
        makeObservable(this);
    }
}

export type MyTaskContextType = {
    addTaskTemp: (is_milestone?: boolean, cagetory_id?: number | null) => void;
    addTaskInBoard: (category_id?: number | null, index?: "TOP" | "BOTTOM") => void;
    addNewTask: (category, item: TaskModel, prevItem?: TaskModel) => Promise<any>;
    addNewSubTask: (item: TaskModel) => Promise<TaskModel>;
    editPriorityTask: (param) => Promise<any>;
    editStatusTask: (param) => Promise<any>;
    config?: ConfigMyTask;
    addNewCate: (name) => Promise<any>;
    filter?: FilterMyTask;
    updateTask: (param) => Promise<BaseResponse>;
    deleteTask: (id) => Promise<any>;
    duplicateTask: (id) => Promise<any>;
    getDetailTask: (id) => Promise<TaskModel>;
    deleteCategory: (id, type) => Promise<any>;
    updateCategory: (category: TaskCategoryModel) => Promise<any>;
    sortTask: (task_id: number) => Promise<any>;
    updateSortCate: (cateId: number, index?: number, prevCategoryId?: number | null) => Promise<any>;
    addTaskFromDashboard: (item: TaskModel) => Promise<any>;
}
export const MyTaskContext = React.createContext<MyTaskContextType>({
    addTaskInBoard: () => { },
    addTaskTemp: () => { },
    addNewTask: (category, item) => Promise.resolve(),
    addNewSubTask: (item) => Promise.resolve(new TaskModel()),
    editPriorityTask: (param) => Promise.resolve(),
    editStatusTask: (param) => Promise.resolve(),
    config: undefined,
    addNewCate: () => Promise.resolve(),
    filter: undefined,
    updateTask: () => new Promise(() => { }),
    deleteTask: () => Promise.resolve(),
    duplicateTask: (id) => Promise.resolve(),
    getDetailTask: (id) => Promise.resolve(new TaskModel()),
    deleteCategory: () => Promise.resolve(),
    updateCategory: (category: TaskCategoryModel) => Promise.resolve(),
    sortTask: () => Promise.resolve(),
    updateSortCate: () => Promise.resolve(),
    addTaskFromDashboard: () => Promise.resolve(),

});
export function useMyTasksContext(): MyTaskContextType {
    return useContext(MyTaskContext)
}

interface IProps {
    children: React.ReactNode;
    type: TYPE_TASK_ADD;
    type_screen: TYPE_TASK_SCREEN;
}

export const MyTaskProvider = observer(({ children, type, type_screen }: IProps) => {
    const value = useProviderMyTaskContext({ type, type_screen })
    return <MyTaskContext.Provider value={value}>{children}</MyTaskContext.Provider>
})
interface IHook {
    type: TYPE_TASK_ADD;
    type_screen: TYPE_TASK_SCREEN;
}
function useProviderMyTaskContext({ type, type_screen }: IHook): MyTaskContextType {
    const [config] = useState<ConfigMyTask>(new ConfigMyTask());
    const [filter] = useState<FilterMyTask>(new FilterMyTask())

    useEffect(() => {
        config.type = type;
        config.type_screen = type_screen;
    }, [config])

    useEffect(() => {
        let param: any = {
            is_active: 1,
            is_get_all: 1
        }

        UserAPI.getUser(param).then((res) => {
            if (res.Status) {
                config.usersSupport = res.Data.data;
            }
        })
    }, [])

    const getPriority = async () => {
        TaskAPI.priorities().then((res) => {
            if (res.Status) {
                config.listPriority = res.Data.data.map((item) => {
                    return {
                        ...item,
                        status: TYPE_EDIT_STATUS.EDIT
                    }
                });
            }
        })
    }

    const getStatus = async () => {
        TaskAPI.statuses().then((res) => {
            if (res.Status) {
                config.listStatus = res.Data.data.map((item) => {
                    return {
                        ...item,
                        status: TYPE_EDIT_STATUS.EDIT
                    }
                });
            }
        })
    }

    useEffect(() => {
        getPriority();
        getStatus();
    }, [])

    const sortTask = async (task_id: number) => {
        let prevIndex = config.tasks.findIndex(x => x.id === task_id);
        let itemUpdate = config.tasks.find(x => x.id === task_id);
        let param: any = {
            index_type: type,

        }
        if (TYPE_TASK_SCREEN.MY_TASK === type_screen) {
            param.index_id = config.tasks[prevIndex - 1]?.sort_order_my_task || 0;
            param.category_id = itemUpdate?.category_id || undefined;
        }
        if (TYPE_TASK_SCREEN.ALL_TASK === type_screen) {
            param.index_id = config.tasks[prevIndex - 1]?.sort_order || 0;
            param.category_in_all = itemUpdate?.category_id || undefined;
        }
        let res = await TaskAPI.updateOrderTask(task_id, param);
        if (res.Status) {
            getListTask();
        }
    }

    const addTaskFromDashboard = async (item: TaskModel) => {
        let param = {
            subject: item.subject,
            type: TYPE_TASK.IMMEDIATELY,
            category_id: undefined,
            parent_id: undefined,
            is_milestone: 0,
            task_type: type,
        }
        let res = await TaskAPI.addTask(param);
        if (res.Status) {
            getListTask();
        }
    }

    const addNewTask = async (category, item: TaskModel, prevItem?: TaskModel) => {
        let param: any = {
            subject: item.subject,
            type: item.type,
            parent_id: item.parent_id,
            is_milestone: item.is_milestone ? 1 : 0,
            task_type: type,
        }
        if (config?.type_screen === TYPE_TASK_SCREEN.ALL_TASK) {
            param.category_in_all = category.id;
        }
        if (config?.type_screen === TYPE_TASK_SCREEN.MY_TASK) {
            param.category_id = category.id;
        }
        if (prevItem) {
            if (type_screen === TYPE_TASK_SCREEN.ALL_TASK) {
                param.index_id = prevItem.sort_order;
            }
            if (type_screen === TYPE_TASK_SCREEN.MY_TASK) {
                param.index_id = prevItem.sort_order_my_task;
            }
        }
        else {
            param.index_id = 0;
        }
        let res = await TaskAPI.addTask(param);
        if (res.Status) {
            getListTask();
        }
    }

    const addNewSubTask = async (item: TaskModel) => {
        let param = {
            subject: item.subject,
            type: item.type,
            parent_id: item.parent_id,
            task_type: type,
        }
        let res = await TaskAPI.addTask(param);
        if (res.Status) {
            getListTask();
            return res.Data.data;
        } else {
            return undefined;
        }
    }


    const editPriorityTask = async (params) => {
        let temp = params.map((item, index) => {
            return {
                ...item,
                sort_order: index + 1,
                action: item.status,
            }
        })
        let res = await TaskAPI.updateMultiPriority(temp);
        if (res.Status) {
            getPriority();
        }
        return res;
    }
    const editStatusTask = async (params) => {
        let temp = params.map((item, index) => {
            return {
                ...item,
                sort_order: index + 1,
                action: item.status,
            }
        })
        let res = await TaskAPI.updateMultiStatus(temp);
        if (res.Status) {
            getStatus();
        }
        return res;
    }

    const getCategories = async () => {
        let param = {
            type: type,
        }
        let res = await TaskAPI.categories(param);
        if (res.Status) {
            let temp = [...res.Data.data];
            if (TYPE_TASK_SCREEN.MY_TASK === type_screen) {
                temp = [{ id: null, name: '', sort_order_my_task: 0 }, ...temp];
                config.listTask = temp.sort((a, b) => a.sort_order_my_task - b.sort_order_my_task);
            }
            if (TYPE_TASK_SCREEN.ALL_TASK === type_screen) {
                temp = [{ id: null, name: '', sort_order: 0 }, ...temp];
                config.listTask = temp.sort((a, b) => a.sort_order - b.sort_order);
            }
        }
    }

    const getDetailTask = async (id) => {
        let res = await TaskAPI.detailTask(id);
        if (res.Status) {
            return res.Data.data;
        } else {
            return undefined;
        }
    }

    const getListTask = async () => {
        let param: any = {
            type: filter.type === "all" ? undefined : filter.type,
            screen: type_screen,
            is_get_all: 1,
        }
        if (filter.startTime) {
            param.start_date = filter.startTime.format('YYYY-MM-DD');
        }
        if (filter.endTime) {
            param.end_date = filter.endTime.format('YYYY-MM-DD');
        }
        if (filter.time_fillter_type) {
            param.time_fillter_type = filter.time_fillter_type;
        }
        config.isLoading = true;
        let res = await TaskAPI.getTasks(param);
        config.isLoading = false;
        if (res.Status) {
            let temp = res.Data.data.sort(function (a, b) {
                if (a.id === null && b.id === null) {
                    // Nếu cả hai đều có id là null, giữ nguyên thứ tự ban đầu
                    return 0;
                } else if (a.id === null) {
                    // Nếu chỉ a có id là null, đưa a lên trên
                    return -1;
                } else if (b.id === null) {
                    // Nếu chỉ b có id là null, đưa b lên trên
                    return 1;
                } else {
                    // Nếu cả hai đều có id khác null, giữ nguyên thứ tự ban đầu
                    return 0;
                }
            });
            temp.map((item, index) => {
                item!.estimated_hours = item?.estimated_hours ? Number(item?.estimated_hours).toFixed(1) : undefined;
            })
            if (TYPE_TASK_SCREEN.MY_TASK === type_screen) {
                let temp1 = temp.sort((a, b) => a.sort_order_my_task - b.sort_order_my_task);
                config.tasks = temp1;
            }
            if (TYPE_TASK_SCREEN.ALL_TASK === type_screen) {
                let temp2 = temp.sort((a, b) => a.sort_order - b.sort_order);
                config.tasks = temp2;
            }
        }
    }

    const addNewCate = async (name) => {
        let param: any = {
            name,
            type: type,
        }
        if (TYPE_TASK_SCREEN.ALL_TASK === type_screen) {
            param.index_id = config.listTask.length === 0 ? 0 : config.listTask[config.listTask.length - 1].sort_order;
        }
        if (TYPE_TASK_SCREEN.MY_TASK === type_screen) {
            param.index_id = config.listTask.length === 0 ? 0 : config.listTask[config.listTask.length - 1].sort_order_my_task;
        }
        let res = await TaskAPI.addCategory(param);
        if (res.Status) {
            getCategories();
        }
    }

    const updateTask = async (task: TaskModel) => {
        let param = {
            id: task.id,
            subject: task.subject,
            project_id: task.project?.id || null,
            supporter_id: task.supporter?.id || null,
            assigned_to_id: task.assigned?.id || null,
            start_date: task.start_date ? moment(task.start_date).format('YYYY-MM-DD HH:mm:ss') : undefined,
            due_date: task.due_date ? moment(task.due_date).format('YYYY-MM-DD HH:mm:ss') : undefined,
            is_milestone: task.is_milestone,
            is_done: task.is_done,
            type: task.type,
            description: task.description,
            estimated_hours: task.estimated_hours,
            priority_id: task.priority?.id || null,
            status_id: task.status?.id || null,
        }
        let res = await TaskAPI.updateTask(param);
        if (res.Status) {
            if (config.taskDetail?.id === res.Data.data.id) {
                let taskTemp = Object.assign(new TaskModel(), { ...res.Data.data });
                config.taskDetail = taskTemp;
            }
            config.tasks = config.tasks.map((item) => {
                if (res.Data.data.id === item.id) {
                    let temp = Object.assign(new TaskModel(), res.Data.data);
                    return temp;
                } else {
                    return item;
                }
            })
        } else {
            let resDetail = await getDetailTask(task.id);
            if (config.taskDetail?.id === resDetail?.id) {
                let taskTemp = Object.assign(new TaskModel(), { ...resDetail });
                config.taskDetail = taskTemp;
            }
            config.tasks = config.tasks.map((item) => {
                if (resDetail?.id === item.id) {
                    let temp = Object.assign(new TaskModel(), resDetail);
                    return temp;
                } else {
                    return item;
                }
            })
        }
        return res;
    }

    const deleteTask = async (id) => {
        let res = await TaskAPI.deleteTask(id);
        if (res.Status) {
            config.tasks = config.tasks.filter(x => x.id !== id);
        }
    }

    const duplicateTask = async (id) => {
        let res = await TaskAPI.duplicateTask(id);
        if (res.Status) {
            getListTask();
        }
    }

    const addTaskTemp = (is_milestone?: boolean, category_id: number | null = null) => {
        let model = new TaskModel();
        model.is_darft = true;
        model.id = Math.random();
        if (config?.type_screen === TYPE_TASK_SCREEN.ALL_TASK) {
            model.category_in_all = config?.itemSelectTask?.category_id ? config?.itemSelectTask?.category_id : null;
        }
        if (config?.type_screen === TYPE_TASK_SCREEN.MY_TASK) {
            model.category_id = config?.itemSelectTask?.category_id ? config?.itemSelectTask?.category_id : null;
        }

        if (is_milestone)
            model.is_milestone = 1;
        if (!config?.itemSelectTask) {
            if (TYPE_TASK_SCREEN.MY_TASK === type_screen) {
                model.sort_order_my_task = 0;
            }
            if (TYPE_TASK_SCREEN.ALL_TASK === type_screen) {
                model.sort_order = 0;
            }
            config.tasks = [model, ...config.tasks];
        } else {
            let index = config.tasks.findIndex(x => x.id === config.itemSelectTask?.id);
            if (TYPE_TASK_SCREEN.MY_TASK === type_screen) {
                model.sort_order_my_task = Number(config.tasks[index].sort_order_my_task) + 0.1;
            }
            if (TYPE_TASK_SCREEN.ALL_TASK === type_screen) {
                model.sort_order = Number(config.tasks[index].sort_order) + 0.1;
            }
            let lstTemp: any = [];
            config.tasks.forEach((item) => {
                lstTemp.push(item);
                if (item.id === config.itemSelectTask?.id) {
                    lstTemp.push(model);
                }
            })
            config.tasks = lstTemp;
        }
    }

    const addTaskInBoard = (category_id?: number | null, index?: "TOP" | "BOTTOM") => {
        let model = new TaskModel();
        model.is_darft = true;
        model.id = Math.random();
        if (config?.type_screen === TYPE_TASK_SCREEN.ALL_TASK) {
            model.category_in_all = category_id;
        }
        if (config?.type_screen === TYPE_TASK_SCREEN.MY_TASK) {
            model.category_id = category_id;
        }
        if (index === "TOP") {
            let temp = [model, ...config.tasks];
            config.tasks = temp.map((item, index) => {
                item.sort_order_my_task = index;
                return item;
            })
        } else {
            let lstTemp = [...config.tasks, model];
            config.tasks = lstTemp.map((item, index) => {
                item.sort_order_my_task = index;
                return item;
            })
        }
    }

    const updateCategory = async (category: TaskCategoryModel) => {
        let res = await TaskAPI.updateCategory(category);
    }

    const deleteCategory = async (id, type) => {
        let res = await TaskAPI.deleteCategory(id, type);
        if (res.Status) {
            getCategories();
            getListTask();
        }
    }

    const updateSortCate = async (cateId: number, index?: number, prevCategoryId?: number | null | undefined) => {
        const getTaskId = (categoryIdKey: string) => {
            let task_id: number | undefined = undefined;
            let listTaskPrevCate = config.tasks.filter(x => x[categoryIdKey] === prevCategoryId);

            if (listTaskPrevCate.length > 0) {
                task_id = listTaskPrevCate[listTaskPrevCate.length - 1].id;
            } else {
                let indexCate = config.listTask.findIndex(x => x.id === cateId);
                for (let i = indexCate - 1; i >= 0; i--) {
                    listTaskPrevCate = config.tasks.filter(x => x[categoryIdKey] === config.listTask[i].id);
                    if (listTaskPrevCate.length > 0) {
                        task_id = listTaskPrevCate[listTaskPrevCate.length - 1].id;
                        break;
                    }
                }
            }
            return task_id;
        };

        const updateOrderTaskCate = async (categoryIdKey: string) => {
            let task_id = getTaskId(categoryIdKey);
            let param = {
                index_id: index,
                type: type,
                task_id,
            };
            let res = await TaskAPI.updateOrderTaskCate(cateId, param);
            if (res.Status) {
                getCategories();
                getListTask();
            }
        };

        if (config.type_screen === TYPE_TASK_SCREEN.MY_TASK) {
            await updateOrderTaskCate('category_id');
        } else if (config.type_screen === TYPE_TASK_SCREEN.ALL_TASK) {
            await updateOrderTaskCate('category_in_all');
        }
    };


    useEffect(() => {
        getCategories();
    }, [])
    useEffect(() => {
        getListTask();
    }, [filter.type, filter.startTime, filter.endTime, filter.time_fillter_type])

    return {
        addTaskTemp,
        addNewTask,
        editPriorityTask,
        editStatusTask,
        config,
        addNewCate,
        filter,
        updateTask,
        deleteTask,
        duplicateTask,
        getDetailTask,
        addNewSubTask,
        addTaskInBoard,
        updateCategory,
        sortTask,
        updateSortCate,
        deleteCategory,
        addTaskFromDashboard,
    }
}