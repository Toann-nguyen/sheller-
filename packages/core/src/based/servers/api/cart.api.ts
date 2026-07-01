
import { server } from "../base.server";

import { IAddProductCart, IItemCart } from "../params/cart.param";

export const CartAPI = {
    addToCart: (params: IAddProductCart) => server.post('/api/v1/carts', params),
    cartsInContact: (lead_id: number, care_by_id: number) => server.get(`/api/v1/carts?include=items&lead_id=${lead_id}&care_by_id=${care_by_id}`),
    cartsInCustomer: (customer_id: number, care_by_id: number) => server.get(`/api/v1/carts?include=items&customer_id=${customer_id}&care_by_id=${care_by_id}`),
    carts: () => server.get('/api/v1/carts?include=items'),
    listCart: (params?: any) => server.get('/api/v1/carts', params),
    updateProductInCart: (cartId, param: IItemCart) => server.put('/api/v1/carts/' + cartId, { items: [param] }),
    removeProduct: (cartId: number, ids: number[]) => server.deleteBodyParam(`/api/v1/carts/${cartId}/products`, { cart_item_ids: ids }),
    deleteCart: (cartId: number) => server.delete(`/api/v1/carts/` + cartId),
}
