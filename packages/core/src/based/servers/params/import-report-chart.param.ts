import { makeObservable, observable } from "mobx";
import moment from "moment";

export enum IMPORT_REPORT_CHART_VIEW_TYPE {
    BY_USER = "user",
    BY_VENDOR = "vendor",
    BY_TIME = "time",
    BY_PRODUCT = "product",
}

class FilterImportReportType {
    @observable start?: moment.Moment = moment().startOf('week')
    @observable end?: moment.Moment = moment().endOf('week')
    @observable userId?: number = undefined;
    @observable warehosueId?: number = undefined;
    @observable vendorId?: number = undefined;
    constructor() {
        makeObservable(this);
    }
}

export class DataImportChartModel {
    ID?: number
    vendor_id!: number
    user_id!: number
    date!: string
    user_fullname!: string
    vendor_name!: string
    code?: string
    import_at?: string
    vendor_phone_number!: string
    total_amount_before_tax!: number
    total_amount_after_tax!: number

    import_time_count!: number
    import_amount!: number
    discount_amount!: number
    product_price_amount!: number
    tax_amount!: number
    grand_total!: number

    product_sku?: string
    product_name?: string
    product_counting_unit_name?: string
    product_qty_total!: number
    total_value!: number
    product_tax_amount!: number
    grand_total_product!: number
}

export type DataImportChartModelKeys = keyof DataImportChartModel;

export class ImportReportChartDataModel {
    @observable dataImportChart: DataImportChartModel[] = []
    @observable dateTimeType: "day" | "month" | "year" = "day"
    @observable swithMode: IMPORT_REPORT_CHART_VIEW_TYPE = IMPORT_REPORT_CHART_VIEW_TYPE.BY_TIME
    @observable filter: FilterImportReportType = new FilterImportReportType();
    constructor() {
        makeObservable(this);
    }

    get getDataGroupBydateTimeToChart(): DataImportChartModel[] {
        let data: DataImportChartModel[] = []
        data = this.aggregateDataImportGoodByDatetime(this.dataImportChart, this.dateTimeType)
        return data
    }

    // get getTotalImportBillQunatity() {
    //     return this.dataImportChart?.reduce((acc, cur) => acc += cur.import_time_count, 0)
    // }
    // get getTotalImportBill() {
    //     return this.dataImportChart?.reduce((acc, cur) => acc += cur.import_amount, 0)
    // }
    // get getTotalDiscount() {
    //     return this.dataImportChart?.reduce((acc, cur) => acc += cur.discount_amount, 0)
    // }
    // get getTotalProductAmount() {
    //     return this.dataImportChart?.reduce((acc, cur) => acc += cur.product_price_amount, 0)
    // }
    get getTotalIQuanttyImport() {
        return this.dataImportChart?.reduce((acc, cur) => acc += cur.product_qty_total, 0)
    }
    get getTotalBerforeTax() {
        return this.dataImportChart?.reduce((acc, cur) => acc += cur.total_value, 0)
    }
    get getTotalTax() {
        return this.dataImportChart?.reduce((acc, cur) => acc += cur.product_tax_amount, 0)
    }
    get getTotalGrand() {
        return this.dataImportChart?.reduce((acc, cur) => acc += cur.grand_total_product, 0)
    }

    get getTotalImportAmount() {
        return this.dataImportChart?.reduce((acc, cur) => acc += cur.import_amount, 0)
    }
    get getTotalDiscount() {
        return this.dataImportChart?.reduce((acc, cur) => acc += cur.discount_amount, 0)
    }
    get getTotalBerforeTaxV1() {
        return this.dataImportChart?.reduce((acc, cur) => acc += cur.total_amount_before_tax, 0)
    }
    get getTotalTaxV2() {
        return this.dataImportChart?.reduce((acc, cur) => acc += cur.tax_amount, 0)
    }
    get getTotalGrandV2() {
        return this.dataImportChart?.reduce((acc, cur) => acc += cur.total_amount_after_tax, 0)
    }

    get dataImportChartGroupByDateTime() {
        let data: DataImportChartModel[] = []
        if (this.swithMode == IMPORT_REPORT_CHART_VIEW_TYPE.BY_TIME) {
            data = this.aggregateDataImportGoodByDatetime(this.dataImportChart, this.dateTimeType)
        }
        if (this.swithMode == IMPORT_REPORT_CHART_VIEW_TYPE.BY_USER && Boolean(this.filter.userId)) {
            data = this.aggregateDataImportGoodByDatetime(this.dataImportChart, this.dateTimeType)
        }
        if (this.swithMode == IMPORT_REPORT_CHART_VIEW_TYPE.BY_VENDOR && Boolean(this.filter.vendorId)) {
            data = this.aggregateDataImportGoodByDatetime(this.dataImportChart, this.dateTimeType)
        }
        if (this.swithMode == IMPORT_REPORT_CHART_VIEW_TYPE.BY_VENDOR ||
            this.swithMode == IMPORT_REPORT_CHART_VIEW_TYPE.BY_USER ||
            this.swithMode == IMPORT_REPORT_CHART_VIEW_TYPE.BY_PRODUCT
        ) {
            data = this.dataImportChart
        }
        return data
    }


    aggregateDataImportGoodByDatetime(data: DataImportChartModel[], type: "day" | "month" | "year"): DataImportChartModel[] {
        const aggregatedData: { [datetimeType: string]: DataImportChartModel } = {};
        data.forEach((item) => {
            let sliceDateTime: string = ""
            if (type === "day") {
                sliceDateTime = moment(item.date).format("DD/MM/YYYY"); // Extract YYYY-MM-DD from created_at
            }
            if (type === "month") {
                sliceDateTime = moment(item.date).format("YYYY/MM") // Extract YYYY-MM from created_at
            }
            if (type === "year") {
                sliceDateTime = moment(item.date).format("YYYY"); // Extract YYYY from created_at
            }
            if (!aggregatedData[sliceDateTime]) {
                aggregatedData[sliceDateTime] = {
                    ...item,
                    date: sliceDateTime,
                };
            } else {
                // Accumulate values
                aggregatedData[sliceDateTime].import_time_count += item.import_time_count;
                aggregatedData[sliceDateTime].import_amount += item.import_amount;
                aggregatedData[sliceDateTime].discount_amount += item.discount_amount;
                aggregatedData[sliceDateTime].product_price_amount += item.product_price_amount;
                aggregatedData[sliceDateTime].tax_amount += item.tax_amount;
                aggregatedData[sliceDateTime].grand_total += item.grand_total;
            }
        });
        return Object.values(aggregatedData);
    }
}

