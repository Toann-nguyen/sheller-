import AsyncStorage from "@react-native-async-storage/async-storage";
import { IBagModel } from "core-model";
import { BagSchemaModel } from "core-realm";
import { makeAutoObservable, observable } from "mobx";
import { getPersistedStore, makePersistable } from "mobx-persist-store";
export class BagStore {
    @observable bags: IBagModel[] = [];

    @observable productsPayment: BagSchemaModel[] = [];
    constructor() {
        makeAutoObservable(this, {}, { autoBind: true });
        makePersistable(this, {
            name: 'BagStore',
            properties: ['bags'],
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
            this.bags = data?.bags || [];
            return data;
        } catch (e) {
            return null;
        }
        // alert(JSON.stringify(data));
    }

}