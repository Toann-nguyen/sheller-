import { makeObservable, observable } from "mobx";
import moment from "moment";
import { CustomerModel } from "../../../models";
import { isNullOrUndefined } from "../../common";

export enum REVENUE_REPORT_CHART_VIEW_TYPE {
    BY_USER = "user",
    BY_CUSTOMER = "customer",
    BY_CUSTOMER_GROUP = "customer_group",
    BY_TIME = "time",
    BY_PRODUCT = "product",
}

export class FilterRevenueReportType {
    @observable start?: moment.Moment = moment().startOf('week')
    @observable end?: moment.Moment = moment().endOf('week')
    @observable pos_id?: number = undefined;
    @observable user_id?: number = undefined;
    @observable customer?: CustomerModel = undefined;
    @observable customer_group_id?: number = undefined;
    constructor() {
        makeObservable(this);
    }
}

export class DataRevenueChartModel {
    order_date!: string
    user_id!: number
    customer_id!: number
    customer_group_id!: number

    order_count!: number
    product_price_amount!: number
    total_cost!: number
    tax_amount!: number
    shipping_fee_amount!: number
    total_revenue!: number
    gross_profit!: number

    user_name!: string
    customer_name!: string
    customer_group_name!: string
}

export class RevenueReportChartDataModel {
    @observable dataRevenueChart: DataRevenueChartModel[] = []
    @observable dateTimeType: "day" | "month" | "year" = "day"
    @observable swithMode: REVENUE_REPORT_CHART_VIEW_TYPE = REVENUE_REPORT_CHART_VIEW_TYPE.BY_TIME
    @observable filter: FilterRevenueReportType = new FilterRevenueReportType();
    constructor() {
        makeObservable(this);
    }

    get getTotalOrderCount() {
        return this.dataRevenueChart?.reduce((acc, cur) => acc += cur.order_count, 0)
    }
    get getTotalProductPriceAmount() {
        return this.dataRevenueChart?.reduce((acc, cur) => acc += cur.product_price_amount, 0)
    }
    get getTotalCost() {
        return this.dataRevenueChart?.reduce((acc, cur) => acc += cur.total_cost, 0)
    }
    get getTotalTaxAmount() {
        return this.dataRevenueChart?.reduce((acc, cur) => acc += cur.tax_amount, 0)
    }
    get getTotalShippingFee() {
        return this.dataRevenueChart?.reduce((acc, cur) => acc += cur.shipping_fee_amount, 0)
    }
    get getTotalRevenue() {
        return this.dataRevenueChart?.reduce((acc, cur) => acc += cur.total_revenue, 0)
    }
    get getTotalGrossProfit() {
        return this.dataRevenueChart?.reduce((acc, cur) => acc += cur.gross_profit, 0)
    }

    get dataRevenueChartGroupByDateTime() {
        let data: DataRevenueChartModel[] = []
        if (this.swithMode == REVENUE_REPORT_CHART_VIEW_TYPE.BY_TIME) {
            return this.aggregateDataRevenueGroupByDatetime(this.dataRevenueChart, this.dateTimeType)
        }
        if (this.swithMode == REVENUE_REPORT_CHART_VIEW_TYPE.BY_USER && this.filter.user_id) {
            return this.aggregateDataRevenueGroupByDatetime(this.dataRevenueChart, this.dateTimeType)
        }
        if (this.swithMode == REVENUE_REPORT_CHART_VIEW_TYPE.BY_CUSTOMER && this.filter.customer) {
            return this.aggregateDataRevenueGroupByDatetime(this.dataRevenueChart, this.dateTimeType)
        }
        if (this.swithMode == REVENUE_REPORT_CHART_VIEW_TYPE.BY_CUSTOMER_GROUP && !isNullOrUndefined(this.filter.customer_group_id)) {
            return this.aggregateDataRevenueGroupByDatetime(this.dataRevenueChart, this.dateTimeType)
        }
        if ((this.swithMode == REVENUE_REPORT_CHART_VIEW_TYPE.BY_CUSTOMER) ||
            (this.swithMode == REVENUE_REPORT_CHART_VIEW_TYPE.BY_USER) ||
            (this.swithMode == REVENUE_REPORT_CHART_VIEW_TYPE.BY_CUSTOMER_GROUP) ||
            this.swithMode == REVENUE_REPORT_CHART_VIEW_TYPE.BY_PRODUCT
        ) {
            return this.dataRevenueChart
        }
        return data
    }


    aggregateDataRevenueGroupByDatetime(data: DataRevenueChartModel[], type: "day" | "month" | "year"): DataRevenueChartModel[] {
        const aggregatedData: { [datetimeType: string]: DataRevenueChartModel } = {};
        data.forEach((item) => {
            let sliceDateTime: string = ""
            if (type === "day") {
                sliceDateTime = moment(item.order_date).format("DD/MM/YYYY"); // Extract YYYY-MM-DD from created_at
            }
            if (type === "month") {
                sliceDateTime = moment(item.order_date).format("YYYY/MM") // Extract YYYY-MM from created_at
            }
            if (type === "year") {
                sliceDateTime = moment(item.order_date).format("YYYY"); // Extract YYYY from created_at
            }
            if (!aggregatedData[sliceDateTime]) {
                aggregatedData[sliceDateTime] = {
                    ...item,
                    order_date: sliceDateTime,
                };
            } else {
                // Accumulate values
                aggregatedData[sliceDateTime].order_count += item.order_count;
                aggregatedData[sliceDateTime].product_price_amount += item.product_price_amount;
                aggregatedData[sliceDateTime].total_cost += item.total_cost;
                aggregatedData[sliceDateTime].tax_amount += item.tax_amount;
                aggregatedData[sliceDateTime].shipping_fee_amount += item.shipping_fee_amount;
                aggregatedData[sliceDateTime].total_revenue += item.total_revenue;
                aggregatedData[sliceDateTime].gross_profit += item.gross_profit;
            }
        });
        return Object.values(aggregatedData);
    }
}

