import { CartAPI, IItemCart } from "../../../based/servers";
import { useCoreStores } from "../../../stores";

export class CartInContactUseCase {
    constructor(private leadId: number) {

    }
    async process() {
        const { sessionStore } = useCoreStores();
        const res = await CartAPI.cartsInContact(this.leadId, sessionStore.profile?.id!)
        return res;
    }
}

export class UpdateCartUseCase {
    constructor(private cartId: number, private params: IItemCart) {

    }
    async process() {
        const res = await CartAPI.updateProductInCart(this.cartId, this.params)
        return res;
    }
}
export class DeleteProductCartUseCase {
    constructor(private cartId: number, private ids: number[]) {

    }
    async process() {
        const res = await CartAPI.removeProduct(this.cartId, this.ids)
        return res;
    }
}
