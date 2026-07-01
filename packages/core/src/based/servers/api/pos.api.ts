import { server } from "../base.server";


const PosAPI = {
    listAddress: (params) => server.get(`/api/v1/poses`, params),
    detailAddress: (id) => server.get(`/api/v1/poses/${id}`),
    createAddressPOS: (params) => server.multipartPost(`/api/v1/poses`, params),
    updateAddressPOS: (id, params) => server.put(`/api/v1/poses/${id}`, params),
}
export { PosAPI };

