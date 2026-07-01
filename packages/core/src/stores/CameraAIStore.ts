import { makeAutoObservable, observable } from "mobx";
import { getPersistedStore, makePersistable } from "mobx-persist-store";
import { ObserverablePersis, localStore, platform } from "./ObserverablePersis";

export class CameraAIStore {
    @observable unknownPeoples: { unknownId?: string, name?: string, hash?: string, image?: string, timestamp?: string }[] = [];
    @observable faceDetectedPeoples: string[] = [];

    constructor() {
        makeAutoObservable(this, {}, { autoBind: true });
        if (platform !== 'web') {
            makePersistable(this, {
                name: 'CameraAIStore',
                properties: ['unknownPeoples'],
                storage: localStore,
                expireIn: 63115200000,
                // removeOnExpiration: true,
                // stringify: false,
                // debugMode: true,
            });
        } else {
            ObserverablePersis(this, 'unknownPeoples', 'CameraAIStore.unknownPeoples');
        }
    }
    async getPersistedData() {
        try {
            const data = await getPersistedStore(this);
            this.unknownPeoples = data?.unknownPeoples || []
            return data;
        } catch (e) {
            return null;
        }
    }
}