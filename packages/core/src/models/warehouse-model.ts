import { IUser } from "./user-model";

export class WarehouseModel {
    id?: number;
    name?: string;
    parent_id?: number;
    target_object?: string;
    description?: string
}
export class WarehouseModelCreate {
    name!: string;
    target_object?: TargetObjectType;
    parent_id?: number;
    description?: string;
    permissions?: {
        view_only: number[],
        view_edit: number[],
        manage: number[]
    }
}

export const enum TargetObjectType {
    LEAD = 'lead'
}

export class PermissionShareWarehouseModel {
    user?: IUser;
    group?: any;
    user_role?: "view_only" | "view_edit" | "manage";
    group_role?: "user_group_view_only" | "user_group_view_edit" | "user_group_manage";
}