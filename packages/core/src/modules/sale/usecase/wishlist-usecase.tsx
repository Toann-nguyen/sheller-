import { ContactAPI } from "../../../based/servers";

export class AddWishlistUseCase {
    constructor(private leadId: string, private productId: string) {

    }
    async process() {
        const res = await ContactAPI.addWishlist({ lead_id: this.leadId, product_id: this.productId })
        return res;
    }
}

export class RemoveWishlistUseCase {
    constructor(private leadId: string, private productId: string) {

    }
    async process() {
        const res = await ContactAPI.removeWishlist({ lead_id: this.leadId, product_id: this.productId })
        return res;
    }
}

export class ListWishlistUseCase {
    constructor(private leadId: string) {

    }
    async process() {
        const res = await ContactAPI.getWishlist({ lead_id: this.leadId })
        return res;
    }
}