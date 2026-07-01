import { makeObservable, observable } from "mobx";
import { ShippingPartnerModel, StatusExChangeOfShippingPartner } from "../../../models";

class ShipVendorTackingCode {
    code?: string
    id?: number
    name?: string
    tracking_converts: StatusExChangeOfShippingPartner[] = []
}

export class SystemShippingStatus {
    tracking_code?: string
    status?: number
    ship_vendors: ShipVendorTackingCode[] = []
    id?: number
    name?: string
    @observable newSatus: StatusExChangeOfShippingPartner[] = []
    shipping_partner?: ShippingPartnerModel = undefined
    constructor() {
        makeObservable(this)
    }
}

export class ShippingStatusExChangeModel {
    @observable shipping_partner: ShippingPartnerModel = new ShippingPartnerModel()
    @observable file?: File
    @observable listSystemShippingStatus: SystemShippingStatus[] = []
    @observable dataImportFromExcell: StatusExChangeOfShippingPartner[] = []
    @observable errorSelectTrackingCode?: string = undefined
    constructor() {
        makeObservable(this)
    }
}