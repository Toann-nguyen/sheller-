
import { CustomerModel } from 'core-model';
import { useCoreStores } from 'core-store';
import { RealmDatabase } from '../realm';
let tableName = 'Customer';
class CustomerRealm {
    databaseInstance?: any = null;
    currentInstance?: CustomerRealm;
    realm: any;
    constructor() {
        this.databaseInstance = RealmDatabase.getInstance();
    }
    public getInstance() {
        if (!this.currentInstance) this.currentInstance = new CustomerRealm();
        return this.currentInstance;
    }

    async OpenRealm() {
        const realm = await this.databaseInstance.open();
        return realm;
    }

    async getCustomer(id?: number) {
        try {
            if (!id) return undefined;

            const { sessionStore } = useCoreStores();
            let username = sessionStore.profile?.username
            const realm = await this.databaseInstance.open();
            const res = realm.objects(tableName).filtered(`userInsert == '${username}'`);
            let result = res.find(x => x.id === id)

            return result;
        } catch (e) {
            return null;
        }
    }

    async InsertOrUpdate(customer: CustomerModel) {
        try {
            const { sessionStore } = useCoreStores();
            let username = sessionStore.profile?.username
            const realm = await this.databaseInstance.open();
            realm.write(() => {
                const res = realm.objects(tableName);
                let result = res.find(x => x.id === customer.id)
                if (!result) {
                    realm.create(
                        tableName,
                        {
                            ...customer,
                            userInsert: username,
                        },
                        'modified'
                    )
                } else {
                    realm.create(
                        tableName,
                        {
                            id: result.id,
                            ...customer,
                            userInsert: username,
                        },
                        'modified'
                    )
                }
            });
        } catch (e) {
            console.log(e);
        }
    }
}

export let customerRealm = new CustomerRealm();
