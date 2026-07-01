import { makeAutoObservable, makeObservable, observable } from "mobx";
import { getPersistedStore, makePersistable } from "mobx-persist-store";
import { CompanyModel } from "src/model/company-model";
import { AuthenAPI } from "src/server-api/api/auth.api";
import { SetupAPI } from "src/server-api/api/setup.api";
import { setToken } from "src/server-api/gateway.server";
import { ICheckOrder, UIStore } from "./UIStore";
export class ITenant {
    @observable id?: number;
    @observable name?: string;
    @observable status?: string;
    @observable updated_at?: number;
    @observable created_at?: number;
    @observable user_id?: number;
    @observable stripe_id?: string;
    @observable password?: string;


    constructor() {
        makeObservable(this)
    }

}

export class IUsers {
    id?: number;
    code?: string;
    name?: string;
    tax_code?: string;
    address?: string;
    phone?: string;
    email?: string;
    token?: string;

}

export class ICompany {
    @observable id?: number;
    @observable name?: string;
    @observable tax_code?: string;
    @observable address?: string;
    @observable phone?: string;
    @observable email?: string;
    @observable user_id?: number;
    @observable status?: string;
    @observable updated_at?: number;
    @observable created_at?: number;

    constructor() {
        makeObservable(this)
    }
}
export class IProfile {
    @observable type_business?: number;
    @observable option_selected?: any[];
    @observable tax_code?: string;
    @observable company: ICompany = new ICompany();

    constructor() {
        makeObservable(this)
    }

}

const uiStore = new UIStore();

export class SessionStore {
    @observable companys: any[] = []
    @observable DataCompanys: CompanyModel[] = []
    @observable users?: IUsers = undefined;
    @observable profile?: IProfile = new IProfile();
    @observable domain_name?: string;
    @observable order_success?: any;
    @observable check_order: ICheckOrder = ICheckOrder.ORDER_FAIL;

    constructor() {
        makeAutoObservable(this, {}, { autoBind: true });
        makePersistable(this, {
            name: 'SessionStore',
            properties: ["DataCompanys", "companys", "users", "profile", "order_success", "domain_name", "check_order",],
            storage: localStorage,
            expireIn: 63115200000,
            // removeOnExpiration: true,
            // stringify: false,
            debugMode: true,
        });
        this.init()
    }

    logout() {
        this.users = undefined;
        this.profile = new IProfile();
        this.order_success = undefined;
        this.domain_name = undefined;
        this.check_order = ICheckOrder.ORDER_FAIL;
        this.DataCompanys = [];
    }

    init() {
        if (this.users?.token) {
            setToken(this.users?.token)

        }
    }
    getProfile(tax_code: string) {
        AuthenAPI.getProfile(tax_code).then((res) => {
            if (res.Status) {
                this.profile = res.Data.data;
            }
        })
    }

    addCompany = (company) => {
        try {
            if (!this.companys.find(x => x.id === company.id))
                this.companys = [...this.companys, company]
        } catch (error) {
            console.log('e', error)
        }
    }

    removeCompany = (company) => {
        try {
            this.companys = this.companys.filter(x => x.id !== company.id)
        } catch (error) {
            console.log('e', error)
        }
    }

    async getListsCompany() {
        try {
            const res = await SetupAPI.getCompany();
            if (res.Status) {
                this.DataCompanys = res.Data.data;
            }
        } catch (error) {
            console.log('e', error)
        }
    }

    async getPersistedData() {
        try {
            const data = await getPersistedStore(this);
            console.log('data11111', data)
            this.companys = data?.companys || []
            return data;
        } catch (e) {
            return null;
        }
        // alert(JSON.stringify(data));
    }





}