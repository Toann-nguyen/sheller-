import { makeObservable, observable } from "mobx";
import { observer } from "mobx-react";
import moment from "moment";
import React, { useContext, useEffect, useState } from "react";
import { UserAPI } from "../../../based/servers";
import { TaskAPI } from "../../../based/servers/api/task.api";
import { IUser, TYPE_EDIT_STATUS, TYPE_TASK, TYPE_TASK_ADD, TYPE_TASK_SCREEN, TaskCategoryModel, TaskModel, TaskPriorityModel, TaskStatusModel } from "../../../models";

export class FilterMyTaskDashboard {
    @observable type?: TYPE_TASK = TYPE_TASK.IMMEDIATELY;
    @observable startTime: moment.Moment = moment().add(-10, 'days');
    @observable endTime: moment.Moment = moment().add(20, 'days');
    constructor() {
        makeObservable(this);
    }
}
export class ConfigMyTaskDashboard {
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

export type MyTaskDashboardContextType = {
    editPriorityTask: (param) => Promise<any>;
    editStatusTask: (param) => Promise<any>;
    config?: ConfigMyTaskDashboard;
    filter?: FilterMyTaskDashboard;
    updateTask: (param) => Promise<any>;
    addTaskFromDashboard: (item: TaskModel) => Promise<any>;
}
export const MyTaskDashboardContext = React.createContext<MyTaskDashboardContextType>({
    editPriorityTask: (param) => Promise.resolve(),
    editStatusTask: (param) => Promise.resolve(),
    config: undefined,
    filter: undefined,
    updateTask: () => Promise.resolve(),
    addTaskFromDashboard: () => Promise.resolve(),
});
export function useMyTaskDashboardContext(): MyTaskDashboardContextType {
    return useContext(MyTaskDashboardContext)
}

interface IProps {
    children: React.ReactNode;
    type: TYPE_TASK_ADD;
    type_screen: TYPE_TASK_SCREEN;
}

export const MyTaskDashboardProvider = observer(({ children, type, type_screen }: IProps) => {
    const value = useProviderMyTaskDashboardContext({ type, type_screen })
    return <MyTaskDashboardContext.Provider value={value}>{children}</MyTaskDashboardContext.Provider>
})
interface IHook {
    type: TYPE_TASK_ADD;
    type_screen: TYPE_TASK_SCREEN;
}
function useProviderMyTaskDashboardContext({ type, type_screen }: IHook): MyTaskDashboardContextType {
    const [config] = useState<ConfigMyTaskDashboard>(new ConfigMyTaskDashboard());
    const [filter] = useState<FilterMyTaskDashboard>(new FilterMyTaskDashboard());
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

    const getListTask = async () => {
        let param: any = {
            type: filter.type,
            screen: type_screen,
            is_get_all: 1,
        }
        if (filter.startTime) {
            param.start_date = filter.startTime.format('YYYY-MM-DD');
        }
        if (filter.endTime) {
            param.end_date = filter.endTime.format('YYYY-MM-DD');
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
                Object.assign({ ...config.taskDetail }, { ...res.Data.data });
            }
            config.tasks = config.tasks.map((item) => {
                if (res.Data.data.id === item.id) {
                    let temp = Object.assign(new TaskModel(), res.Data.data);

                    return temp;
                } else {
                    return item;
                }
            })
        }
    }

    useEffect(() => {
        getListTask();
    }, [filter.type, filter.startTime, filter.endTime])

    return {
        editPriorityTask,
        editStatusTask,
        config,
        filter,
        updateTask,
        addTaskFromDashboard,
    }
}
