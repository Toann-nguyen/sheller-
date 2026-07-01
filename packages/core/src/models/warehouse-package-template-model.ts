import { IUser } from "./user-model";
import { IWarehouseAddress } from "./warehouse-address-model";
import { StatusTemplate } from "./warehouse-package-type-model";

export class WarehousePackageTemplateModel {
    id!: number;
    name!: string;
    specification?: IWarehouseAddress;
    material?: IWarehouseAddress;
    width?: number;
    height?: number;
    long?: number;
    active?: StatusTemplate;
    created_at?: string;
    created_by?: IUser;
    notes?:string;
}