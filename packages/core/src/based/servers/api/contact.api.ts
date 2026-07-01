import { AddressModel } from "../../../models/address-model";
import { TaxAddressModel } from "../../../models/tax-address-model";
import { server } from "../base.server";
import { ICare, ICheckChangeLevel, ListFilterParam } from "../params/contact.param";
import { IParamSource } from "../params/source_param";


const ContactAPI = {
    listContact: (params: ListFilterParam) => server.get('/api/v1/leads', params),
    listContactSync: (params: ListFilterParam, option: any) => server.getSync('/api/v1/leads', params, option),
    detailContact: (id: string) => server.get('/api/v1/leads/' + id),
    updateContact: (id: number, param) => server.put('/api/v1/leads/' + id, param),
    listStatusContact: (param) => server.get('/api/v1/lead-level-groups', param),
    historyLevelContact: (lead_id, sku) => server.get(`/api/v1/leads/${lead_id}/levels/${sku}`),
    createContact: (param) => server.post('/api/v1/leads/lightly-create', param),
    createContactFull: (param) => server.post('/api/v1/leads', param),
    historyAssign: (lead_id) => server.get(`/api/v1/leads/${lead_id}/assign-histories`),
    historyRevoke: (lead_id) => server.get(`/api/v1/leads/${lead_id}/revoke-histories`),
    convertContactToCustomer: (id, param) => server.post(`/api/v1/leads/${id}/convert-to-customer`, param),

    importContact: (param) => server.multipartPost('/api/v1/leads/import', param),
    fieldImportContact: () => server.get('/api/v1/leads/mapping-fields'),
    listFilterDynamicVariable: (param?: any) => server.get('/api/v1/leads/filters', param),

    //lead source
    listLeadSource: (param?: any) => server.get('/api/v1/leads/sources', param),
    addLeadSource: (param) => server.post('/api/v1/leads/sources', param),

    // maerketer
    getMarketer: (params) => server.get('/api/v1/leads/marketers', params),

    care: (param: any) => server.post('/api/v1/cares', param),
    updateCare: (id, param: ICare) => server.put('/api/v1/cares/' + id, param),
    typesCustomer: () => server.get('/api/v1/customer-groups'),
    listHistoryCall: (param) => server.get('/api/v1/cares', param),
    historyCall: (id, care_for_type) => server.get(`/api/v1/cares/${id}/latest?care_type=1&care_for_type=${care_for_type}`),
    bookingsTest: (param) => server.get('/api/v1/bookingtests', param),
    bookingsTestLead: (id) => server.get('/api/v1/bookingtests/lead/' + id),
    createBookingsTest: (param) => server.post('/api/v1/bookingtests', param),
    updateLevelContact: (param) => server.post('/lead-care/update-lead', param),
    createAddress: (param: AddressModel) => server.post('/api/v1/addresses', param),
    listAddress: (param) => server.get('/api/v1/addresses', param),
    listAddressLead: (lead_id) => server.get(`/api/v1/addresses?lead_id=${lead_id}`),
    deleteAddress: (id) => server.delete('/api/v1/addresses/' + id),
    updateAddress: (param: AddressModel) => server.put('/api/v1/addresses/' + param.id, param),
    createTaxAddress: (param: TaxAddressModel) => server.post('/api/v1/tax-addresses', param),
    updateTaxAddress: (param: TaxAddressModel) => server.put('/api/v1/tax-addresses/' + param.id, param),
    deleteTaxAddress: (id) => server.delete('/api/v1/tax-addresses/' + id),
    listTaxAddress: (param) => server.get('/api/v1/tax-addresses', param),
    listTaxAddressLeadID: (id) => server.get('/api/v1/tax-addresses/lead_id=' + id),
    getWishlist: (params) => server.get('/api/v1/wishlists', params),
    addWishlist: (param: { lead_id?: string, product_id: string, customer_id?: string }) => server.post('/api/v1/wishlists', param),
    removeWishlist: (param: { lead_id?: string, product_id: string, customer_id?: string }) => server.deleteBodyParam('/api/v1/wishlists', param),
    getInfoUpdateLevelContact: (lead_id: number) => server.get(`/api/v1/leads/${lead_id}/order-info`),
    assignOneContact: (param) => server.post('/api/v1/leads/assign-one', param),
    assignBatchContact: (param) => server.post('/api/v1/leads/assign-batch', param),
    revokeContact: (param) => server.post('/api/v1/leads/revoke', param),
    revokeAssignContact: (param) => server.post('/api/v1/leads/revoke-assign', param),
    checkChangeLevel: (param: ICheckChangeLevel) => server.post('/api/v1/leads/check-level-change', param),

    // update loevel contact
    updateLevelContactV2: (id: any, param?: any) => server.put(`/api/v1/leads/${id}/levels`, param),

    listSource: () => server.get('/api/v1/leads/sources'),
    createSource: (param: IParamSource) => server.post('/api/v1/leads/sources', param),

    // loc trung contact 
    listDuplicationContact: (param: any) => server.get('/api/v1/leads/import-histories', param),
    handleData: (id, params?: any) => server.post(`/api/v1/leads/import-histories/${id}/handle-duplication`, params),
    retrySorting: (id, params?: any) => server.post(`/api/v1/leads/import-histories/${id}/retry`, params),

    // gap mat truc tiep
    listApproveCareOfflineContact: (param: any) => server.get('/api/v1/care-verifications', param),
    postApproveCareOffline: (id, params?: any) => server.put(`/api/v1/care-verifications/${id}`, params),
    listCareOffline: (param: any) => server.get('/api/v1/meetup-verifications', param),
    editCareOffline: (id, params?: any) => server.put(`/api/v1/meetup-verifications/${id}`, params),

    //meetup
    createMeetup: (param: any) => server.post('/api/v1/meetup-plans', param),
    planMeetup: (param: any) => server.post('/api/v1/meetup-plans/render-calendar', param),
    getMeetupPlan: (param?: any) => server.get('/api/v1/meetups', param),
    getMeetupDetail: (id: number) => server.get('/api/v1/meetups/' + id),
    postAddressMeetup: (params: any) => server.post('/api/v1/meetup-address', params),
    editMeetup: (id, param?: any) => server.put(`/api/v1/meetups/${id}`, param),
    listAddressMeetup: (param?: any) => server.get(`/api/v1/meetup-address/meeting-address`, param),
    listAddressRestaurent: (param?: any) => server.get('/api/v1/meetup-address/restaurent_coffees', param),
    detailAddressMeetup: (id, auth) => server.get(`/api/v1/meetup-address/meeting-address-detail/${id}/type/${auth}`),
    detailAddressRestaurent: (id: any) => server.get('/api/v1/meetup-address/restaurent_coffees-detail/' + id),
    updateAddressMeetup: (id: number, auth: any, params: any) => server.put(`/api/v1/meetup-address/meeting-address-update/${id}/type/${auth}`, params),
    updateAddressRestaurant: (id: number, params: any) => server.put("/api/v1/meetup-address/restaurent_coffees-update/" + id, params),
    updatMeetupCare: (param: any) => server.post('/api/v1/meetup-detail', param),
    updateTimeMeetup: (id: number, params: any) => server.put("/api/v1/meetups/update-time/" + id, params),

    // hop dong (contracts)
    getListContracts: (params?: any) => server.get('/api/v1/packing-lists', params),

    // tracker 
    listTrackerOfLead: (id: any, param?: any) => server.get(`/api/v1/leads/${id}/trackers`, param),
    asignTrackerTolead: (id: any, param?: any) => server.post(`/api/v1/leads/${id}/trackers`, param),
    resetTrackerSet: (id: any, param?: any) => server.put(`/api/v1/leads/${id}/trackers/reset`, param),
    pasuseTracker: (id: any, param?: any) => server.put(`/api/v1/leads/${id}/trackers/pause`, param),
    continueTracker: (id: any, param?: any) => server.put(`/api/v1/leads/${id}/trackers/continue`, param),
    stopTracker: (id: any, param?: any) => server.put(`/api/v1/leads/${id}/trackers/stop`, param),
    replaceTracker: (id: any, param?: any) => server.put(`/api/v1/leads/${id}/trackers/change`, param),

    // Nhà hàng, điểm hẹn
    listMeetupRestaurant: (param?: any) => server.get('/api/v1/meetup-address/restaurent_coffees', param),

    //relationship contact 
    listRelationship: (lead_id) => server.get(`/api/v1/leads/${lead_id}/relations`),
    createRelationship: (lead_id, param) => server.post(`/api/v1/leads/${lead_id}/relations`, param),
    deleteRelationship: (lead_id, id) => server.delete(`/api/v1/leads/${lead_id}/relations/${id}`),
    updateRelationship: (lead_id, id, param) => server.put(`/api/v1/leads/${lead_id}/relations/${id}`, param),

    //job
    listJob: (lead_id) => server.get(`/api/v1/leads/${lead_id}/jobs`),
    createJob: (lead_id, param) => server.post(`/api/v1/leads/${lead_id}/jobs`, param),
    deleteJob: (lead_id, id) => server.delete(`/api/v1/leads/${lead_id}/jobs/${id}`),
    updateJob: (lead_id, id, param) => server.put(`/api/v1/leads/${lead_id}/jobs/${id}`, param),
    //

    //note
    listNote: (param?: any, id?: number) => server.get(`/api/v1/leads/${id}/notes`, param),
    detailNote: (id: number) => server.get(`/api/v1/notes/${id}`),
    createNote: (param) => server.post(`/api/v1/notes`, param),
    updateNote: (id, param) => server.put(`/api/v1/notes/${id}`, param),
    deleteNote: (id) => server.delete(`/api/v1/notes/${id}`),

    //contact history
    listTimeLine: (param) => server.get(`/api/v1/cares/history-periods`, param),
    listHistoryV2: (param) => server.get(`/api/v1/caresV2`, param),

    //Update tracker default for user
    updateUserConfigs: (param) => server.put(`/api/v1/leads/${param.id}/user-configs`, param),
}
export { ContactAPI };

