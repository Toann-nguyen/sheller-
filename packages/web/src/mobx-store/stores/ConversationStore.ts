import { makeAutoObservable, observable } from "mobx";
import { getPersistedStore, makePersistable } from "mobx-persist-store";
import { useDatabase } from "src/database/useDatabase";



export class ConversationStore {
    @observable conversationNotif: {
        id: number;
        count: number;
    }[] = []

    @observable message_ids_push: string[] = []

    @observable userActiveConversation: {
        client_id: string;
        conversation_id: number;
    }[] = []

    constructor() {
        makeAutoObservable(this, {}, { autoBind: true });
        makePersistable(this, {
            name: 'ConversationStore',
            properties: [],
            storage: localStorage,
            expireIn: 63115200000,
            // removeOnExpiration: true,
            // stringify: false,
            // debugMode: true,
        });
    }

    initData() {
        const { } = useDatabase();
    }

    get count() {
        return this.conversationNotif.map(x => x.count).reduce((partialSum, a) => partialSum + a, 0)
    }

    async getPersistedData() {
        try {
            const data = await getPersistedStore(this);
            // console.log('data', data)
            return data;
        } catch (e) {
            return null;
        }
        // alert(JSON.stringify(data));
    }

}