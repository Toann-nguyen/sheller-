import { IsNotEmpty, IsPhoneNumber, IsString, ValidateNested } from "class-validator";
import { makeObservable, observable } from "mobx";
import { IUser } from "../../../models";
import { ImagesProductModel } from "./product.param";

export class WarehouseListModel {
    @observable id?: string = undefined;

    constructor(json?: WarehouseListModel) {
        if (json)
            Object.assign(this, json);
        makeObservable(this)
    }
}


export class CreateWarehousesObject {
    @IsString()
    @IsNotEmpty({ message: "error_name" })
    name?: string;

    @ValidateNested()
    @IsNotEmpty({ message: "error_manage" })
    manager?: IUser;

    @IsString()
    @IsNotEmpty({ message: "error_phone" })
    @IsPhoneNumber("VN", { message: "error_phone" })
    phone_number?: string;

    @ValidateNested()
    @IsNotEmpty({ message: "error_province" })
    province?: IAddress;

    @ValidateNested()
    @IsNotEmpty({ message: "error_district" })
    district?: IAddress;

    @ValidateNested()
    @IsNotEmpty({ message: "error_ward" })
    ward?: IAddress;

    @IsString()
    @IsNotEmpty({ message: "error_address" })
    address?: string;
}

export class CreateWarehousesModel {
    @observable id?: number = undefined;
    @observable name?: string = undefined;
    @observable manager?: IUser = undefined;
    @observable phone_number?: string = undefined;
    @observable province?: IAddress = undefined;
    @observable district?: IAddress = undefined;
    @observable ward?: IAddress = undefined;
    @observable address?: string = undefined;
    @observable description?: string = undefined;
    @observable is_default?: boolean = false;
    @observable is_active?: number = 1;
    @observable image?: File = undefined;
    @observable images?: ImagesProductModel = undefined;
    @observable image_ids?: number[] = [];
    @observable preview?: File | string = undefined;

    constructor(json?: CreateWarehousesModel) {
        if (json)
            Object.assign(this, json);
        makeObservable(this)
    }
}

export class IAddress {
    id?: number;
    name?: string;
    gso_id?: string;
    created_at?: string;
}