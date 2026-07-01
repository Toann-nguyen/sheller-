import { makeObservable, observable } from "mobx";
import { NotificationTemplateModel } from "../../models";
import { IUser } from "../../models/user-model";
import { ICallAccount } from "../../stores";
import { AddvanceSettingAPI, ICountingUnit, OrderAPI, ProductAPI, UserAPI, WarehouseAPI } from "../servers";

export interface CustomerType {
    id?: number;
    name?: string;
    created_at?: string;
    is_active?: number;
    description?: string;
}

class CacheService {
    @observable listShipVendors: any[] = [];
    @observable users: IUser[] = [];
    @observable phone_default?: ICallAccount | undefined = undefined;
    @observable counting_units: ICountingUnit[] = [];
    @observable templatePackage: any = [];
    @observable usersInWarehouse: IUser[] = [];
    @observable notification_template: NotificationTemplateModel[] = [];
    constructor() {
        makeObservable(this);
    }

    init(token?: string) {
        if (!token) return;
        OrderAPI.listShipVendors().then((res) => {
            if (res.Status) {
                this.listShipVendors = res.Data.data
            }
        })

        UserAPI.getUser({ is_active: 1, is_get_all: 1, include: "roles" }).then((res) => {
            if (res.Status) {
                this.users = res.Data.data
            }
        })

        this.getTemplatePackage();

        this.getUnit();

        this.getNotificationTemplate()

        // if (printerStore.printerDefault) {
        //     printerStore.onConnect(printerStore.printerDefault).then(res => {
        //         let printer = printerStore?.printers?.find(x => x.address === printerStore.printerDefault?.address)
        //         if (printer) {
        //             printer.status = "connected";
        //         }
        //     })
        // }

    }

    getTemplatePackage() {
        WarehouseAPI.getTemplatePackage().then((res) => {
            if (res.Status)
                this.templatePackage = res.Data.data
        })
    }
    getUnit() {
        ProductAPI.getCountingUnits().then((res) => {
            if (res.Status) {
                this.counting_units = res.Data.data
            }
        })
    }
    getNotificationTemplate() {
        AddvanceSettingAPI.getNotificationTemplate().then((res) => {
            if (res.Status) {
                this.notification_template = res.Data.data
            }
        })
    }
}

export const cacheService = new CacheService();