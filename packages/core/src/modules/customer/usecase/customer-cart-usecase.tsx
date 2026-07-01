import { CartAPI, IItemCart } from "../../../based/servers";
import { useCoreStores } from "../../../stores";

export class CartInCustomerUseCase {
    constructor(private id: number) {

    }
    async process() {
        const { sessionStore } = useCoreStores();
        const res = await CartAPI.cartsInCustomer(this.id, sessionStore.profile?.id!)
        return res;
    }
}

export class CustomerUpdateCartUseCase {
    constructor(private cartId: number, private params: IItemCart) {

    }
    async process() {
        const res = await CartAPI.updateProductInCart(this.cartId, this.params)
        return res;
    }
}
export class CustomerDeleteProductCartUseCase {
    constructor(private cartId: number, private ids: number[]) {

    }
    async process() {
        const res = await CartAPI.removeProduct(this.cartId, this.ids)
        return res;
    }
}
