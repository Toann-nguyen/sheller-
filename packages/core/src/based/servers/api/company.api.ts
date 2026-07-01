import { server } from "../base.server";

const CompanyAPI = {
    getCompany: (param) => server.get('/api/v1/companies', param),
    postCompany: (param) => server.post('/api/v1/companies', param),
    detailCompany: (id: number) => server.get('/api/v1/companies/' + id),
    updateCompany: (id: number, param) => server.put('/api/v1/companies/' + id, param),
    deleteCompany: (id: number) => server.delete('/api/v1/companies/' + id),

    getCompanyDetailOrders: (param) => server.get('/api/v1/orders/by-buyer', param), //{object_type, object_id}
    getCompanyDetailBankAccounts: (idCompany) => server.get(`/api/v1/companies/${idCompany}/bank-accounts`),
    // getCompanyDetailContactPoints: ({object_id, ...param}) => server.get(`/api/v1/companies/${object_id}/contact-points`),
    getCompanyDetailContactPoints: ({ object_id, ...param }) => server.get(`/api/v1/companies/${object_id}/contact-points`, param),
    getCompanyDetailTransaction: (param) => server.get(`/api/v1/bills/by-buyer`, param),
    getCompanyDetailSumaryDetail: (idCompany) => server.get(`/api/v1/companies/${idCompany}/sumary`),

    // bank account company
    getListBankAccount: (id: number) => server.get(`/api/v1/companies/${id}/bank-accounts`),
    createBankAccount: (params) => server.post(`/api/v1/bank-accounts`, params),
    getBankAccount: (id: number) => server.get(`/api/v1/bank-accounts/${id}`),
    updateBankAccount: (id: number, params) => server.put(`/api/v1/bank-accounts/${id}`, params),
    deleteBankAccount: (id: number) => server.delete(`/api/v1/bank-accounts/${id}`),

    //company define
    getListCompanyDefine: (param) => server.get('/api/v1/company-definies', param),

    //update industry
    updateIndustry: (id: number, param) => server.put(`/api/v1/companies/${id}/industry`, param),

    //debt company
    getDebtCompany: (id: number) => server.get(`/api/v1/orders/debt/${id}/company`),

    //contract in company detail
    getCompanyDetailContracts: (param) => server.get(`/api/v1/companies/${param.object_id}/contracts`, param),
    getCompanyDetailContractsByContactPoint: (idCompany, param) => server.get(`/api/v1/companies/${idCompany}/contracts`, param),
    createCompanyDetailContract: (idCompany, idContract, param) => server.post(`/api/v1/companies/${idCompany}/contracts/${idContract}`, param),
    deleteCompanyDetailContract: (idCompany, idContract) => server.delete(`/api/v1/companies/${idCompany}/contracts/${idContract}`),

    //quote price in company detail
    getCompanyDetailQuotePrice: (param) => server.get(`/api/v1/companies/${param.object_id}/quotes`, param),
    getCompanyDetailQuotePriceByContactPoint: (idCompany, param) => server.get(`/api/v1/companies/${idCompany}/quotes`, param),
    createCompanyDetailQuotePrice: (idCompany, idContract, param) => server.post(`/api/v1/companies/${idCompany}/quotes/${idContract}`, param),
    deleteCompanyDetailQuotePrice: (idCompany, idContract) => server.delete(`/api/v1/companies/${idCompany}/quotes/${idContract}`),
};
export { CompanyAPI };

