export class DevicesType {
    id?: number
    name?: string
    hardware_id?: number
    hardware_name?: string
    software_name?: string
    created_at?: string
    updated_at?: string

}
export class ProductType {
    id?: number
    name?: string
    sku?: string
    has_price?: number
    is_active?: string
    barcode?: string
    type?: string
    logo?: string
    description?: string
    categories?: any[]
    product_type?: number
    price?: number 
}

export class ProductsModal {
    id: any;
    productList?: any;
    detailProduct?: ProductType;
    detailPriceList?: any;
    selecPackage?: ProductType;
    selectFree? : boolean = false;
    durationMonth?: number
    monneyPackages?: number
    taxPackages?: number;
    listDevices?: DevicesType[];
    confirmDomain?: boolean = false
    nameDomain? : string;

}

export class PurchasedModel {
    

}