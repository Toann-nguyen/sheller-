import { gateway_server } from "./gateway.server";

const GatewayAPI = {

    getTypeCompany: () => gateway_server.get('/api/company/type'),
    postTypeCompany: (params) => gateway_server.post('/api/company/type', params),
    getProductList: () => gateway_server.get("/api/product"),
    getDetailCategory: (idProduct) => gateway_server.get(`/api/category/${idProduct}`),
    getDetailProduct: (idProduct) => gateway_server.get(`/api/product/${idProduct}`),
    getDetailCodeTax: (code) => gateway_server.get(`/api/tax/${code}`),

    getRecomment: () => gateway_server.get(`/api/software/recommend/1`),
}
export { GatewayAPI };

