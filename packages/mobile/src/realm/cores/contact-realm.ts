
import { ContactModel } from 'core-model';
import { useCoreStores } from 'core-store';
import { RealmDatabase } from '../realm';
let tableName = 'Contact';
class ContactRealm {
    databaseInstance?: any = null;
    currentInstance?: ContactRealm;
    realm: any;
    constructor() {
        this.databaseInstance = RealmDatabase.getInstance();
    }
    public getInstance() {
        if (!this.currentInstance) this.currentInstance = new ContactRealm();
        return this.currentInstance;
    }

    async OpenRealm() {
        const realm = await this.databaseInstance.open();
        return realm;
    }

    async getContact(id?: number) {
        if (!id) return undefined;
        const { sessionStore } = useCoreStores();
        let username = sessionStore.profile?.username
        const realm = await this.databaseInstance.open();
        const res = realm.objects(tableName).filtered(`userInsert == '${username}'`);
        let result = res.find(x => x.id === id)
        return result;
    }

    async InsertOrUpdate(contact: ContactModel) {
        try {
            const { sessionStore } = useCoreStores();
            let username = sessionStore.profile?.username
            const realm = await this.databaseInstance.open();
            realm.write(() => {
                const res = realm.objects(tableName);
                let result = res.find(x => x.id === contact.id)
                if (!result) {
                    realm.create(
                        tableName,
                        {
                            ...contact,
                            userInsert: username,
                        },
                        'modified'
                    )
                } else {
                    realm.create(
                        tableName,
                        {
                            id: result.id,
                            ...contact,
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

export let contactRealm = new ContactRealm();
