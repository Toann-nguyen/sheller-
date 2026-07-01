import { IOrder, TranportEstimateFee } from "../based/servers"
import { ShippingAddressModel } from "./address-model"
import { IngredientProductModel } from "./ingredient-product-model"
import { IWarehouseAddress } from "./warehouse-address-model"

export class PackageModel {
    grand_total?: string
    status_title?: string
    template_id?: number
    template_name?: string
    specification_name?: string
    specification_id?: number
    transport_code?: string
    material_name?: string
    material_id?: number
    status?: number
    id?: number
    code?: string
    long?: number
    width?: number
    height?: number
    weight?: number
    order_id?: number
    quality?: string
    order_info?: IOrder
    warehouse?: IWarehouseAddress
    shipping_address?: ShippingAddressModel
    products: IngredientProductModel[] = []
    barcode_url?: string
    created_at?: string
    packing_by?: { id: number, shortcut_role: string, text: string }
    packing_lists_id?: string | number
    reference_import?: any
    transport_estimate_fees: TranportEstimateFee[] = []
}

export enum PACKGE_STATUS {
    ANY = 0,
    STATUS_UNPACK = 1,
    STATUS_IN_PROGRESS = 2,
    STATUS_FINISHED = 3,
    STATUS_CANCELED = 4,
    STATUS_DRAFT = 5
}

export enum PACKAGE_CALL_AUTO_PRORESS_STATUS {
    // ALL = 0,
    MANUAL = 0,
    STATUS_IN_WAITING = 1,
    STATUS_IS_TAKING = 2,
    STATUS_CANCEL = 3,
    STATUS_FAIL = 4,
    STATUS_FINISHED = 5,
    STATUS_REFUND = 6,
    STATUS_REFRESH = 7
    //     public const PENDING    = 1; // Đang chờ
    //     public const TAKING     = 2; // Đang lấy
    //     public const CANCEL     = 3; // Hủy bỏ
    //     public const FAIL       = 4; // Thất bại

    // public const SUCCESS    = 5; // Hoàn thành

    // public const REFUND     = 6;  // Gọi lại

    // public const REFRESH    = 7;  // Cập nhật lại
}

export enum EXCULDE_REFERENCES_TO_PACKAGE {
    REFERENCE_EXCULDE_EXPORT = 1, // loại trừ kiện hàng đã tham chiếu cho phiếu xuất kho.
}