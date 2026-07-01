import { ContactAPI } from "../../../based/servers";

export class CustomerAddWishlistUseCase {
    constructor(private id: string, private productId: string) {

    }
    async process() {
        const res = await ContactAPI.addWishlist({ customer_id: this.id, product_id: this.productId })
        return res;
    }
}

export class CustomerRemoveWishlistUseCase {
    constructor(private id: string, private productId: string) {

    }
    async process() {
        const res = await ContactAPI.removeWishlist({ customer_id: this.id, product_id: this.productId })
        return res;
    }
}

export class CustomerListWishlistUseCase {
    constructor(private id: string) {

    }
    async process() {
        const res = await ContactAPI.getWishlist({ customer_id: this.id })
        return res;
    }
}