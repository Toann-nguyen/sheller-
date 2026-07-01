import { makeObservable, observable } from "mobx";

export interface ProductsInfoModel {
    title?: string;
    description?: string;
    image?: number;
}

export class IPackages {
    id?: number = undefined;
    name?: string = undefined;
    sku?: string = undefined;
    price?: number = 0;
    promotional_price: number = 0;
    product_info?: ProductsInfoModel[] = [];
}


export class DetailProductModel {
    @observable id?: number = undefined;
    @observable name?: string = undefined;
    @observable description?: string = undefined;
    @observable package_info?: ProductsInfoModel[] = [];
    @observable image_ids?: number[] = [];
    @observable product_groups: IProductGroup[] = [];
    @observable best_seller?: any = undefined;


    constructor() {
        makeObservable(this)
    }

};


export class IProductGroup {
    id?: number;
    name?: string;
    monthy_fee?: number;
    two_year_fee?: number;
    minium_seat?: number;
    unit?: string;
    infomation?: IInfomation[];
    trial: any;
    date_trial: any;
    best_seller: any;
}

export class IInfomation {
    title?: string;
    value?: string[];
}
