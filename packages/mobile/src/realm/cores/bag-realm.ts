
import { IProduct } from 'core-server';
import { useCoreStores } from 'core-store';
import { debounce } from 'debounce';
import moment from 'moment';
import { v4 } from 'uuid';
import { BagSchemaModel } from '../models';
import { RealmDatabase } from '../realm';
import { bagMultiRealm } from './bag-multi-realm';
let tableName = 'Bag';
class BagRealm {
  databaseInstance?: any = null;
  currentInstance?: BagRealm;
  realm: any;
  constructor() {
    this.databaseInstance = RealmDatabase.getInstance();
  }
  public getInstance() {
    if (!this.currentInstance) this.currentInstance = new BagRealm();
    return this.currentInstance;
  }

  async OpenRealm() {
    const realm = await this.databaseInstance.open();
    return realm;
  }

  async getDataWithContactId(id: number | null) {
    try {
      const { sessionStore } = useCoreStores();
      let username = sessionStore.profile?.username
      const realm = await this.databaseInstance.open();
      if (!id) {
        const data = realm.objects(tableName).filtered(`contactId == ${null} && customerId == ${null} && userInsert == '${username}' && is_pos == false`).sorted('insertDate');
        return data;
      } else {
        const dataContact = realm.objects(tableName).filtered(`contactId == ${id} && userInsert == '${username}' && is_pos == false`).sorted('insertDate');
        if (dataContact.length > 0)
          return dataContact;
        const dataCustomer = realm.objects(tableName).filtered(`customerId == ${id} && userInsert == '${username}' && is_pos == false`).sorted('insertDate');
        if (dataCustomer.length > 0)
          return dataCustomer;
        return [];
      }
    } catch (e) {
      console.log(e);
      return null;
    }
  }

  async getDataWithCustomerId(id: number | null) {
    try {
      const { sessionStore } = useCoreStores();
      let username = sessionStore.profile?.username
      const realm = await this.databaseInstance.open();
      const data = realm.objects(tableName).filtered(`customerId == ${id} && userInsert == '${username}' && is_pos == false`).sorted('insertDate');
      return data;
    } catch (e) {
      console.log(e);
      return null;
    }
  }


  async delete(data: BagSchemaModel) {
    let contactId = JSON.parse(JSON.stringify(data.contactId));
    const realm = await this.databaseInstance.open();
    realm.write(() => {
      realm.delete(data)
    })
    this.updateStatusMultiBag(contactId)
  }

  async deleteWithIds(ids: string[]) {
    const realm = await this.databaseInstance.open();
    let lstTemp: any = [];
    for (let index = 0; index < ids.length; index++) {
      const element = ids[index];
      if (!element) continue;
      const res = await realm.objectForPrimaryKey(tableName, element);
      if (res)
        lstTemp.push(res);
    }
    if (lstTemp.length > 0)
      realm.write(async () => {
        await realm.delete(lstTemp)

      })
  }

  async deleteWithBagId(id: string[]) {
    const { sessionStore } = useCoreStores();
    let username = sessionStore.profile?.username;
    const realm = await this.databaseInstance.open();
    const data = realm.objects(tableName).filtered(`bagId == '${id}' && userInsert == '${username}'`)
    if (data)
      realm.write(async () => {
        await realm.delete(data)

      })
  }

  updateStatusMultiBag = debounce(async (contactId) => {
    setTimeout(async () => {
      if (contactId) {
        let resDataCheck = await this.getDataWithContactId(contactId)
        if (resDataCheck.length === 0) {
          let bagMulti = bagMultiRealm.getInstance();
          bagMulti.updateStatus(contactId, false)
        }
      }
    }, 1000)

  }, 1000)

  async updateTotal(data: BagSchemaModel) {
    try {
      const realm = await this.databaseInstance.open();
      realm.write(async () => {
        await realm.create(
          tableName,
          {
            id: data.id,
            ...data,
          },
          'modified'
        )
      });
    } catch (e) {
      console.log(e);
    }
  }

  async updatePriceConfig(contactId, customer_group_id) {
    try {
      const realm = await this.databaseInstance.open();
      const data: BagSchemaModel[] = realm.objects(tableName).filtered(`contactId == ${contactId} OR customerId == ${contactId}`);
      realm.write(() => {
        data.forEach(element => {
          let product: IProduct = JSON.parse(element.product)
          let resConfig = product.price_settings?.find(x => x.customer_group_id === customer_group_id && x.counting_unit_id === element.config?.counting_unit_id);
          if (resConfig) {
            element.config = {
              customer_group_id: customer_group_id,
              counting_unit_name: resConfig.counting_unit_name,
              counting_unit_id: resConfig.counting_unit_id,
              qty: element.config!.qty,
              price: resConfig?.price || 0,
              taxes: product.taxes,
              sku: element.config?.sku,
            }
          } else {
            let resConfigDefault = product.price_settings?.find(x => x.customer_group_id === 0 && x.counting_unit_id === element.config?.counting_unit_id);
            if (resConfigDefault) {
              element.config = {
                customer_group_id: 0,
                counting_unit_id: resConfigDefault.counting_unit_id,
                counting_unit_name: resConfigDefault.counting_unit_name,
                qty: element.config!.qty,
                price: resConfigDefault.price || 0,
                taxes: product.taxes,
                sku: element.config?.sku,
              }
            }
          }
        });
      })
    } catch (e) {
      console.log(e);
    }

  }

