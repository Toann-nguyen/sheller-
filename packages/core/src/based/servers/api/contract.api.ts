import { server } from "../base.server";

const ContractAPI = {
    //contract template
    listContractTemplate: (params?: any) => server.get("/api/v1/contract-templates", params),
    createContractTemplate: (params?: any) => server.post("/api/v1/contract-templates", params),

    //contract
    getContractLists: (params?: any) => server.get("/api/v1/contracts", params),
    getContractDetail: (id: any, params?: any) => server.get(`/api/v1/contracts/${id}`, params),
    updateContract: (id: any, params?: any) => server.put(`/api/v1/contracts/${id}`, params),
    onCancelContract: (id: any, params?: any) => server.post(`/api/v1/contracts/${id}/cancel`, params),
    onDeleteContract: (id: any, params?: any) => server.delete(`/api/v1/contracts/${id}`, params),
    createContractDraft: (params?: any) => server.post("/api/v1/contracts", params),
    uploadDocumentsContract: (id, param) => server.multipartPost(`/api/v1/contracts/${id}/documents`, param),
    updateNameDocumentsContract: (id, id_file, param) => server.put(`/api/v1/contracts/${id}/documents/${id_file}`, param),
    deleteFileDocumentsContract: (id, param) => server.delete(`/api/v1/contracts/${id}/documents`, param),
}

export { ContractAPI };

