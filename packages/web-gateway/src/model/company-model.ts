

export class CompanyModel {
    id: number = 0;
    name?: string;
    address?: string;
    name_short?: string;
    tax_code?: string;
    orders?: OrderModel[]

}

export class OrderModel {
    id?: number;
    buyer_information?: any;
    grand_total?: number;
    products?: ProductsModel[];
    tenant: any;
}

export class ProductsModel {
    id?: number;
    name?: string;
    price?: number;
    image?: string;
    description?: string;
    quantity?: number;
    package?: PackageModel;

};


export class PackageModel {
    id?: number;
    name?: string;
    price?: number;
    description?: string;
    duration?: number;
    image_ids?: number[];
    status?: string;
    created_at?: string;
    updated_at?: string;
    deleted_at?: string;
}