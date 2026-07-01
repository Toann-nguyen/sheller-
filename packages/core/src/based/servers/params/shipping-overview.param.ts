import { makeObservable, observable } from "mobx";
import moment from "moment";
import { IWarehouseAddress, ShippingPartnerModel } from "../../../models";

export type DataToImportToShippingOverviewChart = {
    created_at: string,
    id?: number
    rate_success?: string
    ship_vendor_code?: string
    total_fee: number
    total_tracking: number
    total_tracking_success: number
}

type DataTrackingStatus = {
    created_at: string
    status: string
    total_tracking: number
}

type TransportStatus = "Đang giao" | "Chờ đối soát" | "Đã đối soát";

export type TransportQuantityItem = {
    image_ids: number[]
    data: {
        status: TransportStatus;
        number_transport: number;
    }[]
};

type DynamicTransportData = {
    [key: string]: TransportQuantityItem;
};


export type ForContrlSitutationOverView = {
    Cod: number
    fee_ship_vendor: string
    number_transport: number
    status: string
}

type ShippingOverViewType = "day" | "month" | "year"

type DataShipAndFeeFromApi = {
    [key: string]: DataToImportToShippingOverviewChart[]
}

export class DataShippingOverview {
    dataForControlOverView: ForContrlSitutationOverView[] = []
    listShippingPartner?: DynamicTransportData = undefined
    @observable shippingPartnerSelect?: ShippingPartnerModel = undefined
    @observable start_date: string = moment().startOf('month').format('YYYY-MM-DD')
    @observable end_date: string = moment().endOf('month').format('YYYY-MM-DD')
    @observable warehouseSelect?: IWarehouseAddress = undefined
    // @observable dataToBillAndFeeChart: DataToImportToShippingOverviewChart[] = []
    @observable dataFromApi: DataShipAndFeeFromApi = {}
    @observable dataBillTrackingStatus: DataTrackingStatus[] = []
    @observable chartFeeViewType: ShippingOverViewType = "day"
    @observable chartTotalViewType: ShippingOverViewType = "day"

    constructor() {
        makeObservable(this)
    }

    get dataToBillAndFeeChart() {
        return sumTotalAllShippingPartner(this.dataFromApi)
    }

    get totalBillOfLading() {
        let result: number = 0
        if (this.shippingPartnerSelect) {
            result = this.dataToBillAndFeeChart.filter(el => el.ship_vendor_code == this.shippingPartnerSelect?.business_code).reduce((acc, cur) => {
                acc = acc + cur.total_tracking
                return acc
            }, 0)
        }
        if (!this.shippingPartnerSelect) {
            result = this.dataToBillAndFeeChart.reduce((acc, cur) => {
                acc = acc + cur.total_tracking
                return acc
            }, 0)
        }
        return result
    }
    get totalBillOfLadingSuccess() {
        let result: number = 0
        if (this.shippingPartnerSelect) {
            result = this.dataToBillAndFeeChart.filter(el => el.ship_vendor_code == this.shippingPartnerSelect?.business_code).reduce((acc, cur) => {
                acc = acc + cur.total_tracking_success
                return acc
            }, 0)
        }
        if (!this.shippingPartnerSelect) {
            result = this.dataToBillAndFeeChart.reduce((acc, cur) => {
                acc = acc + cur.total_tracking_success
                return acc
            }, 0)
        }
        return result
    }
    get deliverySucessRatio() {
        if (this.totalBillOfLading > 0) {
            return Math.round(this.totalBillOfLadingSuccess / this.totalBillOfLading * 100)
        }
        return 0
    }

    // get dataTotalDeliverySuccessChart() {
    //     let data
    //     if (this.shippingPartnerSelect) {
    //         data = this.dataToBillAndFeeChart.filter(el => el.ship_vendor_code == this.shippingPartnerSelect?.business_code)
    //     }
    //     if (!this.shippingPartnerSelect) {
    //         data = this.dataToBillAndFeeChart
    //     }
    //     return data
    // }
    get dataTotalBillOfLadingChart() {
        let data
        if (this.shippingPartnerSelect) {
            let dataForSpecificShippingPartner = this.dataFromApi[(this.shippingPartnerSelect?.business_code as string)]
            data = dataForSpecificShippingPartner
        }
        if (!this.shippingPartnerSelect) {
            data = this.dataToBillAndFeeChart
        }
        return data
    }

    get dataChartFeeForSwithMode() {
        return aggregateDataShippingOverview(this.dataToBillAndFeeChart, this.chartFeeViewType)
    }
    get dataTotalBillForSwitchMode() {
        return aggregateDataShippingOverview(this.dataTotalBillOfLadingChart, this.chartTotalViewType)
    }
    get dataDeliverSuccessForSwitchMode() {
        return aggregateDataShippingOverview(this.dataTotalBillOfLadingChart, this.chartTotalViewType)
    }
}

function aggregateDataShippingOverview(data: DataToImportToShippingOverviewChart[], type: "day" | "month" | "year"): DataToImportToShippingOverviewChart[] {

    const aggregatedData: { [month: string]: DataToImportToShippingOverviewChart } = {};
    data?.forEach((item) => {
        let sliceDateTime: string = ""
        if (type === "month") {
            sliceDateTime = item.created_at.slice(0, 7); // Extract YYYY-MM from created_at
        }
        if (type === "day") {
            sliceDateTime = item.created_at.slice(0, 10); // Extract YYYY-MM-DD from created_at
        }
        if (type === "year") {
            sliceDateTime = item.created_at.slice(0, 4); // Extract YYYY from created_at
        }
        if (!aggregatedData[sliceDateTime]) {
            aggregatedData[sliceDateTime] = {
                created_at: sliceDateTime,
                total_fee: Number(item.total_fee),
                total_tracking: item.total_tracking,
                total_tracking_success: item.total_tracking_success
            };
        } else {
            // Accumulate values
            aggregatedData[sliceDateTime].total_fee += Number(item.total_fee);
            aggregatedData[sliceDateTime].total_tracking += item.total_tracking;
            aggregatedData[sliceDateTime].total_tracking_success += item.total_tracking_success;
        }
    });
    return Object.values(aggregatedData);
}

function sumTotalAllShippingPartner(data) {
    let aggregatedData = new Map();
    for (let vendor in data) {
        data[vendor]?.forEach(obj => {
            let date = obj.created_at.split(' ')[0];
            if (aggregatedData.has(date)) {
                let existingData = aggregatedData.get(date);
                existingData.total_fee += obj.total_fee;
                existingData.total_tracking += obj.total_tracking;
                existingData.total_tracking_success += obj.total_tracking_success;
                existingData.rate_success += obj.rate_success;
            } else {
                aggregatedData.set(date, {
                    "created_at": date,
                    "total_fee": obj.total_fee,
                    "total_tracking": obj.total_tracking,
                    "total_tracking_success": obj.total_tracking_success,
                    "rate_success": obj.rate_success
                });
            }
        });
    }
    return Array.from(aggregatedData.values());
}
