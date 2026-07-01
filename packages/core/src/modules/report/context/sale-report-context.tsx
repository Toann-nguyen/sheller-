
import { computed, makeObservable, observable } from 'mobx'
import { observer } from 'mobx-react'
import moment from 'moment'
import * as React from 'react'
import { useContext } from 'react'
import { DataProductReportChartModel, DataSaleReportChartModel, ReportAPI, SALE_REPORT_CHART_VIEW_TYPE } from '../../../based/servers'

export class SaleReporWrappertDataModel {
    @observable start: string = moment().startOf('month').format('YYYY-MM-DD')
    @observable end: string = moment().endOf('month').format('YYYY-MM-DD')
    @observable switchNde?: SALE_REPORT_CHART_VIEW_TYPE = SALE_REPORT_CHART_VIEW_TYPE.BY_PRODUCT
    @observable pos_id?: number = undefined
    @observable cost?: number = undefined
    @observable grand_total?: number = undefined;
    @observable order_income_sheet_total?: number = undefined;
    @observable order_income_sheet_total_all?: number = undefined;
    @observable incurred_debt_total?: number = undefined;
    @observable incurred_debt_total_all?: number = undefined;
    @observable order_count?: number = undefined
    @observable order_value_total?: number = undefined
    @observable order_value_total_all?: number = undefined
    @observable product_count?: number = undefined
    @observable user_count?: number = undefined
    @observable sale_user_count?: number = undefined
    @observable total_bill_amount_unpaid_all_time?: number = undefined
    @observable total_bill_amount_unpaid_in_period?: number = undefined
    @observable total_bill_amount_paid_all_time?: number = undefined
    @observable total_bill_amount_paid_in_period?: number = undefined
    @observable dataReporProduct?: DataProductReportChartModel[] = [];
    @observable totalCountProduct?: {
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
    @observable dataReporUser?: DataSaleReportChartModel[] = []
    @observable dataReportTime?: DataSaleReportChartModel[] = [];

    @computed get timeDayRangeRecent() {
        return `${this.end} - ${this.start}`
    }

    @computed get timeDayRangeRecentAmount() {
        const startDate = moment(this.start, 'YYYY-MM-DD');
        const endDate = moment(this.end, 'YYYY-MM-DD');
        return endDate.diff(startDate, 'days');
    }

    constructor() {
        makeObservable(this);
    }
}

export interface SaleReportDataModelType {
    data: SaleReporWrappertDataModel
    isRefreshing?: boolean
    onRefresh: () => void
}

interface IProviderProps {
    children: React.ReactChild
}

export const SaleReportContext = React.createContext<SaleReportDataModelType>(
    {
        data: new SaleReporWrappertDataModel(),
        onRefresh: () => { },
        isRefreshing: false
    }
)

export function useSaleReportContext(): SaleReportDataModelType {
    return useContext(SaleReportContext)
}

export const SaleReportContextProvider = observer(({ children }: IProviderProps) => {
    const data = useProviderManagementExportWarehousesContext()


    return <SaleReportContext.Provider value={data}>
        {children}
    </SaleReportContext.Provider>
})

const useProviderManagementExportWarehousesContext = (): SaleReportDataModelType => {
    const [data, setData] = React.useState(new SaleReporWrappertDataModel())

    const onRefresh = () => {
        getSaleSummery();
        getDashboard();
    }

    React.useEffect(() => {
        getSaleSummery();
        getDashboard();
    }, [])

    const getDashboard = async () => {
        let params = {
            start_date: data.start,
            end_date: data.end,
            pos_id: data.pos_id
        }
        let resApi = await ReportAPI.getSaleReportDashboard(params)
        if (resApi.Status) {
            data.product_count = resApi.Data.data?.product_count;
            data.sale_user_count = resApi.Data.data?.sale_user_count;
            data.user_count = resApi.Data.data?.user_count;
            data.order_count = resApi.Data.data?.order_count;
            data.order_value_total = Number(resApi.Data.data?.order_value_total || 0);
            data.cost = resApi.Data.data?.cost;
            data.grand_total = resApi.Data.data?.grand_total;
            data.order_income_sheet_total = Number(resApi.Data.data?.order_income_sheet_total || 0);
            data.order_value_total_all = Number(resApi.Data.data?.order_value_total_all || 0);
            data.incurred_debt_total = Number(resApi.Data.data?.incurred_debt_total || 0);
            data.incurred_debt_total_all = Number(resApi.Data.data?.incurred_debt_total_all || 0);


        }
    }

    const getSaleSummery = async () => {
        console.log(data.start, data.end)
        let params = {
            start_date: data.start,
            end_date: data.end,
            pos_id: data.pos_id
        }
        let resApi = await ReportAPI.getSaleReportSumary(params)
        if (resApi.Status) {
            // data.order_count = resApi.Data.data?.order_count
            // data.order_value_total = resApi.Data.data?.order_value_total
            // data.product_count = resApi.Data.data?.product_count
            // data.user_count = resApi.Data.data?.user_count
            // data.sale_user_count = resApi.Data.data?.sale_user_count
            // data.total_bill_amount_unpaid_all_time = resApi.Data.data?.total_bill_amount_unpaid_all_time
            // data.total_bill_amount_unpaid_in_period = resApi.Data.data?.total_bill_amount_unpaid_in_period
            // data.total_bill_amount_paid_all_time = resApi.Data.data?.total_bill_amount_paid_all_time
            // data.total_bill_amount_paid_in_period = resApi.Data.data?.total_bill_amount_paid_in_period

        }
    }

    return {
        data,
        onRefresh,
    }
}
