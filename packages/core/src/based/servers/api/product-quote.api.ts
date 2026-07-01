import { server } from "../base.server";


const ProductQuoteAPI = {
    createProductQuote: (params) => server.post(`/api/v1/quotes`, params),
    listProductQuote: (params) => server.get(`/api/v1/quotes`, params),
    detailProductQuote: (id, params?: any) => server.get(`/api/v1/quotes/${id}`, params),
    updateProductQuote: (id, params) => server.put(`/api/v1/quotes/${id}`, params),
    updateProductQuoteStatus: (id, params) => server.put(`/api/v1/quotes/${id}/status`, params),
    duplicateProductQuote: (id, params?: any) => server.post(`/api/v1/quotes/${id}/copy`, params),
    deleteProductQuote: (id, params?: any) => server.delete(`/api/v1/quotes/${id}`, params),
    approveProductQuote: (params) => server.put(`/api/v1/quotes/approval`, params),

    uploadDocumentsQuote: (id, param) => server.multipartPost(`/api/v1/quotes/${id}/documents`, param),
    updateNameDocumentsQuote: (id, id_file, param) => server.put(`/api/v1/quotes/${id}/attachments/${id_file}`, param),
    deleteFileDocumentsQuote: (id, docId) => server.delete(`/api/v1/quotes/${id}/documents/${docId}`),
    uploadAtachmentQuote: (id, param) => server.multipartPost(`/api/v1/quotes/${id}/attachments`, param),
    deleteAtachmentQuote: (id, attId) => server.delete(`/api/v1/quotes/${id}/attachments/${attId}`),
}
export { ProductQuoteAPI };

