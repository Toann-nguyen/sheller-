
import { ContactModel, CustomerModel } from 'core-model';
import { useCoreStores } from 'core-store';
import moment from 'moment';
import { v4 } from 'uuid';
import { BagMultiSchemaModel } from '../models';
import { RealmDatabase } from '../realm';
let tableName = 'BagMulti';
class BagMultiRealm {
    databaseInstance?: any = null;
    currentInstance?: BagMultiRealm;
    realm: any;
    constructor() {
        this.databaseInstance = RealmDatabase.getInstance();
    }
    public getInstance() {
        if (!this.currentInstance) this.currentInstance = new BagMultiRealm();
        return this.currentInstance;
    }

    async OpenRealm() {
        const realm = await this.databaseInstance.open();
        return realm;
    }

    async getBags() {
        const { sessionStore } = useCoreStores();
        let username = sessionStore.profile?.username;
        const realm = await this.databaseInstance.open();
        const res = realm.objects(tableName).filtered(`userInsert == '${username}' && is_pos == false`);
        return res.sorted("insertDate", true);
    }

    async getBag(id?: number, type?: "customer" | "lead") {
        const { sessionStore } = useCoreStores();
        let username = sessionStore.profile?.username;
        if (!id) return undefined;
        const realm = await this.databaseInstance.open();
        let filterQuery = "";
        if (type === "lead") {
            filterQuery = `lead_id == ${id}`
        }
        if (type === 'customer') {
            filterQuery = `customer_id == ${id}`
        }
        const res = realm.objects(tableName).filtered(`${filterQuery} && userInsert == '${username}' && is_pos == false`);
        if (res.length > 0) {
            return res[0];
        } else
            return undefined;
    }

    async insert(contact: ContactModel) {
        try {
            const { sessionStore } = useCoreStores();
            let username = sessionStore.profile?.username;
            const realm = await this.databaseInstance.open();
            realm.write(() => {
                const res = realm.objects(tableName);
                let result = res.find(x => x.lead_id === contact.id)
                if (!result) {
                    realm.create(
                        tableName,
                        {
                            id: v4(),
                            lead_id: contact.id,
                            active: false,
                            name: contact.fullname,
                            insertDate: moment().valueOf(),
                            userInsert: username,
                            is_pos: false,
                        },
                        'modified'
                    )
                } else {
                    realm.create(
                        tableName,
                        {
                            id: result.id,
                            ...result,
                            name: contact.fullname,
                            userInsert: username,
                            is_pos: false,
                        },
                        'modified'
                    )
                }
            });
        } catch (e) {
            console.log(e);
        }
    }

    async insertCustomer(customer: CustomerModel) {
        try {

            const { sessionStore } = useCoreStores();
            let username = sessionStore.profile?.username;
            const realm = await this.databaseInstance.open();
            realm.write(() => {
                const res = realm.objects(tableName);
                let result = res.find(x => x.customer_id === customer.id)
                if (!result) {
                    realm.create(
                        tableName,
                        {
                            id: v4(),
                            customer_id: customer.id,
                            active: false,
                            name: customer.name,
                            insertDate: moment().valueOf(),
                            userInsert: username,
                            is_pos: false,
                        },
                        'modified'
                    )
                } else {
                    realm.create(
                        tableName,
                        {
                            id: result.id,
                            ...result,
                            customer_id: customer.id,
                            name: customer.name,
                            userInsert: username,
                            is_pos: false,
                        },
                        'modified'
                    )
                }
            });
        } catch (e) {
            console.log(e);
        }
    }

    async delete(data) {
        const realm = await this.databaseInstance.open();
        realm.write(() => {
            realm.delete(data)
        })
    }

    async updateStatus(lead_id, active: boolean = false) {
        try {
            const realm = await this.databaseInstance.open();
            realm.write(async () => {
                const res = realm.objects(tableName);
                let result = res.find(x => (x.lead_id === lead_id || x.customer_id === lead_id))
                if (result) {
                    realm.create(
                        tableName,
                        {
                            id: result.id,
                            ...result,
                            active: active,
                        },
                        'modified'
                    )
                }
            });
        } catch (e) {
            console.log(e);
        }
    }

    async getBagsPOS() {
        const { sessionStore } = useCoreStores();
        let username = sessionStore.profile?.username;
        const realm = await this.databaseInstance.open();
        const res = realm.objects(tableName).filtered(`userInsert == '${username}' && is_pos == true`);
        return res;
    }

    async getDetailPOS(id: string) {
        try {
            const realm = await this.databaseInstance.open();
            const data = realm.objectForPrimaryKey(tableName, id);
            return data;
        } catch (e) {
            console.log(e);
            return null;
        }
    }

    async deleteWithIdPOS(id: string) {
        const realm = await this.databaseInstance.open();
        let data = await this.getDetailPOS(id);
        realm.write(() => {
            realm.delete(data)
        })
    }

    async deletePOS(data: BagMultiSchemaModel) {
        const realm = await this.databaseInstance.open();
        realm.write(() => {
            realm.delete(data)
        })
    }

    async deleteAllPOS() {
        const { sessionStore } = useCoreStores();
        let username = sessionStore.profile?.username;
        const realm = await this.databaseInstance.open();
        const res = realm.objects(tableName).filtered(`is_pos == true && userInsert == '${username}'`);
        realm.write(() => {
            realm.delete(res)
        })
    }


    async insertOrUpdatePOS(data: BagMultiSchemaModel) {
        try {
            const { sessionStore } = useCoreStores();
            let username = sessionStore.profile?.username;
            const realm = await this.databaseInstance.open();
            realm.write(() => {
                const res: BagMultiSchemaModel = realm.objectForPrimaryKey(tableName, data.id);
                if (res) {
                    realm.create(
                        tableName,
                        {
                            id: res.id,
                            ...data,
                            userInsert: username,
                            is_pos: true,
                        },
                        'modified'
                    )
                } else
                    realm.create(
                        tableName,
                        {
                            id: data.id,
                            ...data,
                            userInsert: username,
                            insertDate: moment().valueOf(),
                            is_pos: true,
                        },
                        'modified'
                    )
            });
        } catch (e) {
            console.log("insertOrUpdatePOS", e);
        }
    }
}
export let bagMultiRealm = new BagMultiRealm();
