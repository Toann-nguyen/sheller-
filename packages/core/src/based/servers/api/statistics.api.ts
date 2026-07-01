import { server } from "../base.server";


const StatisticsAPI = {
    topSale: (param?: any) => server.get('/api/v1/statistics/order/revenue_summary', param),
    levelTarget: (params: any) => server.get('/api/v1/statistics/lead/summary', params),
    callHistory: () => server.get('/api/v1/statistics/calls'),
    callDetailHistory: (startDate, endDate) => server.get(`/api/v1/statistics/calls/detail?start_date=${startDate}&end_date=${endDate}`),
    reportRevenue: (startDate, endDate) => server.get(`/api/v1/statistics/order/report_revenue?start_date=${startDate}&end_date=${endDate}&page=1&page_size=1000`),
    reportRevenueProduct: (params) => server.get(`/api/v1/statistics/order/report_sale_by_product`, params),
}
export { StatisticsAPI };

