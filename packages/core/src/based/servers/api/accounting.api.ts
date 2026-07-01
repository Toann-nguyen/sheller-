import { server } from "../base.server";


const AccountingAPI = {
    // Category
    listCategories: (params: any) => server.get('/api/v1/bills/categories', params),
    createCategories: (params: any) => server.post('/api/v1/bills/categories', params),
    updateCategories: (id, params) => server.put(`/api/v1/bills/categories/${id}`, params),
    detailCategory: (id) => server.get(`/api/v1/bills/categories/${id}`),
    deleteCategory: (id) => server.delete(`/api/v1/bills/categories/${id}`),

    // receipt bill
    listBills: (params: any) => server.get('/api/v1/bills', params),
    updateBills: (id, params: any) => server.put(`/api/v1/bills/${id}`, params),
    confirmBill: (id, params: any) => server.put(`/api/v1/bills/${id}/confirm`, params),
    detailBill: (id: any) => server.get('/api/v1/bills/' + id),
    createNewBill: (params: any) => server.post('/api/v1/bills', params),

    //temp receipt bill 
    listTempBill: (params: any) => server.get('/api/v1/income-tmp', params),
    createTempBill: (params: any) => server.post('/api/v1/income-tmp', params),
    cancelTempBill: (params: any) => server.patch('/api/v1/income-tmp/cancel', params),
    updateTempBill: (id, params: any) => server.put(`/api/v1/income-tmp/${id}`, params),
    updateTempBillReceiver: (id, params: any) => server.put(`/api/v1/income-tmp/${id}/update-receiver`, params),
    detailTempBill: (id) => server.get(`/api/v1/income-tmp/${id}`),

    //income plan
    listIncomePlan: (params: any) => server.get('/api/v1/income-plans', params),
    updateIncomePlan: (id, params: any) => server.put(`/api/v1/income-plans/${id}`, params),
    confirmIncomeplan: (id, params: any) => server.put(`/api/v1/income-plans/${id}/confirm`, params),
    detailIcomeplan: (id: any) => server.get('/api/v1/income-plans/' + id),
    createNewIncomeplan: (params: any) => server.post('/api/v1/income-plans', params),
    onCancelIncomeplan: (params: any) => server.patch('/api/v1/income-plans/cancel', params),
    addMutipleInomeplan: (params: any) => server.post('/api/v1/income-plans/multiple', params),
    getSusgestionAllocationPlan: (id: any, param: any) => server.post('/api/v1/income-plans/' + id + '/fee-suggest', param),

    // expenditure bill
    listExpenseSheets: (params: any) => server.get('/api/v1/expense-sheets', params),
    createExpenseSheet: (params: any) => server.post('/api/v1/expense-sheets', params),
    updateExpenseSheet: (id, params: any) => server.put(`/api/v1/expense-sheets/${id}`, params),
    detailExpenseSheet: (id) => server.get(`/api/v1/expense-sheets/${id}`),
    updateMoneyAllocation: (id, params: any) => server.put(`/api/v1/expense-sheets/${id}/allocation`, params),

    //temp expenditure bill 
    listTempExpenseSheet: (params: any) => server.get('/api/v1/expense-sheet-tmps', params),
    createTempExpenseSheet: (params: any) => server.post('/api/v1/expense-sheet-tmps', params),
    updateTempExpenseSheet: (id, params: any) => server.put(`/api/v1/expense-sheet-tmps/${id}`, params),
    detailTempExpenseSheet: (id) => server.get(`/api/v1/expense-sheet-tmps/${id}`),

    //spending plan
    listExpensePlan: (params: any) => server.get('/api/v1/expense-plans', params),
    updateExpensePlan: (id, params: any) => server.put(`/api/v1/expense-plans/${id}`, params),
    confirmExpensePlan: (id, params: any) => server.put(`/api/v1/expense-plans/${id}/confirm`, params),
    detailExpensePlan: (id: any) => server.get('/api/v1/expense-plans/' + id),
    createNewExpensePlan: (params: any) => server.post('/api/v1/expense-plans', params),
    onCancelExpensePlan: (params: any) => server.patch('/api/v1/expense-plans/cancel', params),

    // payment order 
    listPaymentOrder: (params: any) => server.get('/api/v1/payment-requests', params),
    updatePaymentOrder: (id, params: any) => server.put(`/api/v1/payment-requests/${id}`, params),
    confirmPaymentOrder: (id, params: any) => server.put(`/api/v1/payment-requests/${id}/confirm`, params),
    detailPaymentOrder: (id: any) => server.get('/api/v1/payment-requests/' + id),
    createNewPaymentOrder: (params: any) => server.post('/api/v1/payment-requests', params),
    onCancelPaymentOrder: (id: number, params?: any) => server.put(`/api/v1/payment-requests/${id}/cancel`, params),
    approvePaymentOrder: (id: number, params?: any) => server.put(`/api/v1/payment-requests/${id}/approve`, params),
    resendPaymentRequest: (id: number, params?: any) => server.put(`/api/v1/payment-requests/${id}/approval-request`, params),
    uploadDocumentsPaymentOrder: (id, param) => server.multipartPost(`/api/v1/payment-requests/${id}/documents`, param),
    updateNameDocumentsPaymentOrder: (id, id_file, param) => server.put(`/api/v1/payment-requests/${id}/documents/${id_file}`, param),
    deleteFileDocumentsPaymentOrder: (id, param) => server.delete(`/api/v1/payment-requests/${id}/documents/?ids=${param}`),

    //transfer money
    listTransferMoney: (params: any) => server.get('/api/v1/money-transfers', params),
    createTransferMoney: (params: any) => server.post('/api/v1/money-transfers', params),
    updateTransferMoney: (id, params: any) => server.put(`/api/v1/money-transfers/${id}`, params),
    detailTransferMoney: (id: any) => server.get('/api/v1/money-transfers/' + id),

    //refund deposit
    getAllRefundDeposit: (params: any) => server.get('/api/v1/deposits/list-order', params),
    cancelDepoitById: (id: any) => server.post(`/api/v1/deposits/${id}/cancel-deposit`, {}),

    //advance refund money
    listAdvanceRefundMoney: (params: any) => server.get('/api/v1/advances', params),
    createAdvanceRefundMoney: (params: any) => server.post('/api/v1/advances', params),
    getBankAccountUser: (id: any) => server.get(`/api/v1/users/${id}/bank-accounts`),
    getBankAccountVendor: (id: any) => server.get(`/api/v1/vendors/${id}/bank-accounts`),
    createBankAccount: (params) => server.post(`/api/v1/bank-accounts`, params),
    approveAdvanceRefundMoney: (id: any, params: any) => server.put(`/api/v1/advances/${id}/approve`, params),
    cancalAdvanceRefundMoney: (id: any, params: any) => server.put(`/api/v1/advances/${id}/cancel`, params),
    approvalsRequestAdvanceRefundMoney: (id: any, params: any) => server.put(`/api/v1/advances/${id}/approval-request`, params),
    updateAdvanceRefundMoney: (id, params: any) => server.put(`/api/v1/advances/${id}`, params),
    detailAdvanceRefundMoney: (id: any) => server.get('/api/v1/advances/' + id),
    createRefundMoney: (id:any, params: any) => server.post(`/api/v1/advances/${id}/return`, params),
    
    uploadDocumentsFileAđvanceBill: (id, param) => server.multipartPost(`/api/v1/advances/${id}/documents`, param),
    updateNameDocumentsFileAđvanceBill: (id, id_file, param) => server.put(`/api/v1/advances/${id}/documents/${id_file}`, param),
    deleteFileDocumentsFileAđvanceBill: (id, docId) => server.delete(`/api/v1/advances/${id}/documents/${docId}`),

}
export { AccountingAPI };

