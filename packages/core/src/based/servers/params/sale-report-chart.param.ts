import { makeObservable, observable } from "mobx";
import moment from "moment";
import { ICountingUnit } from "./product.param";

export enum SALE_REPORT_CHART_VIEW_TYPE {
    BY_USER = "user",
    BY_ORDER = "order",
    BY_TIME = "time",
    BY_PRODUCT = "product",
}

class FilterSaleReportType {
    @observable start?: moment.Moment = moment().startOf('week')
    @observable end?: moment.Moment = moment().endOf('week')
    @observable userId?: number = undefined;
    @observable warehosueId?: number = undefined;
    @observable vendorId?: number = undefined;
    constructor() {
        makeObservable(this);
    }
}

export class DataSaleReportChartModel {

    code?: string
    created_at?: string
    cost?: number

    new_det?: number
    receivables?: number

    product_sku?: string
    product_name?: string
    product_counting_unit_name?: string
    product_count?: number
    grand_total?: number
    value_total?: number
    shipping_fee?: number
    discount_amount?: number
    tax_total?: number
    paid_total?: number
    return_amount?: number
    receivable_total?: number
    incur_new_debt?: number
    value_amount?: number

    buyer_name?: string
    buyer_email?: string
    buyer_phone_number?: string

    created_by_name?: string;
    created_by_email?: string;

    user_id!: number
    fullname!: string
    email!: string
    order_count!: number

    order_date?: string
    product_price_amount?: number
    tax_amount?: number
    shipping_fee_amount?: number
    total_revenue?: number
    total_cost?: number
    gross_profit?: number
}

export type DataSaleChartModelKeys = keyof DataSaleReportChartModel;

export class SaleReportChartDataModel {
    @observable isLoading: boolean = false;
    @observable dataSaleChart: DataSaleReportChartModel[] = [];
    @observable dataProductChart: DataProductReportChartModel[] = [];
    @observable totalCount?: {
        return_amount: number;
        cost: number;
        quantity: number;
        tax_total: number;
        value_total: number;
        value_amount: number;
        order_count: number;
        discount_amount: number;
        paid_total: number;
        shipping_fee: number;
        receivable_total: number;
        incur_new_debt: number;
    } = undefined
    @observable swithMode: SALE_REPORT_CHART_VIEW_TYPE = SALE_REPORT_CHART_VIEW_TYPE.BY_TIME
    @observable filter: FilterSaleReportType = new FilterSaleReportType();
    constructor() {
        makeObservable(this);
    }

    get totalOrderCount() {
        return this.dataSaleChart.reduce((acc, item) => acc + item.order_count!, 0)
    }

    get totalCapitalPrice() {
        return this.dataSaleChart.reduce((acc, item) => acc + item.grand_total!, 0)
    }
    get totalValue() {
        return this.dataSaleChart.reduce((acc, item) => acc + (item.value_total || 0), 0)
    }
    get totalCost() {
        return this.dataSaleChart.reduce((acc, item) => acc + item.cost!, 0) || 0
    }
    get totalDiscount() {
        return this.dataSaleChart.reduce((acc, item) => acc + item.discount_amount!, 0)
    }
    get totalShippingFee() {
        return this.dataSaleChart.reduce((acc, item) => acc + item.shipping_fee!, 0)
    }
    get totalTax() {
        return this.dataSaleChart.reduce((acc, item) => acc + item.tax_total!, 0)
    }
    get totalReceivables() {
        return this.dataSaleChart.reduce((acc, item) => acc + item.receivable_total!, 0)
    }
    get totalActualRevenue() {
        return this.dataSaleChart.reduce((acc, item) => acc + item.paid_total!, 0)
    }
    get totalReturn() {
        return this.dataSaleChart.reduce((acc, item) => acc + item.return_amount!, 0)
    }

    get totalPair() {
        return this.dataSaleChart.reduce((acc, item) => acc + item.paid_total!, 0)
    }


    get totalNewDet() {
        return this.dataSaleChart.reduce((acc, item) => acc + item.incur_new_debt!, 0)
    }

    get totalProductCount() {
        return this.dataSaleChart.reduce((acc, item) => acc + item.product_count!, 0)
    }
    get totalProductValueAmount() {
        return this.dataSaleChart.reduce((acc, item) => acc + (item.value_amount || 0), 0)
    }
}


class CoutingUnitPrice {
    counting_unit_id?: number;
    price?: number;
}
export class DataProductReportChartModel {

    code?: string
    created_at?: string

    product_sku?: string
    product_name?: string
    product_counting_unit_name?: string
    costs?: CoutingUnitPrice[];
    return_amounts?: CoutingUnitPrice[];
    counting_units?: ICountingUnit[]
    quantities?: CoutingUnitPrice[];
    value_totals?: CoutingUnitPrice[];
    tax_totals?: CoutingUnitPrice[];
    value_amounts?: CoutingUnitPrice[];

    created_by_name?: string;
    created_by_email?: string;

    user_id!: number
    fullname!: string
    email!: string
    order_count!: number
}