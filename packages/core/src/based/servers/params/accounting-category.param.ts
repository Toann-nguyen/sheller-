import { IsNotEmpty, IsString } from "class-validator";
import { makeObservable, observable } from "mobx";

export class AccountingCategoryInfo {
    id?: number;
    name?: string;
    type?: number;
    parent_id?: number;
    status?: number;
    is_delete?: number;
}


export enum ACCCOUNTING_CATEGORY_TYPE {
    REVENUE = 1,
    EXPENSE = 2
}

export enum ACCOUNTING_RECEIPT_CATEGORY_SYSTEM_DEFAULT {
    ORDER = 3, // Đơn hàng
    CONTRACT = 7 // hợp đồng
}

export enum ACCOUNTING_EXPENSE_CATEGORY_SYSTEM_DEFAULT {
    EXPENSE = 2, // dnh mục chi 
    RECEIPT = 1, // dnh mục thu
}


export class ItemMenuAccountingCategory {
    id?: number
    @observable parentId?: number = 0
    @observable activeId?: number = undefined
    @observable name?: string = undefined

    constructor() {
        makeObservable(this)
    }
}


export class CreateAccountingCategoryObject {
    @IsString()
    @IsNotEmpty({ message: 'error_name' })
    name?: string;
}

export class CreateAccountingCategoryModel {
    @observable id?: number = undefined;
    @observable name?: string = undefined;
    @observable type?: number = undefined;
    @observable parent_id?: number = undefined;
    @observable status?: number = undefined;
    @observable error_name?: string = undefined;

    constructor(json?: CreateAccountingCategoryModel) {
        if (json)
            Object.assign(this, json);
        makeObservable(this)
    }
}