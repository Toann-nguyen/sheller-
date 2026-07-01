import { CartAPI } from "../../../based/servers";

export class CartUseCase {
    constructor() {

    }

    async fetchInternal(filter: any, page: number, page_size: number = 25): Promise<{ count: number; offset: number; list: any; }> {
        const res = await CartAPI.listCart({ page: page, page_size: page_size, ...filter })
        return {
            list: res.Data.data,
            count: res.Data.total_by_filter,
            offset: 0
        }
    }

    process = async () => {
        let res = await CartAPI.carts();
        if (res.Status) {
            return res.Data.data;
        } else {
            return undefined;
        }
    }
}

export class CartDeleteUseCase {
    constructor() {

    }
    process = async (id) => {
        let res = await CartAPI.deleteCart(id);
        if (res.Status) {
            return true;
        } else {
            return undefined;
        }
    }
}





