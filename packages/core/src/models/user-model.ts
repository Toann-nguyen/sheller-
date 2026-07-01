
export class IUser {
    id?: number;
    address?: string;
    avatar?: string;
    call_accounts?: any;
    dob?: string;
    email?: string;
    fullname?: string;
    gender?: string;
    language?: string;
    note?: string;
    phone_number?: string;
    role_info?: any;
    roles?: IRole[]
    username?: string;
    department?: string;
    avatar_image_id?: number;
    is_notificated?: boolean = false;
    created_by?: IUser
    department_id?: number
    direct_manager?: string
    direct_manager_id?: number
    is_active?: number
    position?: string
    position_id?: number
    text?: string;
    meet_id?: string;
    count?: number;
    tags?: string[];
    omeet_conversation_id?: number;
}

export class IRole {
    id?: number;
    name?: string;
    pos?: any[];
    warehouse?: any[];
}

