import { server } from "../base.server";

const PaymentsAPI = {
    //payment method
    listPaymentMethod: (params: any) => server.get('/api/v1/payment-methods', params),
    deletePaymentMethod: (id: (number | string | undefined)[]) => server.delete('/api/v1/payment-methods/' + id),
    createPaymentMethod: (params: any) => server.post('/api/v1/payment-methods', params),
    updatePaymentMethod: (id, param: any) => server.put(`/api/v1/payment-methods/${id}`, param),

    //account type
    listAccountType: (params: any) => server.get('/api/v1/moneyaccount-types', params),
    deleteAccountType: (id: (number | string | undefined)[]) => server.delete('/api/v1/moneyaccount-types/' + id),
    createAccountType: (params: any) => server.post('/api/v1/moneyaccount-types', params),
    updateAccountType: (id, param: any) => server.put(`/api/v1/moneyaccount-types/${id}`, param),

    //list account 
    listAccounts: (params: any) => server.get('/api/v1/moneyaccounts', params),
    deleteListAccount: (id: (number | string | undefined)[]) => server.delete('/api/v1/moneyaccounts/' + id),
    createListAccount: (params: any) => server.post('/api/v1/moneyaccounts', params),
    updateListAccount: (id, param: any) => server.put(`/api/v1/moneyaccounts/${id}`, param),
    detailAccount: (id) => server.get(`/api/v1/moneyaccounts/${id}`)
}
export { PaymentsAPI };

