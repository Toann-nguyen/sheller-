import { BankAccountModel } from "../../../models/bank-account-model";
import { server } from "../base.server";

const AddvanceSettingAPI = {
    //shipping status code exchange
    listTrackingCodeStatus: (params?: any) => server.get("/api/v1/transport-tracking-statuses", params),
    updateTrackingCode: (params?: any) => server.put("/api/v1/transport-tracking-statuses", params),

    // geographyy code conversion list
    addProvinceGSOCodeConersionList: (params: any) => server.post(`/api/v1/provinces/import-province-list`, params),
    addDistrictGSOCodeConersionList: (params: any) => server.post(`/api/v1/districts/import-district-list`, params),
    addWardGSOCodeConersionList: (params: any) => server.post(`/api/v1/wards/import-ward-list`, params),
    listProvinceCodeConvert: (params?: any) => server.get('/api/v1/provinces-shipvendors', params),
    listDistrictCodeConvert: (province_gso_id: string, params?: any) => server.get('/api/v1/districts-shipvendors?province_gso_id=' + province_gso_id, params),
    listWardCodeConvert: (district_gso_id: string, params?: any) => server.get('/api/v1/wards-shipvendors?district_gso_id=' + district_gso_id, params),

    // config lead level sets
    createLevelSet: (params: any) => server.post(`/api/v1/lead-level-groups`, params),
    getListLevelSet: (params: any) => server.get(`/api/v1/lead-level-groups`, params),
    getDetailLevelSet: (id: any, params?: any) => server.get(`/api/v1/lead-level-groups/${id}`, params),
    updateLevelSet: (id: any, params: any) => server.put(`/api/v1/lead-level-groups/${id}`, params),

    // lead level 
    createLeadLevelStatus: (params: any) => server.post(`/api/v1/lead-levels`, params),
    getLeadLevelStatus: (params?: any) => server.get(`/api/v1/lead-levels`, params),
    getDetailLeadLevelStatus: (id: any, params?: any) => server.get(`/api/v1/lead-levels/${id}`, params),
    updateLeadLevelStatus: (id: any, params: any) => server.put(`/api/v1/lead-levels/${id}`, params),

    // template contract
    createTemplateContract: (params: any) => server.post(`/api/v1/contract-templates`, params),
    getTemplateContractSList: (params: any) => server.get(`/api/v1/contract-templates`, params),
    updateTemplateContract: (id: any, params: any) => server.put(`/api/v1/contract-templates/${id}`, params),
    deleteTemplateContract: (id: any) => server.delete(`/api/v1/contract-templates/${id}`),

    // Phê duyệt đơn hàng
    postApproveOrder: (params: any) => server.post(`/api/v1/configuration/sales/order-approvals`, params),
    getApproveOrder: () => server.get(`/api/v1/configuration/sales/order-approvals`),

    //  notification template
    getNotificationTemplate: (param?: any) => server.get('/api/v1/notification-templates', param),
    getNotificationTemplateDetail: (id) => server.get(`/api/v1/notification-templates/${id}`),
    createNotificationTemplate: (params?: any) => server.post(`/api/v1/notification-templates`, params),
    updateNotificationTemplate: (id, params) => server.put(`/api/v1/notification-templates/${id}`, params),
    deleteNotificationTemplate: (id) => server.delete(`/api/v1/notification-templates/${id}`),

    // config notification 
    getListNotifcationEvent: (params?: any) => server.get('/api/v1/notification-events', params),
    getNotificationDataEvent: (params?: any) => server.get('/api/v1/notification-data-events', params),
    createDataEvent: (params?: any) => server.post('/api/v1/notification-data-events', params),
    updateDataEvent: (id, params) => server.put(`/api/v1/notification-data-events/${id}`, params),
    deleteDataEvent: (id, params?: any) => server.delete(`/api/v1/notification-data-events/${id}`, params),
    // config notification 
    getListMessageTemmplate: (params?: any) => server.get('/api/v1/sms-example', params),
    getMessageTemplateDetail: (params?: any) => server.get('/api/v1/sms-example', params),
    createMessageTemplate: (params?: any) => server.post('/api/v1/sms-example', params),
    updateMessageTemplate: (id, params) => server.put(`/api/v1/sms-example/${id}`, params),
    deleteMessageTemplate: (id, params?: any) => server.delete(`/api/v1/sms-example/${id}`, params),

    // phe duyet role
    postApproveRole: (params: any) => server.post(`/api/v1/configuration/global/approvers`, params),
    getApproveRole: () => server.get(`/api/v1/configurations?code=global.approvers`),
    // template email
    getTemplateEmail: (params?: any) => server.get('/api/v1/email-templates', params),
    createTemplateEmail: (params) => server.post('/api/v1/email-templates', params),
    deleteTemplateEmail: (id: number) => server.delete('/api/v1/email-templates/' + id),
    updateTemplateEmail: (id, params) => server.put('/api/v1/email-templates/' + id, params),
    sendEmailContact: (param: any) => server.post('/api/v1/email-templates/send', param),
    emailVariable: (param: any) => server.get('/api/v1/email-value-defaults', param),
    replaceEmailTemplate: ( params: any) => server.post('/api/v1/email-templates/replace-email', params),

    // bank account
    getListBankAccount: (params?: any) => server.get('/api/v1/bank-accounts', params),
    createBankAccount: (params: BankAccountModel) => server.post('/api/v1/bank-accounts', params),
    getDetailBankAccount: (id: number | string) => server.get(`/api/v1/bank-accounts/${id}`),
    updateBankAccount: (id: number | string, params: BankAccountModel) => server.put(`/api/v1/bank-accounts/${id}`, params),
    deleteBankAccount: (id: number | string) => server.delete(`/api/v1/bank-accounts/${id}`),

    //General Setting API
    getLegalRepresentative: () => server.get(`/api/v1/configurations?code=global.legal-representative`),
    updateLegalRepresentative: (params: any) => server.put(`/api/v1/configurations/global.legal-representative`, params),
}

export { AddvanceSettingAPI };

