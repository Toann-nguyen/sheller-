import { makeObservable, observable } from "mobx";
import { IUser } from "./user-model";

export class TaskCategoryModel {
    @observable id?: number = undefined;
    @observable name?: string = undefined;
    @observable data?: TaskModel[] = [];
    @observable total_task?: number = undefined;
    @observable sort_order?: number = undefined;
    @observable sort_order_my_task?: number = undefined;
    @observable sort_order_in_project?: number = undefined;
    constructor() {
        makeObservable(this);
    }
}
export class TaskModel {
    @observable id?: number = undefined
    @observable subject?: string = undefined
    @observable project?: any = undefined
    @observable supporter?: IUser = undefined
    @observable assigned?: IUser = undefined
    @observable start_date: any = undefined
    @observable due_date: any = undefined
    @observable priority?: any = undefined
    @observable status?: any = undefined
    @observable type?: TYPE_TASK = undefined
    @observable description?: string = undefined;
    @observable category_title?: string = undefined;
    @observable category_id?: number | null = undefined;
    @observable category_in_all?: number | null = undefined;
    @observable is_milestone?: 0 | 1 = undefined;
    @observable is_done?: 0 | 1 = undefined;
    @observable total_children?: number = undefined;
    @observable total_comment?: number = undefined;
    @observable parent_id?: number = undefined;
    @observable sort_order?: number = undefined;
    @observable sort_order_my_task?: number = undefined;
    @observable sort_order_in_project?: number = undefined;
    @observable is_darft?: boolean = false;
    @observable is_first_cate?: boolean = false;
    @observable estimated_hours?: number = undefined;
    constructor() {
        makeObservable(this);
    }
}

export class TaskPriorityModel {
    @observable id?: number = undefined
    @observable name?: string = undefined
    @observable color?: string = undefined
    @observable sort_order?: number = undefined
    @observable status?: TYPE_EDIT_STATUS = undefined
    constructor() {
        makeObservable(this);
    }
}

export class TaskStatusModel {
    @observable id?: number = undefined;
    @observable name?: string = undefined;
    @observable color?: string = undefined;
    @observable sort_order?: number = undefined;
    @observable status?: TYPE_EDIT_STATUS = undefined
    constructor() {
        makeObservable(this);
    }
}

export enum TYPE_EDIT_STATUS {
    NEW = "add",
    EDIT = "edit",
    DELETE = "delete"
}

export enum TYPE_TASK {
    IMMEDIATELY = "IMMEDIATELY",
    PLANNING = "PLANNING",
}

export enum TYPE_TASK_ADD {
    MY_TASK = 1,
    PROJECT = 2,
    ALL_TASK = 3
}

export enum TYPE_TASK_SCREEN {
    MY_TASK = "my_job",
    PROJECT = "project",
    ALL_TASK = "all"
}


export enum TYPE_ACTION_TASK {
    DONE = "DONE",
    INPROGESS = "INPROGESS",
    DETAIL = "DETAIL",
    DUPLICATE = "DUPLICATE",
    MILESTONE = "MILESTONE",
    UN_MILESTONE = "UN_MILESTONE",
    CHANGE_PLANNING = "CHANGE_PLANNING",
    CHANGE_IMMEDIATELY = "CHANGE_IMMEDIATELY",
    DELETE = "DELETE"
}
