import { server } from "../base.server";


const ProductAPI = {
    listProduct: (params: any) => server.get('/api/v1/products', params),
    detailProduct: (id) => server.get('/api/v1/products/' + id + "/v2?include=children,attributes"),
    levelWithProduct: (sku) => server.get(`/api/v1/products/${sku}/levels`),
    categories: () => server.get(`/api/v1/categories`, { page_size: 1000 }),
    productsBestSale: () => server.get('/api/v1/statistics/product/bestseller'),

    createProduct: (params) => server.post('/api/v1/products', params),
    updateProduct: (id: number, params) => server.put('/api/v1/products/' + id, params),
    importProduct: (param) => server.post('/api/v1/products/import', param),

    // Category
    listCategories: (params: any) => server.get('/api/v1/categories', params),
    createCategories: (params: any) => server.post('/api/v1/categories', params),
    updateCategories: (id, params) => server.put(`/api/v1/categories/${id}`, params),
    detailCategory: (id) => server.get(`/api/v1/categories/${id}`),
    deleteCategory: (id) => server.delete(`/api/v1/categories/${id}`),

    //Setting Price
    listSettingPrice: (params?: any) => server.get('/api/v1/product-prices', params),
    createSettingPrice: (params) => server.post('/api/v1/product-prices', params),
    updateSettingPrice: (params) => server.put('/api/v1/product-prices', params),
    detailSettingPrice: (id, params?: any) => server.get(`/api/v1/product-prices/${id}`, params),


    //
    getCountingUnits: () => server.get('/api/v1/countingunits'),
    createUnit: (params) => server.post('/api/v1/countingunits', params),
    //manage unit
    getCountingUnitList: (param) => server.get('/api/v1/countingunits', param),
    getCountingUnitDetail: (id) => server.get(`/api/v1/countingunits/${id}`),
    updateCountingUnit: (id, params) => server.put(`/api/v1/countingunits/${id}`, params),
    deleteCountingUnit: (id) => server.delete(`/api/v1/countingunits/${id}`),
    batchDeleteCountingUnit: (param) => server.delete('/api/v1/countingunits', param),

    //manage vendor
    getVendorLists: (param?: any) => server.get('/api/v1/vendors', param),
    createVendor: (param) => server.post('/api/v1/vendors', param),
    getVendorDetail: (id) => server.get(`/api/v1/vendors/${id}`),
    deleteVendor: (id) => server.delete(`/api/v1/vendors/${id}`),
    upDateVendor: (id, param) => server.put(`/api/v1/vendors/${id}`, param),

    // manage tax
    getTaxes: (param?: any) => server.get('/api/v1/taxes', param),
    getTaxDetail: (id) => server.get(`/api/v1/taxes/${id}`),
    createTax: (params) => server.post('/api/v1/taxes', params),
    updateTax: (id, params) => server.put(`/api/v1/taxes/${id}`, params),
    deleteTax: (id) => server.delete(`/api/v1/taxes/${id}`),

    // manage gaurantee
    createGaurantee: (params) => server.post('/api/v1/warranties', params),
    getGauranteeList: (param) => server.get('/api/v1/warranties', param),
    getGauranteeDetail: (id) => server.get(`/api/v1/warranties/${id}`),
    updateGaurantee: (id, params) => server.put(`/api/v1/warranties/${id}`, params),
    deleteGaurantee: (id) => server.delete(`/api/v1/warranties/${id}`),

    // vendor detail
    listProductByVendor: (id, params) => server.get(`/api/v1/vendors/${id}/products`, params),
    listContactPointVendor: (id, params) => server.get(`/api/v1/vendors/${id}/contact-points`, params),
    createContactPointVendor: (id, params) => server.post(`/api/v1/vendors/${id}/contact-points`, params),
    updateContactPointVendor: (vendor_id, contact_point_id, params) => server.put(`/api/v1/vendors/${vendor_id}/contact-points/${contact_point_id}`, params),
    deleteContactPointVendor: (vendor_id, contact_point_id) => server.delete(`/api/v1/vendors/${vendor_id}/contact-points/${contact_point_id}`),
    updateIndustryVendor: (id, params) => server.put(`/api/v1/vendors/${id}/industry`, params),
    // tỉ trọng nhập
    getImportProportion: (params) => server.get('/api/v1/dashboard/warehouse/vendor-import-proportion', params),
    // sản lượng bán
    getSellingOutput: (id, params) => server.get(`/api/v1/products/${id}/sale-values`, params),

    // lịch sử kho
    getWarehouseHistory: (params) => server.get('/api/v1/warehouse-activities', params),
    getProductsQuantity: (params) => server.get(`/api/v1/warehouse-quantities`, params),

    //Số lượng sản phẩm đã được cấp phát RFID
    getRFIDProducts: (params) => server.get('/api/v1/rfid-list-products', params),

}
export { ProductAPI };

