import { computed, makeObservable, observable } from "mobx";
import { observer } from "mobx-react";
import moment from "moment";
import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { DashboardAPI, DashboardModel, ReportAPI, StatisticsAPI } from "../../../based/servers";

export enum TimeType {
    TODAY = "TODAY",
    YESTERDAY = "YESTERDAY",
    THIS_WEEK = "THIS_WEEK",
    LAST_WEEK = "LAST_WEEK",
    THIS_MONTH = "THIS_MONTH",
    LAST_30_DAYS = "LAST_30_DAYS",
    LAST_60_DAYS = "LAST_60_DAYS",
    OTHER = "OTHER"
}

export enum DASHBOARD_WAREHOUSE_HOUSE_CHART_VIEWMODE_TYPE {
    VIEW_MODE_TIME_COUNT = 'time_count',
    VIEW_MODE_VALUE = 'value',
}
class DashboardTimeFilter {
    id?: TimeType;
    start?: number;
    end?: number;
}

export class FilterDashboardType {
    @observable timeDate: DashboardTimeFilter = {
        id: TimeType.LAST_30_DAYS,
        start: moment().add(-30, 'day').valueOf(),
        end: moment().valueOf(),
    }
    @observable warehouse_id?: number = undefined
    @observable pos_id?: number = undefined
    @observable owarehouse_id?: number = undefined

    @computed get timeDayRangeRecentAmount() {
        const startDate = moment(this.timeDate.start)
        const endDate = moment(this.timeDate.end)
        return endDate.diff(startDate, 'days');
    }
    constructor() {
        makeObservable(this);
    }
}

class ValueModel {
    date!: string;
    value!: number
}

class LeadImportDataModel {
    import_date!: Date
    lead_import_count!: number
    lead_import_time!: number
    lead_duplication_count!: number
}

class WarehouseImportExportChartDataModel {
    date!: Date
    import_qty!: number
    export_qty!: number
}

class ImportDensityData {
    date!: string
    vendors!: {
        vendor_id: number,
        vendor_name: string,
        import_amount: string
    }[]
}

export class DataDensityConvert {
    date!: string
    [key: string]: any
}

export class DataVendorProportion {
    vendor_id!: number
    image_ids!: number[]
    vendor_name!: string
    vendor_tax_name!: string
    import_amount!: string
    percentage!: string
}

export class DataCareConvertionWithStaff {
    user_id!: number
    fullname!: string
    phone_number!: string
    avatar_image_id!: number
    leads_count!: number
    conversion_count!: string
    conversion_rate!: string
}

export class DataShippingPartnerMostUsed {
    ship_vendor_id!: number
    ship_vendor_name!: string
    tax_code!: string
    image_ids!: number[]
    order_count!: number
}

class DataSourceContactPercentage {
    source_item!: string
    source_count!: number
    percentage!: string
}

class DataAssignContactCounting {
    date!: string
    lead_assigning_count!: number
    lead_assigning_convert!: string
    conversion_rate_3_days!: number
    conversion_rate_7_days!: number
    conversion_rate_14_days!: number
}

export class DataBestSealeProduct {
    id!: number
    sku!: string
    name!: string
    image_ids!: number[]
    total_revenue!: string
}

export class DataTopSaleRanking {
    id!: number
    fullname!: string
    avatar!: string
    revenue!: number
}

export interface LevelContactDashboard {
    level_id: number;
    name: string;
    alias: string;
    sort_order: number;
    lead_level_parent_id: number | null;
    total: number;
}


