import { makeObservable, observable } from "mobx";
import { IPOS } from "./pos-model";
import { IWarehouseAddress } from "./warehouse-address-model";

export class DeviceRFIDModel {
    @observable id?: number = undefined;
    @observable name?: string = undefined;
    @observable address?: string = undefined;
    @observable setting_for: "store" | "warehouse" = "warehouse";
    @observable type_device: TYPE_DEVICE_RFID = TYPE_DEVICE_RFID.TYPE_VENDING_MACHINE;
    @observable status?: string = undefined;
    @observable image_id?: string = undefined;
    @observable firmware?: string = undefined;
    @observable seria?: string = undefined;
    @observable warehouse?: IWarehouseAddress = undefined;
    @observable pose?: IPOS = undefined;
    @observable position_block?: { id?: number, name?: string } = undefined;
    @observable coordinates?: string = undefined;
    @observable method: METHOD_CONNECT = METHOD_CONNECT.MQTT;
    @observable ip_lan?: string = undefined;
    @observable user?: string = undefined;
    @observable password?: string = undefined;
    @observable mac?: string = undefined;
    @observable rfid_producer_id?: number = undefined;
    @observable rfid_producer_device_id?: number = undefined;
    @observable created_by_id?: number = undefined;
    @observable created_by_name?: string = undefined;
    @observable created_at?: string = undefined;
    @observable lastest_update_by_id?: number = undefined;
    @observable lastest_update_by_name?: string = undefined;
    @observable lastest_update_at?: string = undefined;
    @observable model_reader?: string = undefined;
    @observable code?: string = undefined;
    @observable customer_code?: string = undefined;
    @observable broker?: string = undefined;
    @observable authentication: AUTHENTICATION_CONNECT = AUTHENTICATION_CONNECT.BASIC;

    constructor() {
        makeObservable(this);
    }
}

export enum TYPE_DEVICE_RFID {
    TYPE_VENDING_MACHINE = 1,
    TYPE_SECURITY_ANTENNA = 2,
    TYPE_WAREHOUSE_EQUIPMENT = 3,
    TYPE_STOCKTAKING_DEVICE = 4
}

export enum METHOD_CONNECT {
    MQTT = 0,
    WEBSOCKET = 1,
    HTTP_POST = 2
}

export enum AUTHENTICATION_CONNECT {
    BASIC = 1,
    JWT = 2,
}

export interface IProducerDeviceRFID {
    id: number;
    name: string;
    description: string;
    address: string;
    topic: string;
    user_manual: String;

}