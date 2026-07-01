import { gateway_server } from "../gateway.server";
import { server } from "../server/base.server";


const SetupAPI = {
    //list product 
    getListProduct: () => gateway_server.get('/api/v1/package-list'),
    getListPackaged: (user_company_id: any) => gateway_server.get('/api/v1/order-product?company_id=' + user_company_id),
    getDetailProduct: (id: any) => gateway_server.get(`/api/v1/product-group-detail?id=${id}`,),
    getPakages: (param: any) => gateway_server.get(`/api/v1/list-package-product`, param),
    getVoucher: (param: any) => gateway_server.get(`/api/v1/check-promotion?code=${param}`,),
    postOrder: (param: any) => gateway_server.post(`/api/v1/store-order`, param),
    getOrderDone: (id: number) => gateway_server.get(`/api/v1/order-detail?order_id=${id}`),

    // checkout success
    getCheckoutSuccess: (id: number) => server.get(`/api/v1/products/${id}/v2?include=children`),

    //purchase
    lockOrder: (param: any) => gateway_server.put(`/api/v1/lock-order-product`, param),
    unlockOrder: (param: any) => gateway_server.put(`/api/v1/unlock-order-product`, param),
    onActiveOrder: (param: any) => gateway_server.post(`/api/v1/active-product`, param),
    cancelOrder: (param: any) => gateway_server.put(`/api/v1/cancel-order-product`, param),
    removeOrder: (param: any) => gateway_server.put(`/api/v1/remove-order-product`, param),


    //check domain
    checkDomain: (param) => gateway_server.get('/api/v1/check-domain', param),
    confirmDomain: (param) => gateway_server.post('/api/v1/create-domain', param),

    //company
    getCompany: (param?: any) => gateway_server.get('/api/v1/company', param),
    postCompany: (param: any) => gateway_server.post('/api/v1/company', param),
    postCompanyCode: (param: any) => gateway_server.post('/api/v1/admin-company', param),

    //devise
    getListDevise: (id: number) => gateway_server.get(`/api/v1/package-detail?id=${id}`),

}
export { SetupAPI };

