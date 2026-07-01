import { action, makeObservable, observable } from "mobx";
import { IProduct } from "../based/servers/params/product.param";



export class AgencyDistributionListModel {
    @observable id?: number;
    @observable level?: LEVEL_AGENCY_DISTRIBUTION_TYPE;
    @observable agency: AgencyDistributionInformationCompany = new AgencyDistributionInformationCompany();
    @observable products?: ProductForAgencyModel[] = [];
    
    
    // validation
    @observable err_agency_id?: string;
    constructor() {
        makeObservable(this);
    }

    @action
    addProduct(product: ProductForAgencyModel) {
        if (!this.products?.some(p => p.id === product.id)) {
            this.products?.push(product);
        }
    }

    @action
    removeProduct(productId: number) {
        this.products = this.products?.filter(p => p.id !== productId);
    }
    
}

export class AgencyDistributionInformationCompany {
    @observable ores_id?: string;
    @observable tax_code?: string;
    @observable name?: string;
    @observable address?: string;
    @observable representative?: string;
    @observable phone_number?: string;
    @observable email?: string;
    @observable logo?: string;
    @observable url?: string;
    @observable image_ids?: any[] = [];
    constructor() {
        makeObservable(this);
    }
}

export class ProductForAgencyModel extends IProduct {
    @observable supply_price?: number;
    @observable retail_price?: number;
    constructor() {
        super();
        makeObservable(this);
    }

}

export enum AGENCY_DISTRIBUTION_TYPE {
    PROCESSING = 0,
    CURRENT = 1,
    INVITATION = 2,
    CANCELED = 3
}

export enum LEVEL_AGENCY_DISTRIBUTION_TYPE {
    LEVEL_DISTRIBUTION_ONE = 1,
    LEVEL_MEMBER_COMPANY = 2,
    LEVEL_AGENCY_ONE = 3,
    LEVEL_AGENCY_TWO = 4,
    LEVEL_CTV = 5,
}

export enum DISTRIBUTION_PRODUCTS_TYPE {
    ITEMS = 1,
    PROPOSED_DISTRIBUTION = 2,
}