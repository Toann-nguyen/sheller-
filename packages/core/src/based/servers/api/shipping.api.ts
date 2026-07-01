import { server } from "../base.server";

const ShippingAPI = {
    // shipping overview
    forcontrolSituationOverView: (params: any) => server.get('/api/v1/ship-vendor-overviews/revenue', params),
    shipVendorRenevueOverview: (params: any) => server.get('/api/v1/ship-vendor-overviews/list-ship-vendors', params),
    listShipVendorOverview: (params: any) => server.get('/api/v1/ship-vendor-overviews', params),
    listTotalBillOfLadingWithTrackingStatus: (params: any) => server.get('/api/v1/ship-vendor-overviews/total-tracking-status', params),

    // shipping quoting
    listShippingQuote: (params: any) => server.get('/api/v1/packages', params),
    createShippingQuote: (params: any) => server.post('/api/v1/transport-est-fees', params),
    updateShippingQuote: (id, param: any) => server.put(`/api/v1/transport-est-fees/${id}`, param),// fecth api

    //shipping transport proccess
    listShippingProcess: (params: any) => server.get('/api/v1/transports', params),
    updateTrackingCode: (params: any) => server.post('/api/v1/transports/tracking-code', params),
    updateTransportStatus: (id, params: any) => server.put(`/api/v1/transports/${id}`, params),
    updateTransportFee: (id, params: any) => server.put(`/api/v1/transports/tracking-fee/${id}`, params),
    updateTransportShipVendor: (id, params: any) => server.put(`/api/v1/transports/tracking-ship-vendor/${id}`, params),
    cancelPackageIsTracking: (id, params?: any) => server.post(`/api/v1/transports/${id}/cancel`, params),

    listShipping: (params: any) => server.get('/api/v1/ship-vendors', params),
    deleteShipping: (id: (number | string | undefined)[]) => server.delete('/api/v1/ship-vendors/' + id),
    createShippingPartner: (params: any) => server.post('/api/v1/ship-vendors', params),
    updateShippingPartner: (id, param: any) => server.put(`/api/v1/ship-vendors/${id}`, param),// fecth api

    // ship vendor account
    listShipVendorAccount: (params: any) => server.get('/api/v1/shipvendor-accounts', params),
    createShipVendorAccount: (params: any) => server.post('/api/v1/shipvendor-accounts', params),
    updateShipVendorAccount: (id, param: any) => server.put(`/api/v1/shipvendor-accounts/${id}`, param),// fecth api
    detailShippingAccount: (id) => server.get(`/api/v1/shipvendor-accounts/${id}`),

    // code and fee forControl
    listControlBills: (params: any) => server.get('/api/v1/transportforcontrol-lists', params),
    createControlBillDraft: (params: any) => server.post('/api/v1/transportforcontrol-lists', params),
    detailControlBill: (id) => server.get(`/api/v1/transportforcontrol-lists/${id}`),
    updateForControlBill: (id, param: any) => server.put(`/api/v1/transportforcontrol-lists/${id}`, param),
    cancleForControlBill: (id, param: any) => server.post(`/api/v1/transportforcontrol-lists/${id}/cancel`, param),
    deleteForControlBIll: (id) => server.delete(`/api/v1/transportforcontrol-lists/${id}`),
    uploadDocuments: (id, param) => server.multipartPost(`/api/v1/transportforcontrol-lists/${id}/documents`, param),
    updateNameDocuments: (id, id_file, param) => server.put(`/api/v1/transportforcontrol-lists/${id}/documents/${id_file}`, param),
    deleteFileDocuments: (id, param) => server.delete(`/api/v1/transportforcontrol-lists/${id}/documents/?ids=${param}`),
    listControlBillById: (params) => server.get('/api/v1/transportforcontrol/find-by-order', params),

    // setup_shipping_fee
    listShippingFee: (params: any) => server.get('/api/v1/ship-vendor-rules', params),
    deleteShippingFee: (id: (number | string | undefined)[]) => server.delete('/api/v1/ship-vendor-rules/' + id),
    createShippingFee: (params: any) => server.post('/api/v1/ship-vendor-rules', params),
    updateShippingFee: (id, param: any) => server.put(`/api/v1/ship-vendor-rules/${id}`, param),// fecth api
    detailShippingFee: (id) => server.get(`/api/v1/ship-vendor-rules/${id}`),// fecth api

    // shipppng shedule
    listShippingSchedule: (params?: any) => server.get("/api/v1/transport-schedules", params),
    detailShipingShedule: (id: any, params?: any) => server.get(`/api/v1/transport-schedules/${id}`, params),
    cancelShippingSchedule: (id: any, params?: any) => server.post(`/api/v1/transport-schedules/${id}/cancel`, params),
    retryCallShippingSchedule: (id: any, params?: any) => server.post(`/api/v1/transport-schedules/${id}/retry`, params),

    //find order by packages
    listTransportFeeByOrder: (id?: any) => server.get(`/api/v1/transport-est-fees/find-order-by-package?order_id=${id}`)
}
export { ShippingAPI };

