import { action, makeAutoObservable, observable } from "mobx";
import { getPersistedStore, makePersistable } from "mobx-persist-store";


export class ProductModel {
    id?: number
    name?: string;
    image_ids?: any;
    deviced?: any;
    duration?: number

}

export enum ICheckOrder {
    ORDER_FAIL = 0,
    ORDER_SUCCESS = 1,
    DOMAIN_SUCCESS = 2,
    DEVICE_SUCCESS = 3,
}

export class UIStore {
    @observable showMenu: boolean = false;
    @observable pinMenu: boolean = false;
    @observable language: "vi" = "vi";
    @observable isActive: number = 1
    @observable stepPay: number = 1;
    @observable selectedProduct: ProductModel = new ProductModel();
    @observable isLoading: boolean = false;
    constructor() {
        makeAutoObservable(this, {}, { autoBind: true });
        makePersistable(this, {
            name: 'UIStore',
            properties: ["showMenu", "stepPay", "isActive"],
            storage: localStorage,
            expireIn: 63115200000,
            // removeOnExpiration: true,
            // stringify: false,
            // debugMode: true,
        });
    }

    @action
    toggleMenu() {
        this.showMenu = !this.showMenu;
    }


    async getPersistedData() {
        try {
            const data = await getPersistedStore(this);
            // console.log('data', data)
            this.showMenu = data?.showMenu || false
            return data;
        } catch (e) {
            return null;
        }
        // alert(JSON.stringify(data));
    }
    @action
    showLoading() {
        this.isLoading = true;
    }

    @action
    hideLoading() {
        this.isLoading = false
    }


}