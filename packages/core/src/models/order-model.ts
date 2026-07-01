
export class BillModel {
    amount?: number
    note?: string;
    payment_date?: number;
}

export enum TypeCreateBill {
    SINGLE = 'SINGLE',
    MULTI = "MULTI"
}

export enum REFERENCE_EXCULDE {
    REFERENCE_EXCULDE_EXPORT = 1, // Loại trừ đơn hàng đã tham chiếu cho phiếu xuất kho
    REFERENCE_EXCULDE_IMPORT = 2, // Loại trừ đơn hàng đã tham chiếu cho phiếu nhập kho
    REFERENCE_EXCULDE_PACKING = 3, // Loại trừ đơn hàng đã tham chiếu cho phiếu đóng gói
    REFERENCE_EXCULDE_CHECKING = 4, // Loại trừ đơn hàng đã tham chiếu cho phiếu kiểm kho
}

export enum ORDER_TYPE {
    ALL = 0,
    TYPE_POS = 1,
    TYPE_TELESALES = 2,
    TYPE_COD = 3,
    TYPE_RESELLER = 4,
    TYPE_PARTNER = 5,
    TYPE_CHAT = 6
}

export enum RECONCILIATION_STATUS {
    STATUS_NEW = 1, // 'Phiếu đối soát mới'
    STATUS_IN_PROGRESS = 2, // Đối soát
    STATUS_COMPLETED = 3, // Hoàn thành đối soát
    STATUS_CANCELED = 4, // Đã hủy đối soát
    STATUS_DRAFT = 5 //Phiếu đối soát nháp
}