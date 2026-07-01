import { IOrder, IShippingOrder } from "../based/servers"
import { PACKAGE_CALL_AUTO_PRORESS_STATUS } from "./package-model"
import { ShippingPartnerModel } from "./shipping-partner-model"
import { IWarehouseAddress } from "./warehouse-address-model"

export class ShippingSheduleModel {
    height?: string
    id?: number
    long?: string
    number_call_api?: number
    number_call_api_retry?: number
    order_id?: number
    package_code?: string
    order_info?: IOrder
    warehouse?: IWarehouseAddress
    ship_vendor_code?: string
    ship_vendor_id?: number
    shipping_address?: IShippingOrder
    status?: PACKAGE_CALL_AUTO_PRORESS_STATUS
    template_id?: number
    template_name?: string
    ship_vendor_info?: ShippingPartnerModel
    transport_est_id?: number
    transport_id?: number
    created_at?: string
    warehouse_id?: number
    warehouse_name?: string
    weight?: string
    width?: string
}