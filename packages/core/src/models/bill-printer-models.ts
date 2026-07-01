
export class BillPrinterModel {
    //tt khách hàng
    customerName?: string;
    customerPhone?: string;
    customerPoint?: string;
    customerAddress?: string;
    //nội dung thanh toán
    currency?: string;
    stt?: string;
    productName?: string;
    qty?: string;
    priceSetting?: string;
    amount?: string;
    //tt phiếu thu
    barcodeBill?: string;
    createdDateBill?: string;
    saleName?: string;
    noteBill?: string;
    //tt chi tiết nội dung thanh toán
    totalFee?: string;
    totalPromo?: string;
    totalDiscount?: string;
    totalAmount?: string;
    //tt thu
    customerPayoff?: string;
    backMoney?: string;
    //tt thanh toán
    showPayType?: string;
    showVAT?: string;
    showAccountBanking?: string;
    qrPayment?: string;
    products?: ProductInBill[];
    paymentMethod?: string;
    paymentDate?: string;
    confirmPaymentDate?: string;
}

export class ProductInBill {
    id?: string;
    name?: string;
    qty?: number;
    amount?: number;
}