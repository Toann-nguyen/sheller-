
export enum Status_Device_Type {
    USING = 1, // đang sử dụng
    LOCK = 2, // đang khóa
    EXPIRED = 3, // hết hạn
    NO_ACTIVE = 4 // chưa kích hoạt
}


export enum Status_Purchased_Type {
    ORDER_NEW = "new", // mới tạo
    ORDER_INACTIVE = "inactive", // khong hoat dong
    ORDER_ACTIVE = "active", // doat dong
    ORDER_CANCEL = "canceled", // đã hủy
    ORDER_REMOVE = "removed",// đã xóa
    ORDER_EXPIRED = "expired", // hết hạn
}
export class ProductPurchasedModel {
    id?: number;
    device_type: Status_Device_Type = Status_Device_Type.USING;
    buy_date?: string;
    activated_date?: string;
    expired_date?: string;
    image_ids?: number[];
    status?: Status_Purchased_Type;
    products?: IProduct[];
    created_at?: string;
    date_from?: string;
    date_to?: string;
};
interface IProduct {
    name: string;
    package: IPackage

}

interface IPackage {
    name: string;
    description: string;
    image_ids: number[];
}