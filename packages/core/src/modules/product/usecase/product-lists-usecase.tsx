import { ProductAPI } from "../../../based/servers";

export class ProductListsUseCase {
    constructor() {

    }
    async fetchInternal(filter: any, page: number, page_size: 15): Promise<{ count: number; offset: number; list: any[]; }> {
        const res = await ProductAPI.listProduct({ ...filter, page: page, page_size: page_size, })
        return {
            list: res.Data.data,
            count: res.Data?.total_by_filter !== undefined ? res.Data?.total_by_filter : res.Data.total,
            offset: 0
        }
    }

}

export class ProductDetailUseCase {
    constructor(private id?: number) {

    }
    async process() {
        const res = await ProductAPI.detailProduct(this.id);
        return res.Data.data;
    }

}

export class ProductWithIdsUseCase {
    constructor() {

    }
    async fetchInternal(ids: number[]) {
        const res = await ProductAPI.listProduct({ id: ids.join(','), include: "children" });
        if (res.Status) {
            return res.Data.data;
        } else
            return [];
    }

    async fetchSimple(ids: number[]) {
        const res = await ProductAPI.listProduct({ id: ids.join(',') });
        if (res.Status) {
            return res.Data.data;
        } else
            return [];
    }
}
export class ProductWithSKUUseCase {
    constructor() {

    }
    async fetchInternal(sku: string[]) {
        const res = await ProductAPI.listProduct({ sku: sku.join(','), include: "children" });
        if (res.Status) {
            return res.Data.data;
        } else
            return [];
    }
}

export class ContactPointUseCase {
    constructor() {

    }
    async fetchInternal(id: number, filter: any, page: number, page_size: number = 25): Promise<{ count: number; offset: number; list: any[]; }> {
        const res = await ProductAPI.listContactPointVendor(id, { ...filter, page: page, page_size: page_size, })
        return {
            list: res.Data.data,
            count: res.Data?.total_by_filter !== undefined ? res.Data?.total_by_filter : res.Data.total,
            offset: 0
        }
    }
}