export class DataDashboardContext {
    @observable data: DashboardModel[] = [];
    @observable revenueTotal: number = 0;
    @observable revenues: ValueModel[] = [];
    @observable orderTotal: number = 0;
    @observable orders: ValueModel[] = [];
    @observable contactTotal: number = 0;
    @observable contacts: ValueModel[] = [];
    @observable customerTotal: number = 0;
    @observable customers: ValueModel[] = [];
    @observable totalCurrenLead: number = 0
    @observable totalCurrenCustomer: number = 0
    @observable dataBestSaleProduct: DataBestSealeProduct[] = []
    @observable dataTopSaleRanking: DataTopSaleRanking[] = []
    @observable dataSourceContactPercent: DataSourceContactPercentage[] = []
    @observable dataLeadImport: LeadImportDataModel[] = []
    @observable dataVendorDensityByValue: ImportDensityData[] = []
    @observable dataVendorDesnsityByPercent: DataVendorProportion[] = []
    @observable dataVendorUseMost: DataVendorProportion[] = []
    @observable dataLeadCareConvertionByStaff: DataCareConvertionWithStaff[] = []
    @observable dataShipVendorMostUsed: DataShippingPartnerMostUsed[] = []
    @observable dataImportExportQuantity: WarehouseImportExportChartDataModel[] = []
    @observable dataAssignContact: DataAssignContactCounting[] = []
    @observable warehouse_chart_viewmode_type?: DASHBOARD_WAREHOUSE_HOUSE_CHART_VIEWMODE_TYPE = DASHBOARD_WAREHOUSE_HOUSE_CHART_VIEWMODE_TYPE.VIEW_MODE_TIME_COUNT
    @observable filter?: FilterDashboardType = new FilterDashboardType();
    @observable periodConvertion: number[] = []

    @observable total_bill_amount_unpaid_all_time?: number = undefined
    @observable total_bill_amount_unpaid_in_period?: number = undefined
    @observable total_bill_amount_paid_all_time?: number = undefined
    @observable total_bill_amount_paid_in_period?: number = undefined
    @observable order_value_total?: string = undefined

    @observable loading: boolean = false

    @observable loadingAmount: boolean = false
    @observable loadingContact: boolean = false
    @observable loadingVendor: boolean = false
    @observable loadingConvert: boolean = false
    @observable loadingWarehouse: boolean = false
    @observable loadingRanking: boolean = false

    constructor() {
        makeObservable(this);
    }

    get getMajorityImportDensityOccupyLargest(): DataVendorProportion[] {
        let data: DataVendorProportion[] = []

        if (this.dataVendorDesnsityByPercent.length <= 3) {
            data = this.dataVendorDesnsityByPercent
        }

        if (this.dataVendorDesnsityByPercent.length > 3) {
            // Clone the array to avoid modifying the original array
            const clonedArr = [...this.dataVendorDesnsityByPercent];

            // Sort the array in descending order
            const sortedArr = clonedArr.sort((a, b) => Number(b.import_amount) - Number(a.import_amount));
            // Extract the three largest elements
            const [first, second, third] = sortedArr.slice(0, 3);

            // the four element of aray
            let four = new DataVendorProportion()
            four.vendor_name = "other";
            four.import_amount = sortedArr.slice(3).reduce((acc, cur) => acc += Number(cur.import_amount), 0).toString();

            data = [first, second, third, four];
        }
        return data
    }
    get getMajoritySourceContactOccupyLargest(): DataSourceContactPercentage[] {
        let data: DataSourceContactPercentage[] = []

        if (this.dataSourceContactPercent.length <= 3) {
            data = this.dataSourceContactPercent
        }

        if (this.dataSourceContactPercent.length > 3) {
            // Clone the array to avoid modifying the original array
            const clonedArr = [...this.dataSourceContactPercent];

            // Sort the array in descending order
            const sortedArr = clonedArr.sort((a, b) => b.source_count - a.source_count);

            // Extract the three largest elements
            const [first, second, third] = sortedArr.slice(0, 3);

            // the four element of aray
            let four = new DataSourceContactPercentage()
            four.source_item = "other";
            four.source_count = sortedArr.slice(3).reduce((acc, cur) => acc += cur.source_count, 0);
            four.percentage = ""

            data = [first, second, third, four];
        }
        return data
    }

    get getMajorityImportOccupyLargest(): DataDensityConvert[] {
        let data: DataDensityConvert[] = []
        if (this.getMajorityImportDensityOccupyLargest.length > 0) {
            data = this.dataVendorDensityByValue.map((importData) => {
                const objecAInstance: DataDensityConvert = {
                    date: importData.date,
                };
                importData.vendors.forEach((vendor) => {
                    let vendorInCludeTopThree = this.getMajorityImportDensityOccupyLargest.find(el => el.vendor_id == vendor.vendor_id)
                    if (!vendorInCludeTopThree) {
                        objecAInstance["Other"] = Number((vendor.import_amount));
                    }
                    if (vendorInCludeTopThree) {
                        objecAInstance[vendorInCludeTopThree.vendor_name] = Number((vendor.import_amount));
                    }
                });
                return objecAInstance;
            });
        }
        return data
    }

