import { server } from "../base.server";


const AddressApi = {
    listAddress: (params: any) => server.get('/api/v1/addresses', params),
    createAddress: (params: any) => server.post('/api/v1/addresses', params),
    updateAddress: (id, params) => server.put(`/api/v1/addresses/${id}`, params),
    detailAddress: (id) => server.get(`/api/v1/addresses/${id}`),
    deleteAddress: (id) => server.delete(`/api/v1/addresses/${id}`),
    updateDefaultAddress: (id, param) => server.put(`/api/v1/addresses/${id}/default`, param),
}

export { AddressApi };

