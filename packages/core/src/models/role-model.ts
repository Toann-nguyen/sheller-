
export class RoleModel {
    id?: number;
    name?: string;
    menus?: string[];
    is_active?: number;
    created_at?: string;
    description?: string;
    group?: string;
    lastest_update_at?: string;
    permissions?: PermissionType[]
}

export class PermissionType {
    group_code?: string;
    group_name?: string;
    alias?: string[];
    short_alias?: string[];
}