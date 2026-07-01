import AsyncStorage from "@react-native-async-storage/async-storage";
import { makeAutoObservable, observable } from "mobx";
import { getPersistedStore, makePersistable } from "mobx-persist-store";
export class SettingStore {
    @observable showLevelDashboard: number[] = [];
    constructor() {
        makeAutoObservable(this, {}, { autoBind: true });
        makePersistable(this, {
            name: 'SettingStore',
            properties: ['showLevelDashboard'],
            storage: AsyncStorage,
            expireIn: 63115200000,
            // removeOnExpiration: true,
            // stringify: false,
            // debugMode: true,
        });
    }

    async getPersistedData() {
        try {
            const data = await getPersistedStore(this);
            if (data?.showLevelDashboard)
                this.showLevelDashboard = data?.showLevelDashboard;
            return data;
        } catch (e) {
            return null;
        }
        // alert(JSON.stringify(data));
    }

}