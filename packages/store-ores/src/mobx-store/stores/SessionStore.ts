import { makeAutoObservable, observable } from "mobx";
import { getPersistedStore, makePersistable } from "mobx-persist-store";

export class SessionStore {
    @observable companys: any[] = []
    constructor() {
        makeAutoObservable(this, {}, { autoBind: true });
        makePersistable(this, {
            name: 'SessionStore',
            properties: ["companys"],
            storage: localStorage,
            expireIn: 63115200000,
            // removeOnExpiration: true,
            // stringify: false,
            debugMode: true,
        });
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