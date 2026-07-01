import { IProduct, IProductPriceConfig } from "../based/servers";

export class IBagModel {
    product?: IProduct;
    id_local?: string;
    name?: string;
    price?: number;
    qty_ordered?: number;
    real_price?: number;
    partner_price?: number; // giá của CTV dùng để hiển thị và tính toán thu nhập của CTV
    sku?: string;
    product_id?: number;// id để phân biệt sản phẩm trong đơn hàng (được tạo ra từ id sản phẩm và chuỗi kí tự random)
    counting_unit_id?: number;
    counting_unit_name?: string;
    cover?: string;
    isChecked?: boolean;
}


export class BagRealmModel {
    id?: string;
    product: any;
    contactId?: number;
    config?: IProductPriceConfig;
    insertDate?: number;
    bagId?: string;
    userInsert?: string;
    is_pos?: boolean;
    customerId?: number;
}