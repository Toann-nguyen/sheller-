import { server } from "../base.server";

const WarehouseAPI = {
    getWarehouses: (params?: any) => server.get('/api/v1/warehouses', params),
    createWarehouses: (params: any) => server.post('/api/v1/warehouses', params),
    updateWarehouse: (id, params: any) => server.put(`/api/v1/warehouses/${id}`, params),
    getDetailWarehouses: (id) => server.get('/api/v1/warehouses/' + id),

    getInventoryImportLists: (params?: any) => server.get('/api/v1/inventory-import-lists', params),
    postinventoryImportLists: (param) => server.post('/api/v1/inventory-import-lists', param),
    getDetailInventoryImportLists: (id) => server.get(`/api/v1/inventory-import-lists/${id}?include=products`),
    updateDetailInventoryImportLists: (id, param) => server.put(`/api/v1/inventory-import-lists/${id}`, param),
    uploadDocuments: (id, param) => server.multipartPost(`/api/v1/inventory-import-lists/${id}/documents`, param),
    updateNameDocuments: (id, id_file, param) => server.put(`/api/v1/inventory-import-lists/${id}/documents/${id_file}`, param),
    deleteFileDocuments: (id, param) => server.delete(`/api/v1/inventory-import-lists/${id}/documents/?ids=${param}`),
    rejectImport: (id, param) => server.put(`/api/v1/inventory-import-lists/${id}`, param),

    getPurchaseOrderLists: (params?: any) => server.get('/api/v1/purchase-order-lists', params),
    getDetailPurchaseOrder: (id, params?: any) => server.get(`/api/v1/purchase-order-lists/${id}?include=products`, params),
    postPurchaseOrderLists: (param) => server.post('/api/v1/purchase-order-lists', param),
    updateDetailPurchaseOrderLists: (id, param?: any) => server.put(`/api/v1/purchase-order-lists/${id}`, param),

    rejectInventoryExportBill: (id, param?: any) => server.post(`/api/v1/export-lists/${id}/cancel`, param),
    getInventoryExportLists: (params?: any) => server.get('/api/v1/export-lists', params),
    postInventoryExportLists: (param) => server.post('/api/v1/export-lists', param),
    getDetailInventoryExportLists: (id) => server.get(`/api/v1/export-lists/${id}?include=items`),
    updateDetailInventoryExportLists: (id, param) => server.put(`/api/v1/export-lists/${id}`, param),
    getExportBillTransfer: (params?: any) => server.get('/api/v1/export-lists/transfer-reference', params),
    uploadDocumentsExport: (id, param) => server.multipartPost(`/api/v1/export-lists/${id}/documents`, param),
    updateNameDocumentsExport: (id, id_file, param) => server.put(`/api/v1/export-lists/${id}/documents/${id_file}`, param),
    deleteFileDocumentsExport: (id, param) => server.delete(`/api/v1/export-lists/${id}/documents/?ids=${param}`),

    getPositionInStoreOrWarehouse: (params?: any) => server.get('/api/v1/position-blocks', params),
    createPositionInStoreOrWarehouse: (params?: any) => server.post('/api/v1/position-blocks', params),
    updatePositionInStoreOrWarehouse: (id, params?: any) => server.put(`/api/v1/position-blocks/${id}`, params),
    deletePositionInStoreOrWarehouse: (id) => server.delete(`/api/v1/position-blocks/${id}`),

    getProductsQuantity: (product_ids: string, warehouse_ids: string) => server.get(`/api/v1/warehouse-quantities?product_ids=${product_ids}&warehouse_ids=${warehouse_ids}`),

    //  inventory api
    getInventorCheckingLists: (params?: any) => server.get('/api/v1/inventory-checking-lists', params),
    addInventoryBillDraft: (params?: any) => server.post('/api/v1/inventory-checking-lists', params),
    getDetailInventoryBill: (id?: any, param?: any) => server.get(`/api/v1/inventory-checking-lists/${id}?include=products`, param),
    updateDetailInventory: (id?: any, param?: any) => server.put(`/api/v1/inventory-checking-lists/${id}`, param),
    uploadDocumentsInventoryChecking: (id, param) => server.multipartPost(`/api/v1/inventory-checking-lists/${id}/documents`, param),
    updateNameDocumentsInventoryChecking: (id, id_file, param) => server.put(`/api/v1/inventory-checking-lists/${id}/documents/${id_file}`, param),
    deleteFileDocumentsInventoryChecking: (id, param) => server.delete(`/api/v1/inventory-checking-lists/${id}/documents/?ids=${param}`),

    // packing api
    getPackingLists: (params?: any) => server.get('/api/v1/packing-lists', params),
    createPackage: (params?: any) => server.post('/api/v1/packing-lists', params),
    getPackageDetail: (id, param) => server.get('/api/v1/packing-lists/' + id, param),
    updatePackage: (id, param) => server.put('/api/v1/packing-lists/' + id, param),
    uploadDocumentsPacking: (id, param) => server.multipartPost(`/api/v1/packing-lists/${id}/documents`, param),
    updateNameDocumentsPacking: (id, id_file, param) => server.put(`/api/v1/packing-lists/${id}/documents/${id_file}`, param),
    deleteFileDocumentsPacking: (id, param) => server.delete(`/api/v1/packing-lists/${id}/documents/?ids=${param}`),
    cancelPackage: (id) => server.put(`/api/v1/packing-lists/${id}/cancel`, {}),

    // package bill api
    getPackageLists: (params?: any) => server.get('/api/v1/packages', params),

    //create package
    createPackageBill: (params?: any) => server.post('/api/v1/packages', params),
    deletePackageBill: (id) => server.delete('/api/v1/packages/' + id),
    //template package
    getTemplatePackage: () => server.get('/api/v1/package-template'),

    // transfer bill api
    getTransferLists: (param) => server.get('/api/v1/stock-transfer-lists', param),
    addTransferBillDraft: (param: any) => server.post('/api/v1/stock-transfer-lists', param),
    getTransferBillDetail: (id) => server.get(`/api/v1/stock-transfer-lists/${id}?include=items`),
    updateTransferBill: (id: any, param: any) => server.put(`/api/v1/stock-transfer-lists/${id}`, param),
    rejectTransferBill: (id: any, param) => server.post(`/api/v1/stock-transfer-lists/${id}/cancel`, param),
    uploadDocumentsTransfer: (id, param) => server.multipartPost(`/api/v1/stock-transfer-lists/${id}/documents`, param),
    updateNameDocumentsTransfer: (id, id_file, param) => server.put(`/api/v1/stock-transfer-lists/${id}/documents/${id_file}`, param),
    deleteFileDocumentsTransfer: (id, param) => server.delete(`/api/v1/stock-transfer-lists/${id}/documents/?ids=${param}`),

    // approve request transfer
    postApproveReqTransfer: (params?: any) => server.post('/api/v1/stock-transfer-lists/approve', params),
    getApproveReqTransfer: (param?: any) => server.get('/api/v1/stock-transfer-lists', param),

    // mẫu đóng gói 
    getWarehousePackageTemplate: (params?: any) => server.get('/api/v1/package-template', params),
    getSamplePackageType: (param?: any) => server.get('/api/v1/package-specification', param),
    addTemplatePackage: (param?: any) => server.post('/api/v1/package-template', param),
    updateTemplateWarehousePackage: (id?: any, params?: any) => server.put(`/api/v1/package-template/${id}`, params),
    //mẫu kiện
    getConfigPackage: () => server.get('/api/v1/package-specification?include=package_materials'),

    // packing requirements 
    getPackingRequirements: (params?: any) => server.get('/api/v1/request-packing-lists', params),
    createPackReq: (params?: any) => server.post('/api/v1/request-packing-lists', params),
    getPackReqDetail: (id: any) => server.get('/api/v1/request-packing-lists/' + id + "?include=items"),

    //approve packing request
    postApprovePackReq: (params?: any) => server.post('/api/v1/request-packing-lists/approve', params),
    getApprovePackReq: (param?: any) => server.get('/api/v1/request-packing-lists', param),
    updatePackReq: (id?: any, params?: any) => server.put(`/api/v1/request-packing-lists/${id}`, params),
    rejectRequestPacking: (id?: any) => server.post(`/api/v1/request-packing-lists/${id}/cancel`, {}),

    //
    getProductInWarehouses: (params?: any) => server.get('/api/v1/warehouse-products', params),


    //rfid
    getTagRFID: (params?: any) => server.get('/api/v1/rfid-tags', params),
    getListAddRFID: (params?: any) => server.get('/api/v1/rfid-lists', params),

    createListAddRFID: (params?: any) => server.post('/api/v1/rfid-lists/', params),
    updateListAddRFID: (id: any, params?: any) => server.put(`/api/v1/rfid-lists/${id}`, params),
    cancelListRFID: (id: any) => server.post(`/api/v1/rfid-lists/${id}/cancel`, {}),


    createAllocationRFID: (params?: any) => server.post('/api/v1/rfid-allocations', params),
    updateAllocationRFID: (id: any, params?: any) => server.put(`/api/v1/rfid-allocations/${id}`, params),
    getAllocationRFID: (params?: any) => server.get('/api/v1/rfid-allocations', params),
    cancelAllocationRFID: (id?: number) => server.post(`/api/v1/rfid-allocations/${id}/cancel`, {}),

    createRevokeRFID: (params?: any) => server.post('/api/v1/rfid-revokes', params),
    getRevokeRFID: (params?: any) => server.get('/api/v1/rfid-revokes', params),
    updateRevokeRFID: (id: any, params?: any) => server.put(`/api/v1/rfid-revokes/${id}`, params),
    getTagRFIDWithAllocation: (params) => server.get('/api/v1/rfid-lists/info-rfid-lists', params),
    cancelRevokeRFID: (id?: number) => server.post(`/api/v1/rfid-revokes/${id}/cancel`, {}),

    getTemplateRFID: (params?: any) => server.get('/api/v1/rfid-patterns', params),
    createTemplateRFID: (params?: any) => server.post('/api/v1/rfid-patterns', params),
    updateTemplateRFID: (params?: any) => server.put('/api/v1/rfid-patterns/' + params.id, params),

    getDevicesRFID: (params?: any) => server.get('/api/v1/rfid-readers', params),
    createDeviceRFID: (params?: any) => server.post('/api/v1/rfid-readers', params),
    updateDeviceRFID: (id: any, params?: any) => server.put(`/api/v1/rfid-readers/${id}`, params),
    getDetailDeviceRFID: (id: any) => server.get('/api/v1/rfid-readers/' + id),
    
    getProductWithRFID: (params?: any) => server.get('/api/v1/rfid-products', params),


    getProducerDeviceRFID: (params?: any) => server.get('/api/v1/rfid-producers', params),
    getCodeDeviceRFID: () => server.get('/api/v1/rfid-readers/generation-code'),
    getDeviceFromProducer: (params?: any) => server.get('/api/v1/rfid-producer-devices', params),
}
export { WarehouseAPI };

