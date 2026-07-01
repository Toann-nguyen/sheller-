import { makeObservable, observable } from "mobx";
import { SETUP_PICKING_ADDRESS_TYPE, ShippingPartnerModel } from "../../../models";



export class ShippingVendorAccountData {
    @observable listShippingPartner: ShippingPartnerModel[] = []
    @observable shipping_partner_select?: ShippingPartnerModel = undefined
    @observable shipping_partner_id?: number = undefined
    @observable accountName: string = ""
    @observable token: string = ""
    @observable shopName: string = ""
    @observable phone_number: string = ""
    @observable service?: ('cod' | 'dvvc')[] = []
    @observable warehouseSelectID: number[] = []
    @observable addressType: SETUP_PICKING_ADDRESS_TYPE = SETUP_PICKING_ADDRESS_TYPE.AT_WAREHOUSE
    @observable posSelectID: number[] = []
    @observable note: string = ""

    @observable errorSelectShippingPartner?: string = ""
    @observable errorAccountName?: string = ""
    @observable errorToken?: string = ""
    @observable errorShopName?: string = ""
    @observable errorPhoneNumber?: string = ""
    @observable errorService?: string = ""
    @observable errorSetUpPickingPoint?: string = ""
    @observable errorNote?: string = ""

    constructor() {
        makeObservable(this)
    }
}