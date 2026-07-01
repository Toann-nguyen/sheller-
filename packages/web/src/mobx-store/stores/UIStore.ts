import { LeadLevelSetModel, ViewSettingContactModel } from 'core-model';
import { action, makeAutoObservable, observable } from "mobx";
import { getPersistedStore, makePersistable } from "mobx-persist-store";

export class UIStore {
    @observable showMenu: boolean = false;
    @observable pinMenu: boolean = false;
    @observable viewSettingContact: ViewSettingContactModel = new ViewSettingContactModel();
    @observable viewSettingCustomer: ViewSettingContactModel = new ViewSettingContactModel();
    @observable trackerContact?: LeadLevelSetModel = undefined
    @observable trackerCustomer?: LeadLevelSetModel = undefined
    @observable language: "vi" = "vi";
    @observable isLoading: boolean = false;
    @observable loadingText?: string = undefined;
    @observable isLoadingCustom: boolean = false;
    @observable loadingDuration: number = 1;
    @observable infoLoading?: string = undefined;
    @observable status: "online" | "offline" | "do_not_disturb" = "online";
    constructor() {
        makeAutoObservable(this, {}, { autoBind: true });
        makePersistable(this, {
            name: 'UIStore',
            properties: ["viewSettingContact", "viewSettingCustomer", "trackerContact",
                "trackerCustomer"],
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
    @action
    showLoadingCustom(info, duration = 1) {
        this.isLoadingCustom = true;
        this.infoLoading = info
        this.loadingDuration = duration;
    }

    @action
    hideLoadingCustom() {
        this.isLoadingCustom = false;
        this.infoLoading = undefined;
    }

    @action
    showLoading(text?: string) {
        this.isLoading = true;
        this.loadingText = text;
    }

    @action
    hideLoading() {
        this.isLoading = false;
        this.loadingText = undefined;
    }

    async getPersistedData() {
        try {
            const data = await getPersistedStore(this);
            // console.log('data', data)
            // this.showMenu = data?.showMenu || false
            return data;
        } catch (e) {
            return null;
        }
        // alert(JSON.stringify(data));
    }

}