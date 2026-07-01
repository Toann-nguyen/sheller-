import { IUser } from "./user-model"

export class IStaffModel {
    address?: string
    avatar?: string
    created_by?: IUser
    department?: string
    department_id?: number
    direct_manager?: string
    direct_manager_id?: number
    dob?: string
    email?: string
    fullname?: string
    gender?: number
    id?: string
    is_active?: number
    language?: number
    note?: string
    phone_number?: string
    position?: string
    position_id?: number
    text?: string
    username?: string
    avatar_image_id?: number;
    roles?: IRoleUser[];
}

class IRoleUser {
    id?: number
    group?: string;
    name?: string
    pos?: any;
    warehouse?: any;
}