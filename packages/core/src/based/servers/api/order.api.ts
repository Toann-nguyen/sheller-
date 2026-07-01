import { server } from '../base.server';

import { AccountantConfirmBillModel, IOrderCreate, IOrderCreateV3, IOrderReject, IOrderRevoke } from '../params/order.param';

const OrderAPI = {
  createOrderV3: (params: IOrderCreateV3) => server.post('/api/v1/ordersV3', params),
  createOrder: (params: IOrderCreate) => server.post('/api/v1/ordersV2', params),
  createAnonymousOrders: (params: IOrderCreate) => server.post('/api/v1/anonymousOrders', params),
  createPaymentMethods: () => server.get('/api/v1/payment-methods', { is_active: 1, include: 'money_accounts' }),
  listOrders: (params: any) => server.get('/api/v1/orders', params),
  listOrdersV3: (params: any) => server.get('/api/v1/ordersV3', params),
  detailOrders: (id: any) => server.get('/api/v1/orders/' + id + '?include=sales_order_items'),
  detailOrdersV2: (id: any, params?: any) => server.get(`/api/v1/orders/${id}`, params),
  detailOrdersV3: (id: Number) => server.get(`/api/v1/ordersV3/${id}`),
  cancelOrder: (id: any) => server.patch('/api/v1/orders/cancel', { id: id }),
  acceptOrderInWarehouse: (params) => server.post(`/api/v1/orders/accept`, params),
  updateOrder: (id: any, params: any) => server.put(`/api/v1/orders/${id}/details`, params),
  requestApproveOrder: (params: any) => server.post(`/api/v1/orders/approval-requests`, params),
  cancleApproveOrder: (params: any) => server.post(`/api/v1/orders/approval-requests/cancel`, params),
  acceptApproveOrder: (params: any) => server.post(`/api/v1/orders/approval-requests/accept`, params),
  rejectApproveOrder: (params: any) => server.post(`/api/v1/orders/approval-requests/reject`, params),
  getListContractReference: (id: number) => server.get(`/api/v1/orders/${id}/contracts`),


  createPaymentOrder: (params: any) => server.post('/api/v1/bills', params),
  listShipVendors: (params?: any) => server.get('/api/v1/ship-vendors', params),
  listBills: (params: { order_id: number }) => server.get('/api/v1/bills', params),
  updateBills: (params: any) => server.put('/api/v1/bills/' + params.id, params),
  detailBill: (id: any) => server.get('/api/v1/bills/' + id),
  productHistoryOrder: (params) => server.get('/api/v1/orders/purchased-products', params),
  createBills: (orderId, params) => server.post(`/api/v1/orders/${orderId}/bills`, params),
  updateOrderCreateBills: (orderId, params) => server.put(`/api/v1/orders/${orderId}`, params),
  dashboardTotal: (params) => server.get(`/api/v1/orders/statistics`, params),
  accountantConfirmBill: (billId: number, params: AccountantConfirmBillModel) => server.post(`/api/v1/bills/${billId}/confirm`, params),

  getOrderOfCustomer: (param) => server.get(`/api/v1/orders`, param),
  getProductOfOrder: (id) => server.get(`/api/v1/orders/${id}?include=sales_order_items`),
  handOverOrder: (params: any) => server.post('/api/v1/orders/assign', params),
  revokeOrder: (params: IOrderRevoke) => server.post('/api/v1/orders/revoke', params),
  denyOrder: (params: IOrderReject) => server.post('/api/v1/orders/reject', params),

  listOrdersInventory: (params: any) => server.get('/api/v1/orders', params),
  listOrdersMissingInComePlan: (params: any) => server.get('/api/v1/orders/missing-income-plan', params),

  //debt
  getDebtOfCustomer: (id: any, params?: any) => server.get(`/api/v1/orders/debt/${id}/customer`, params),
  getDebtOfCompany: (id: any, params?: any) => server.get(`/api/v1/orders/debt/${id}/company`, params),
  getDebtOfContact: (id: any, params?: any) => server.get(`/api/v1/orders/debt/${id}/lead`, params),
  getDebtOfOrder: (id: any, params?: any) => server.get(`/api/v1/orders/debt/${id}/order`, params),

  //lich su dieu phoi kho
  stateHistoryWarehouse: (id: any) => server.get(`/api/v1/orders/state-histories?order_id=${id}`),

  getVatByOrder: (id: any) => server.get(`/api/v1/orders/${id}/vats`),

};
export { OrderAPI };

