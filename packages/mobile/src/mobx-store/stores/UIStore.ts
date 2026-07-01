import AsyncStorage from "@react-native-async-storage/async-storage";
import { action, makeAutoObservable, observable } from "mobx";
import { getPersistedStore, makePersistable } from "mobx-persist-store";

export class UIStore {
    @observable isLoading: boolean = false
    @observable isLoading2: boolean = false
    @observable message: string = "";
    @observable customMessage?: any;
    @observable url_sound_play?: string;
    @observable isLoginFaceId?: boolean = false
    @observable careOffline?: {
        lead?: any,
        customer?: any,
        isActive: boolean,
    } = undefined


    constructor() {
        makeAutoObservable(this, {}, { autoBind: true });
        makePersistable(this, {
            name: 'UIStore',
            properties: ["isLoginFaceId"],
            storage: AsyncStorage,
            expireIn: 63115200000,
            // removeOnExpiration: true,
            // stringify: false,
            // debugMode: true,
        });
    }

    showOfflineCare(lead?: any, customer?: any) {
        this.careOffline = {
            lead,
            customer,
            isActive: true
        }
    }

    closeOfflineCare() {
        this.careOffline = undefined;
    }

    @action
    showLoading() {
        this.isLoading = true;
    }
    @action
    hideLoading() {
        this.isLoading = false;
    }

    @action
    showMessage(message, custom = false, timeOut = 1500) {
        this.isLoading2 = true;
        if (!custom) {
            this.message = message;
        } else {
            this.customMessage = message;
        }

        setTimeout(() => {
            this.hideMessage();
        }, timeOut)
    }
    @action
    hideMessage() {
        this.isLoading2 = false;
        this.message = '';
        this.customMessage = undefined;
    }


    async getPersistedData() {
        try {
            const data = await getPersistedStore(this);
            // console.log('data', data)
            this.isLoginFaceId = data?.isLoginFaceId
            return data;
        } catch (e) {
            return null;
        }
        // alert(JSON.stringify(data));
    }

}