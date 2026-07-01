import { IUser } from "./user-model";
import { IWarehouseAddress } from "./warehouse-address-model";

export class WarehouseLocationModel {
    id!: number;
    name!: string;
    coordinates?: string;
    description?: string;
    is_active?: number;
    warehouse?: IWarehouseAddress;
    created_by?: IUser;
    image_ids?: number[];
    created_at?: string;
    products?: any[] = [];
}