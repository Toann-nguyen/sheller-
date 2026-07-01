
export interface IStaffCreate {
    id?: undefined
    fullname: string
    username: string
    email: string
    phone_number: string
    password: string
    password_confirmation: string
    gender: number
    language: number
    dob?: string
    role_info: IRoleInfo[]
    avatar_file?: File
    avatar?: File
    avatar_image_id?: number
    is_active: number
    position_id?: number
    position?: string
    department_id?: number
    department?: string
    direct_manager_id?: number
    direct_manager?: string

}

interface IRoleInfo {
    role_id: number
    is_work_all_warehouse: number
    warehouse_ids?: number[]
    pos_ids?: number[]
}