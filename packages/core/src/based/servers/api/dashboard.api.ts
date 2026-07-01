import { server } from "../base.server";


const DashboardAPI = {
    listRevenue: (param) => server.get('/api/v1/dashboard/revenue', param),
    listOrder: (params) => server.get(`/api/v1/dashboard/order-count`, params),
    listContact: (params) => server.get(`/api/v1/dashboard/lead-count`, params),
    listCustomer: (params) => server.get(`/api/v1/dashboard/customer-count`, params),
    listLevelConverting: (params) => server.get(`/api/v1/dashboard/lead/level-converting`, params),
    listLeadImport: (params) => server.get(`/api/v1/dashboard/lead/import`, params),
    listLeadSourcePercentage: (params) => server.get(`/api/v1/dashboard/lead/source-percentage`, params),
    listImportExportQuantity: (params) => server.get(`/api/v1/dashboard/warehouse/import-export`, params),
    listImportDensityByValue: (params) => server.get(`/api/v1/dashboard/warehouse/vendor-import-value`, params),
    listImportDensityByPercent: (params) => server.get(`/api/v1/dashboard/warehouse/vendor-import-proportion`, params),
    listShipVenoderMostUse: (params) => server.get(`/api/v1/dashboard/ship-vendor/order-count`, params),
    listLeadConvertionRate: (params) => server.get(`/api/v1/dashboard/care/lead-conversion-rate`, params),
    listAssignContact: (params) => server.get(`/api/v1/dashboard/lead/assigning-count`, params),
    listLeadChanelPercentage: (params) => server.get(`/api/v1/dashboard/lead/channel-percentage`, params),
    listLeadMaketerPercentage: (params) => server.get(`/api/v1/dashboard/lead/marketer-percentage`, params),

    //for sale
    getOverview: (params) => server.get(`/api/v1/dashboard-sale/summary`, params),
    getRevenueSale: (params) => server.get(`/api/v1/dashboard-sale/revenue-order-goal`, params),
    getRanking: (params) => server.get(`/api/v1/statistics/order/revenue_summary`, params),

    //potential
    getPotential: (param) => server.get(`/api/v1/sale-potential-levels`, param),
    updatePotential: (param) => server.post(`/api/v1/sale-potential-levels`, param),
    getLevelPotential: (param) => server.get(`/api/v1/sale-potential-levels/levels`, param),

}
export { DashboardAPI };