  async replace(id: string, data: BagSchemaModel) {
    try {
      const realm = await this.databaseInstance.open();
      realm.write(() => {
        const res = realm.objectForPrimaryKey(tableName, id);
        if (res) {
          res.config = data;
          res.taxes = JSON.parse(res.product).taxes,
            realm.create(
              tableName,
              {
                id: res.id,
                ...res,
              },
              'modified'
            )
        }
      });
    } catch (e) {
      console.log(e);
    }
  }

  async insertOrUpdate(data: BagSchemaModel) {
    try {
      const { sessionStore } = useCoreStores();
      let username = sessionStore.profile?.username;
      data.config!.taxes = JSON.parse(data.product).taxes
      const realm = await this.databaseInstance.open();
      realm.write(() => {
        const res = realm.objects(tableName);
        let result;
        if (data.contactId) {
          result = res.find(x => JSON.parse(data.product).id === JSON.parse(x.product).id
            && x.config.customer_group_id === data.config?.customer_group_id
            && x.config.counting_unit_id === data.config?.counting_unit_id
            && x.config.sku === data.config?.sku
            && x.contactId === data.contactId
          )
        }
        else {
          result = res.find(x => JSON.parse(data.product).id === JSON.parse(x.product).id
            && x.config.customer_group_id === data.config?.customer_group_id
            && x.config.counting_unit_id === data.config?.counting_unit_id
            && x.config.sku === data.config?.sku
            && x.customerId === data.customerId
          )
        }
        if (result) {
          data.config!.qty += result.config.qty
          realm.create(
            tableName,
            {
              id: result.id,
              ...data,
              userInsert: username,
              is_pos: false,
            },
            'modified'
          )
        } else
          realm.create(
            tableName,
            {
              id: v4(),
              ...data,
              insertDate: moment().valueOf(),
              userInsert: username,
              is_pos: false,
            },
            'modified'
          )
      });
    } catch (e) {
      console.log("insertOrUpdate222", e);
    }
  }

  async insertOrUpdateFromBag(data: BagSchemaModel) {
    try {
      const { sessionStore } = useCoreStores();
      let username = sessionStore.profile?.username;
      data.config!.taxes = JSON.parse(data.product).taxes
      const realm = await this.databaseInstance.open();
      realm.write(() => {
        const res = realm.objects(tableName);
        let result;
        if (data.contactId) {
          result = res.find(x => JSON.parse(data.product).id === JSON.parse(x.product).id
            && x.config.customer_group_id === data.config?.customer_group_id
            && x.config.counting_unit_id === data.config?.counting_unit_id
            && x.config.sku === data.config?.sku
            && x.contactId === data.contactId
          )
        }
        else {
          result = res.find(x => JSON.parse(data.product).id === JSON.parse(x.product).id
            && x.config.customer_group_id === data.config?.customer_group_id
            && x.config.counting_unit_id === data.config?.counting_unit_id
            && x.config.sku === data.config?.sku
            && x.customerId === data.customerId
          )
        }
        if (result) {
          let newQty = data.config!.qty + result.config.qty;
          realm.create(
            tableName,
            {
              id: result.id,
              ...result,
              config: {
                ...result.config,
                qty: newQty,
              },
              userInsert: username,
              is_pos: false,
            },
            'modified'
          )
        } else {
          realm.create(
            tableName,
            {
              id: v4(),
              ...data,
              insertDate: moment().valueOf(),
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

  async getDataWithBagIdPOS(id: string) {
    try {
      const realm = await this.databaseInstance.open();
      const data = realm.objects(tableName).filtered(`bagId == '${id}'`).sorted('insertDate');
      return data;
    } catch (e) {
      console.log(e);
      return null;
    }
  }

  async deletePOS(data: BagSchemaModel) {
    const realm = await this.databaseInstance.open();
    realm.write(() => {
      realm.delete(data)
    })
  }

  async deleteWithIdsPOS(ids: string[]) {
    const realm = await this.databaseInstance.open();
    let lstTemp: any = [];
    for (let index = 0; index < ids.length; index++) {
      const element = ids[index];
      if (!element) continue;
      const res = await realm.objectForPrimaryKey(tableName, element);
      if (res)
        lstTemp.push(res);
    }
    if (lstTemp.length > 0)
      realm.write(async () => {
        await realm.delete(lstTemp)

      })
  }

  async deleteWithBagIdPOS(id: string[]) {
    const realm = await this.databaseInstance.open();
    const data = realm.objects(tableName).filtered(`bagId == '${id}'`)
    if (data)
      realm.write(async () => {
        await realm.delete(data)

      })
  }

  async insertsPOS(bagId, data: BagSchemaModel[]) {
    try {
      await this.deleteWithBagId(bagId)
      const { sessionStore } = useCoreStores();
      let username = sessionStore.profile?.username;
      const realm = await this.databaseInstance.open();
      realm.write(() => {
        data.forEach((item) => {
          item.config!.taxes = JSON.parse(item.product).taxes
          realm.create(
            tableName,
            {
              id: v4(),
              ...item,
              bagId: bagId,
              insertDate: moment().valueOf(),
              userInsert: username,
              is_pos: true,
            },
            'modified'
          )
        })
      });
    } catch (e) {
      console.log("insertsPOS", e);
    }
  }

}
export let bagRealm = new BagRealm();
