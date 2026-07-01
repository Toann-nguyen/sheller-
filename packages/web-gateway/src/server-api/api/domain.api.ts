import { gateway_server } from "../gateway.server";


const DomainAPI = {
    getListDomain: (params) => gateway_server.get('/api/v1/customer-domain', params),
    createDomain: (data: any) => gateway_server.post('/api/v1/create-domain', data),
}
export { DomainAPI };

