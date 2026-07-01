import { server } from "../base.server";

const BankAccountAPI = {
    listBankAccount: (params) => server.get('/api/v1/bank-accounts', params),
    detailBankAccount: (id) => server.get('/api/v1/bank-accounts/' + id),
    updateBankAccount: (id, param?: any) => server.put(`/api/v1/bank-accounts/${id}`, param),
    createBankAccount: (param) => server.post('/api/v1/bank-accounts', param),
    deleteBankAccount: (id) => server.delete('/api/v1/bank-accounts/' + id),

    listBankAccountByVendor: (vendorId) => server.get(`/api/v1/vendors/${vendorId}/bank-accounts`),
}

export { BankAccountAPI };

