import { server } from "../base.server";

const ReportAPI = {
    getSaleReportDashboard: (param) => server.get('/api/v1/report/sale-revenue/summary', param),
    listSaleReport: (param) => server.get('/api/v1/report/sale-revenue', param),
    getSaleReportSumary: (param) => server.get('/api/v1/report/sale-revenue/summary', param),
    getImportReportSummery: (param) => server.get('/api/v1/report/inventory-import/summary', param),

    productsBestSale: (param?: any) => server.get('/api/v1/statistics/product/bestseller', param),
    getTotalCustomerCount: (param?: any) => server.get('/api/v1/report/customer/total-count', param),
    getTotalLeadCount: (param?: any) => server.get('/api/v1/report/lead/total-count', param),

    listRevenue1: () => server.get('/api/v1/package-template'),

    listChat: (param) => server.get('/api/v1/report/chat', param),

    listTableTransitionState: (params?: any) => server.get('/api/v1/inventory-import-lists', params),

    listContactCare: (param) => server.get('/api/v1/report/contact-care', param),
    listImportReport: (param) => server.get('/api/v1/report/inventory-import', param),

    lisConversitionrate: (params) => server.get(`/api/v1/report/level-conversion-rates`, params),
    reportTableTransition: (params) => server.get(`/api/v1/report/level-transitions`, params),

    listExportImportWarehouse: (params) => server.get(`/api/v1/report/inventory`, params),

    reportKPISalePersonal: (params) => server.get(`/api/v1/kpi-sales/report`, params),
    reportKPISaleGroup: (params) => server.get(`/api/v1/kpi-sales/report-groups`, params),

    //báo cáo thời lượng cuộc gọi
    getCallingReport: (params) => server.get(`/api/v1/statistics/calls/summary`, params),

}
export { ReportAPI };

