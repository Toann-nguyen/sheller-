import { AddressModel, TaxAddressModel } from "../../../models";
import { server } from "../base.server";


const CustomerAPI = {
    //relationship contact 
    listRelationship: (lead_id) => server.get(`/api/v1/customers/${lead_id}/relations`),
    createRelationship: (lead_id, param) => server.post(`/api/v1/customers/${lead_id}/relations`, param),
    deleteRelationship: (lead_id, id) => server.delete(`/api/v1/customers/${lead_id}/relations/${id}`),
    updateRelationship: (lead_id, id, param) => server.put(`/api/v1/customers/${lead_id}/relations/${id}`, param),

    // addressBook
    createAddress: (param: AddressModel) => server.post('/api/v1/addresses', param),
    listAddress: (param) => server.get('/api/v1/addresses', param),
    deleteAddress: (id) => server.delete('/api/v1/addresses/' + id),
    updateAddress: (param: AddressModel) => server.put('/api/v1/addresses/' + param.id, param),

    createTaxAddress: (param: TaxAddressModel) => server.post('/api/v1/tax-addresses', param),
    updateTaxAddress: (param: TaxAddressModel) => server.put('/api/v1/tax-addresses/' + param.id, param),
    listTaxAddress: (param) => server.get('/api/v1/tax-addresses', param),

    //job
    listJob: (lead_id) => server.get(`/api/v1/customers/${lead_id}/jobs`),
    createJob: (lead_id, param) => server.post(`/api/v1/customers/${lead_id}/jobs`, param),
    deleteJob: (lead_id, id) => server.delete(`/api/v1/customers/${lead_id}/jobs/${id}`),
    updateJob: (lead_id, id, param) => server.put(`/api/v1/customers/${lead_id}/jobs/${id}`, param),
    //filter 
    listFilterDynamicVariable: (param?: any) => server.get('/api/v1/customers/filters', param),


    listCustomer: (params) => server.get('/api/v1/customers', params),
    listCustomerSync: (params, option: any ) => server.getSync('/api/v1/customers', params, option),
    detailCustomer: (id) => server.get('/api/v1/customers/' + id),
    createCustomer: (params) => server.post('/api/v1/customers', params),
    updateCustomer: (id, params) => server.put('/api/v1/customers/' + id, params),
    listHistoryCall: (param) => server.get('/api/v1/cares', param),
    createBookingsTest: (param) => server.post('/api/v1/bookingtests', param),
    assignOneCustomer: (param) => server.post('/api/v1/customers/assign-one', param),
    revokeCustomer: (param) => server.post('/api/v1/customers/revoke', param),
    revokeAssignCustomer: (param) => server.post('/api/v1/customers/revoke-assign', param),
    assignBatchCustomer: (param) => server.post('/api/v1/customers/assign-batch', param),
    historyAssign: (customer_id) => server.get(`/api/v1/customers/${customer_id}/assign-histories`),
    historyRevoke: (customer_id) => server.get(`/api/v1/customers/${customer_id}/revoke-histories`),

    // customer group                           
    createCustomerGroup: (params) => server.post('/api/v1/customer-groups', params),
    getCustomerGroupList: (param) => server.get('/api/v1/customer-groups', param),
    getCustomerGroupDetail: (id) => server.get(`/api/v1/customer-groups/${id}`),
    updateCustomerGroup: (id, params) => server.put(`/api/v1/customer-groups/${id}`, params),
    deleteCustomerGroup: (id) => server.delete(`/api/v1/customer-groups/${id}`),

    // update loevel contact
    updateLevelCustomer: (id: any, param?: any) => server.put(`/api/v1/customers/${id}/levels`, param),

    // tracker 
    listTrackerOfCustomer: (id: any, param?: any) => server.get(`/api/v1/customers/${id}/trackers`, param),
    asignTrackerToCustomer: (id: any, param?: any) => server.post(`/api/v1/customers/${id}/trackers`, param),
    resetTrackerSet: (id: any, param?: any) => server.put(`/api/v1/customers/${id}/trackers/reset`, param),
    pasuseTracker: (id: any, param?: any) => server.put(`/api/v1/customers/${id}/trackers/pause`, param),
    continueTracker: (id: any, param?: any) => server.put(`/api/v1/customers/${id}/trackers/continue`, param),
    stopTracker: (id: any, param?: any) => server.put(`/api/v1/customers/${id}/trackers/stop`, param),
    replaceTracker: (id: any, param?: any) => server.put(`/api/v1/customers/${id}/trackers/change`, param),

    //note
    listNote: (param: any, id: number) => server.get(`/api/v1/customers/${id}/notes`, param),

    //Update tracker default for user
    updateUserConfigs: (param) => server.put(`/api/v1/customers/${param.id}/user-configs`, param),
}
export { CustomerAPI };

