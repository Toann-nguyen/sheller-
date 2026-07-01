import { makeObservable, observable } from "mobx";
import { v4 } from "uuid";
import { PACKAGE_CALL_AUTO_PRORESS_STATUS, PackageModel, QUOTE_ACTION_TYPE, ShippingPartnerModel } from "../../../models";
import { IOrder } from "./order.param";

export enum SHIPPING_SERVICE_TYPE {
    NORMAL = 1,
    EXPRESS = 2,
}

export class TranportEstimateFee {
    id?: number
    calling_status?: number
    transport_id?: number
    feeToCampare?: string
    @observable total_fee?: string
    service_fee?: string
    cod_fee?: string
    insurance_fee?: string
    redelivery_fee?: string
    ship_vendor_id?: number
    ship_vendor_code?: string
    ship_vendor_name?: string
    is_active?: 0
    created_by_id?: 0
    created_by_name?: string
    created_at?: string
    lastest_update_by_id?: number
    lastest_update_by_name?: number
    lastest_update_at?: string
    deleted_by_id?: number
    deleted_by_name?: string
    deleted_at?: string
    transport_schedule_status?: PACKAGE_CALL_AUTO_PRORESS_STATUS
    constructor() {
        makeObservable(this)
    }
}

export class PackageTransportModelExtend extends PackageModel {
    ets_fee?: string
    real_fee?: string
    @observable new_fee?: string = ""
    @observable new_status?: string = ""
    @observable new_transport_code?: string = ""
    @observable new_ship_vendor?: ShippingPartnerModel
    price?: string
    ship_vendor_code?: string
    @observable isCheck?: boolean = undefined
    @observable package_code?: string
    @observable package_id?: number
    @observable ship_vendor?: ShippingPartnerModel
    @observable shipping_partner_selected: ShippingPartnerExtend[] = []
    @observable transport_estimate_fees: TranportEstimateFee[] = []
    constructor() {
        super()
        makeObservable(this)
    }
}

export class ShippingQuoteOrderExtend extends IOrder {
    @observable packages?: PackageTransportModelExtend[] = [];
    constructor() {
        super()
        makeObservable(this)
    }
}

export class ShippingPartnerExtend extends ShippingPartnerModel {
    @observable fee: string = ""
    uuid = v4();
    constructor() {
        super()
        makeObservable(this)
    }
}

export class PackageSelectToHandOver {
    shippingPartner?: ShippingPartnerModel
    packageSelected: PackageTransportModelExtend[] = []
}

export class ShippingQuoteData {
    @observable isFetching?: boolean = undefined
    @observable service_type?: SHIPPING_SERVICE_TYPE = SHIPPING_SERVICE_TYPE.NORMAL
    @observable isQuotingManually?: boolean = undefined
    @observable quote_type?: number = undefined
    @observable shippingPartnerIntergrated: ShippingPartnerExtend[] = []
    @observable dataPackage: PackageTransportModelExtend[] = []
    @observable packageToHandOver: PackageSelectToHandOver[] = []
    @observable quoting_action_type?: QUOTE_ACTION_TYPE = undefined
    @observable partnerIdArray: number[] = []
    constructor() {
        makeObservable(this)
    }
    get dataOrderToQuoting(): ShippingQuoteOrderExtend[] {
        let data: ShippingQuoteOrderExtend[] = [];
        this.dataPackage.forEach((item) => {
            let itemExist = data.find(x => x.code === item.order_info?.code);
            if (!itemExist) {
                let newOrder = Object.assign(new ShippingQuoteOrderExtend(), item.order_info);
                newOrder.shipping_address = item.shipping_address
                newOrder.warehouse_info = item.warehouse
                newOrder.packages?.push(item)
                data.push(newOrder)
            } else {
                data.forEach(el => {
                    if (el.code == item.order_info?.code)
                        el.packages = [...el.packages || [], item]
                })
            }
        })
        return data;
    }

}