import AsyncStorage from "@react-native-async-storage/async-storage";
import { ContactAPI } from "core-server";
import { ISession } from "core-store";
import { makeAutoObservable, observable, runInAction } from "mobx";
import { getPersistedStore, makePersistable } from "mobx-persist-store";
import { DeviceEventEmitter } from "react-native";

export class UserStore {
    @observable.ref users_price_settings: Map<number, number> = new Map();
    @observable.ref users_products_wishlist: Map<number, number[]> = new Map();
    @observable.ref users_customer_products_wishlist: Map<number, number[]> = new Map();
    @observable listUserLogin: ISession[] = [];

    constructor() {
        makeAutoObservable(this, {}, { autoBind: true });
        makePersistable(this, {
            name: 'UserStore',
            properties: ['users_price_settings', 'users_products_wishlist', 'users_customer_products_wishlist', 'listUserLogin'],
            storage: AsyncStorage,
            expireIn: 63115200000,
            // removeOnExpiration: true,
            // stringify: false,
            // debugMode: true,
        });
    }

    async onWishList(contactId, productId) {
        runInAction(async () => {
            if (this.users_products_wishlist.has(contactId)) {
                let product_ids: number[] = this.users_products_wishlist.get(contactId)!;
                if (product_ids?.find(x => x === productId)) {
                    this.users_products_wishlist.set(contactId, [...product_ids.filter(x => x !== productId)])
                    await ContactAPI.removeWishlist({ lead_id: contactId, product_id: productId })
                    DeviceEventEmitter.emit('refreshWishList', { type: 'REMOVE', id: productId })
                } else {
                    this.users_products_wishlist.set(contactId, [...product_ids, productId])
                    await ContactAPI.addWishlist({ lead_id: contactId, product_id: productId })
                    DeviceEventEmitter.emit('refreshWishList', { type: 'ADD', id: productId })
                }
            } else {
                this.users_products_wishlist.set(contactId, [productId]);
                await ContactAPI.addWishlist({ lead_id: contactId, product_id: productId })
                DeviceEventEmitter.emit('refreshWishList', { type: 'ADD', id: productId })
            }
        })
    }

    async onWishListCustomer(contactId, productId) {
        runInAction(async () => {
            if (this.users_customer_products_wishlist.has(contactId)) {
                let product_ids: number[] = this.users_customer_products_wishlist.get(contactId)!;
                if (product_ids?.find(x => x === productId)) {
                    this.users_customer_products_wishlist.set(contactId, [...product_ids.filter(x => x !== productId)])
                    await ContactAPI.removeWishlist({ customer_id: contactId, product_id: productId })
                    DeviceEventEmitter.emit('refreshWishList', { type: 'REMOVE', id: productId })
                } else {
                    this.users_customer_products_wishlist.set(contactId, [...product_ids, productId])
                    await ContactAPI.addWishlist({ customer_id: contactId, product_id: productId })
                    DeviceEventEmitter.emit('refreshWishList', { type: 'ADD', id: productId })
                }
            } else {
                this.users_customer_products_wishlist.set(contactId, [productId]);
                await ContactAPI.addWishlist({ customer_id: contactId, product_id: productId })
                DeviceEventEmitter.emit('refreshWishList', { type: 'ADD', id: productId })
            }
        })
    }

    async onPriceSetting(contactId, priceConfig) {
        runInAction(() => {
            if (this.users_price_settings.has(contactId)) {
                this.users_price_settings.set(contactId, priceConfig);
            } else {
                this.users_price_settings.set(contactId, priceConfig);
            }
        })
    }

    async onAddUser(user: ISession) {
        let item = this.listUserLogin.find(x => x.username == user.username && x.companyCode === user.companyCode)
        if (!item) {
            this.listUserLogin = [...this.listUserLogin, user]
        } else {
            Object.assign(item, user)
        }
    }

    async onRemoveUser(user: ISession) {
        let itemRemove = this.listUserLogin.find(x => x.username === user.username && x.companyCode === user.companyCode)
        this.listUserLogin = this.listUserLogin.filter(x => x !== itemRemove)
    }

    getUserInCompany(companyCode) {
        return this.listUserLogin.filter(x => x.companyCode === companyCode);
    }

    async getPersistedData() {
        try {
            const data = await getPersistedStore(this);
            if (data?.users_price_settings) {
                this.users_price_settings = new Map(data.users_price_settings)
            }
            if (data?.users_products_wishlist) {
                this.users_products_wishlist = new Map(data.users_products_wishlist)
            }
            if (data?.users_customer_products_wishlist) {
                this.users_customer_products_wishlist = new Map(data.users_customer_products_wishlist)
            }

            if (data?.listUserLogin) {
                this.listUserLogin = data.listUserLogin
            }
            return data;
        } catch (e) {
            return null;
        }
        // alert(JSON.stringify(data));
    }

}