    get dataVendorKeyName() {
        let data: any[] = []
        if (this.getMajorityImportOccupyLargest.length > 0) {
            data = Object.keys(this.getMajorityImportOccupyLargest[0])
        }
        return data
    }

}

export type DashboardContextType = {
    data: DataDashboardContext;
    onRefresh: () => void
}

export const DashboardContext = createContext<DashboardContextType>(
    {
        data: new DataDashboardContext(),
        onRefresh: () => { }
    }
)

export function useDashboardContext(): DashboardContextType {
    return useContext(DashboardContext)
}

interface Iprop {
    children?: React.ReactNode;

}

export const DashboardContextProvider = observer(({ children }: Iprop) => {
    const value = useProviderDashboardContext()

    return <DashboardContext.Provider value={value}>
        {children}
    </DashboardContext.Provider>
})

const useProviderDashboardContext = (): DashboardContextType => {
    const [data] = useState<DataDashboardContext>(new DataDashboardContext())
    const getListRevenue = async () => {
        let param = {
            start_date: moment(data.filter?.timeDate.start)?.format('YYYY-MM-DD'),
            end_date: moment(data.filter?.timeDate.end)?.format('YYYY-MM-DD'),
            pos_id: data.filter?.pos_id
        }
        data.loadingAmount = true
        let res = await DashboardAPI.listRevenue(param);
        data.loadingAmount = false
        if (res.Status) {
            data.revenues = res.Data.data.map(x => { return { date: x.date, value: Number(x.revenue) } });
            data.revenueTotal = res.Data.data.map(x => Number(x.revenue)).reduce((a, b) => a + b, 0);
        }
    }

    const getListOrder = async () => {
        let param = {
            start_date: moment(data.filter?.timeDate.start)?.format('YYYY-MM-DD'),
            end_date: moment(data.filter?.timeDate.end)?.format('YYYY-MM-DD'),
            pos_id: data.filter?.pos_id
        }
        let res = await DashboardAPI.listOrder(param);
        if (res.Status) {
            data.orders = res.Data.data.map(x => { return { date: x.date, value: Number(x.order_count) } });
            data.orderTotal = res.Data.data.map(x => Number(x.order_count)).reduce((a, b) => a + b, 0);
        }
    }

    const getListContact = async () => {
        let param = {
            start_date: moment(data.filter?.timeDate.start)?.format('YYYY-MM-DD'),
            end_date: moment(data.filter?.timeDate.end)?.format('YYYY-MM-DD'),
            owarehouse_id: data.filter?.owarehouse_id
        }
        let res = await DashboardAPI.listContact(param);
        if (res.Status) {
            data.contacts = res.Data.data.map(x => { return { date: x.date, value: Number(x.lead_count) } });
            data.contactTotal = res.Data.data.map(x => Number(x.lead_count)).reduce((a, b) => a + b, 0);
        }
    }

    const getListCustomer = async () => {
        let param = {
            start_date: moment(data.filter?.timeDate.start)?.format('YYYY-MM-DD'),
            end_date: moment(data.filter?.timeDate.end)?.format('YYYY-MM-DD'),
        }
        let res = await DashboardAPI.listCustomer(param);
        if (res.Status) {
            data.customers = res.Data.data.map(x => { return { date: x.date, value: Number(x.customer_count) } });
            data.customerTotal = res.Data.data.map(x => Number(x.customer_count)).reduce((a, b) => a + b, 0);
        }
    }
    const getListContactImport = async () => {
        let param = {
            start_date: moment(data.filter?.timeDate.start)?.format('YYYY-MM-DD'),
            end_date: moment(data.filter?.timeDate.end)?.format('YYYY-MM-DD'),
        }
        data.loadingContact = true
        let res = await DashboardAPI.listLeadImport(param);
        data.loadingContact = false
        if (res.Status) {
            data.dataLeadImport = res.Data.data.map(x => {
                let newImportItem = new LeadImportDataModel()
                newImportItem.import_date = new Date(moment(x.import_date).format("YYYY-MM-DD"))
                newImportItem.lead_import_count = Number(x.lead_import_count);
                newImportItem.lead_import_time = Number(x.lead_import_time);
                newImportItem.lead_duplication_count = Number(x.lead_duplication_count)
                return newImportItem
            })
        }
    }

    const getDataSourceContactPercentage = async () => {
        let param = {
            start_date: moment(data.filter?.timeDate.start)?.format('YYYY-MM-DD'),
            end_date: moment(data.filter?.timeDate.end)?.format('YYYY-MM-DD'),
        }
        let res = await DashboardAPI.listLeadSourcePercentage(param);
        if (res.Status) {
            data.dataSourceContactPercent = res.Data.data
        }
    }

    const getDataImportExportQuantity = async () => {
        let param = {
            start_date: moment(data.filter?.timeDate.start)?.format('YYYY-MM-DD'),
            end_date: moment(data.filter?.timeDate.end)?.format('YYYY-MM-DD'),
            warehouse_id: data.filter?.warehouse_id,
            view_mode: data.warehouse_chart_viewmode_type

        }
        let res = await DashboardAPI.listImportExportQuantity(param);
        if (res.Status) {
            data.dataImportExportQuantity = res.Data.data.map(el => {
                let qtyReturn: WarehouseImportExportChartDataModel = {
                    date: new Date(moment(el.date).format("YYYY-MM-DD")),
                    import_qty: 0,
                    export_qty: 0,
                }
                if (data.warehouse_chart_viewmode_type == DASHBOARD_WAREHOUSE_HOUSE_CHART_VIEWMODE_TYPE.VIEW_MODE_VALUE) {
                    qtyReturn = {
                        date: new Date(moment(el.date).format("YYYY-MM-DD")),
                        import_qty: Number(el.import_amount),
                        export_qty: Number(el.export_amount),
                    }
                }
                if (data.warehouse_chart_viewmode_type == DASHBOARD_WAREHOUSE_HOUSE_CHART_VIEWMODE_TYPE.VIEW_MODE_TIME_COUNT) {
                    qtyReturn = {
                        date: new Date(moment(el.date).format("YYYY-MM-DD")),
                        import_qty: Number(el.export_time_count),
                        export_qty: Number(el.import_time_count),
                    }
                }
                return qtyReturn
            })
        }
    }

    const getDataImportDensityByValue = async () => {
        let param = {
            start_date: moment(data.filter?.timeDate.start)?.format('YYYY-MM-DD'),
            end_date: moment(data.filter?.timeDate.end)?.format('YYYY-MM-DD'),
        }
        data.loadingWarehouse = true
        let res = await DashboardAPI.listImportDensityByValue(param);
        data.loadingWarehouse = false
        if (res.Status) {
            data.dataVendorDensityByValue = res.Data.data
        }
    }
    const getDataImportDensityByPercent = async () => {
        let param = {
            start_date: moment(data.filter?.timeDate.start)?.format('YYYY-MM-DD'),
            end_date: moment(data.filter?.timeDate.end)?.format('YYYY-MM-DD'),
        }
        data.loadingVendor = true
        let res = await DashboardAPI.listImportDensityByPercent(param);
        data.loadingVendor = false
        if (res.Status) {
            data.dataVendorDesnsityByPercent = res.Data.data
            data.dataVendorUseMost = res.Data.data.map(el => {
                let vendor = { ...el, image_ids: JSON.parse(el.image_ids) }
                return vendor
            })
        }
    }

    const getDataShipingPartnerMostUsed = async () => {
        let param = {
            start_date: moment(data.filter?.timeDate.start)?.format('YYYY-MM-DD'),
            end_date: moment(data.filter?.timeDate.end)?.format('YYYY-MM-DD'),
        }
        let res = await DashboardAPI.listShipVenoderMostUse(param);
        if (res.Status) {
            data.dataShipVendorMostUsed = res.Data.data.map(el => {
                return {
                    ship_vendor_id: el.ship_vendor_id,
                    ship_vendor_name: el.ship_vendor_name,
                    tax_code: el.tax_code,
                    image_ids: JSON.parse(el.image_ids),
                    order_count: el.order_count
                }
            })
        }
    }
    const getDataLeadCareConertionByStaff = async () => {
        let param = {
            start_date: moment(data.filter?.timeDate.start)?.format('YYYY-MM-DD'),
            end_date: moment(data.filter?.timeDate.end)?.format('YYYY-MM-DD'),
        }
        let res = await DashboardAPI.listLeadConvertionRate(param);
        if (res.Status) {
            data.dataLeadCareConvertionByStaff = res.Data.data
        }
    }

    const getDataContactHadAsignment = async () => {
        let param = {
            start_date: moment(data.filter?.timeDate.start)?.format('YYYY-MM-DD'),
            end_date: moment(data.filter?.timeDate.end)?.format('YYYY-MM-DD'),
        }
        data.loadingConvert = true
        let res = await DashboardAPI.listAssignContact(param);
        data.loadingConvert = false
        if (res.Status) {
            data.dataAssignContact = res.Data.data.map(el => {
                return {
                    date: new Date(moment(el.date).format("YYYY-MM-DD")),
                    lead_assigning_count: el.lead_assigning_count,
                    conversion_rate_3_days: Number(el.conversion_rate_3_days),
                    conversion_rate_7_days: Number(el.conversion_rate_7_days),
                    conversion_rate_14_days: Number(el.conversion_rate_14_days),
                }
            })
        }
    }

    const getTotalCustomer = async () => {
        let res = await ReportAPI.getTotalCustomerCount();
        if (res.Status) {
            data.totalCurrenCustomer = res.Data.data[0].total_customer_count
        }
    }
    const getTotalLead = async () => {
        let res = await ReportAPI.getTotalLeadCount();
        if (res.Status) {
            data.totalCurrenLead = res.Data.data[0].total_lead_count
        }
    }

    const getDataBestSaleProduct = async () => {
        let param = {
            start_date: moment(data.filter?.timeDate.start)?.format('YYYY-MM-DD'),
            end_date: moment(data.filter?.timeDate.end)?.format('YYYY-MM-DD'),
        }
        let res = await ReportAPI.productsBestSale(param)
        if (res.Status) {
            data.dataBestSaleProduct = res.Data.data.map(item => {
                return {
                    id: item.id,
                    sku: item.sku,
                    name: item.name,
                    image_ids: JSON.parse(item.image_ids),
                    total_revenue: item.total_revenue,
                }
            })
        }
    }

    const getTopSaleRanking = async () => {
        let param = {
            start_date: moment(data.filter?.timeDate.start)?.format('YYYY-MM-DD'),
            end_date: moment(data.filter?.timeDate.end)?.format('YYYY-MM-DD'),
        }
        data.loadingRanking = true
        let res = await StatisticsAPI.topSale(param)
        data.loadingRanking = false
        if (res.Status) {
            data.dataTopSaleRanking = res.Data.data
        }
    }

    const getSaleReportSumary = async () => {
        let param = {
            start_date: moment(data.filter?.timeDate.start)?.format('YYYY-MM-DD'),
            end_date: moment(data.filter?.timeDate.end)?.format('YYYY-MM-DD'),
        }
        let res = await ReportAPI.getSaleReportSumary(param)
        if (res.Status) {
            data.total_bill_amount_unpaid_all_time = res.Data.data.total_bill_amount_unpaid_all_time
            data.total_bill_amount_unpaid_in_period = res.Data.data.total_bill_amount_unpaid_in_period
            data.total_bill_amount_paid_all_time = res.Data.data.total_bill_amount_paid_all_time
            data.total_bill_amount_paid_in_period = res.Data.data.total_bill_amount_paid_in_period
            data.order_value_total = res.Data.data.order_value_total
        }

    }

    useEffect(() => {
        getTotalCustomer()
        getTotalLead()
    }, [])

    useEffect(() => {
        getListRevenue();
        getListOrder();
    }, [
        data.filter?.timeDate?.start,
        data.filter?.timeDate?.end,
        data.filter?.pos_id
    ])

    useMemo(async () => {
        getTopSaleRanking();
        getListContactImport();
        getListCustomer();
        getDataImportDensityByValue();
        getDataImportDensityByPercent();
        getDataSourceContactPercentage();
        getDataShipingPartnerMostUsed();
        getDataLeadCareConertionByStaff();
        getDataContactHadAsignment();
        getDataBestSaleProduct();
        getSaleReportSumary();
    }, [data.filter?.timeDate?.start, data.filter?.timeDate?.end])

    useEffect(() => {
        getListContact();
    }, [
        data.filter?.timeDate?.start,
        data.filter?.timeDate?.end,
        data.filter?.owarehouse_id,
    ])

    useEffect(() => {
        getDataImportExportQuantity()
    }, [
        data.filter?.timeDate?.start,
        data.filter?.timeDate?.end,
        data.filter?.warehouse_id,
        data.warehouse_chart_viewmode_type
    ])

    const onRefresh = () => {

    }

    return {
        data: data,
        onRefresh,
    }
}