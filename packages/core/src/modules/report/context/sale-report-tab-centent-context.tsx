import { makeObservable, observable } from 'mobx';
import { observer } from 'mobx-react';
import moment from 'moment';
import * as React from 'react';
import { useState } from "react";
import { IBaseContextLocalType, useBaseContextLocalProvider } from '../../../based/context';
import { DataProductReportChartModel, DataSaleChartModelKeys, DataSaleReportChartModel, IProduct, ReportAPI, SALE_REPORT_CHART_VIEW_TYPE, SaleReportChartDataModel } from '../../../based/servers';
import { CustomerModel, IUser } from '../../../models';
import { SortFilterCase, SortType } from '../usecase';
import { useSaleReportContext } from './sale-report-context';

export class FilterSaleReportTabContent {
    @observable query?: string = undefined
    @observable created_by_id?: string = undefined
    @observable product_ids?: string = undefined
    @observable customer_ids?: string = undefined
    @observable source_type?: string = undefined
    @observable product_select?: IProduct[] = []
    @observable customer_select?: CustomerModel[] = []
    @observable source_select?: { id: string, name: string }[] = []
    @observable users_created?: IUser[] = [];
    constructor() {
        makeObservable(this)
    }
}


export class SaleReportTabContentContextType extends IBaseContextLocalType<DataSaleReportChartModel> {
    filter!: FilterSaleReportTabContent
    @observable dataTab!: SaleReportChartDataModel
    isShowFilter: boolean = false
    setShowFilter!: (value: boolean) => void
    dataWrapbyDate!: { date: string, data: DataSaleReportChartModel[] }[]
    onFilterData!: (sorFiled: DataSaleChartModelKeys, sortType: SortType) => void
    constructor() {
        super()
        makeObservable(this)
    }
}

interface IProviderProps {
    setDataExcelle?: (data: any) => void
    children?: React.ReactNode
    type: SALE_REPORT_CHART_VIEW_TYPE
}

export function useSaleReportTabContentContext() {
    return React.useContext(SaleReportTabContentContext) as SaleReportTabContentContextType
}
export const SaleReportTabContentContext = React.createContext<SaleReportTabContentContextType | null>(null)
export const SaleReportTabContentProvider = observer(({ type, children, setDataExcelle }: IProviderProps) => {
    const [dataTab, setDataTab] = useState(new SaleReportChartDataModel())
    const [filter, setFilter] = useState(new FilterSaleReportTabContent())
    const dataContext = useSaleReportContext()
    const context = useBaseContextLocalProvider<DataSaleReportChartModel, any>(dataTab.dataSaleChart)
    const [isShowFilter, setShowFilter] = useState(false)

    React.useEffect(() => {
        initData()
    }, [dataContext.data.start, dataContext.data.end, filter.created_by_id, filter.customer_ids, filter.product_ids])

    React.useEffect(() => {
        mappingDataExxcell(type)
    }, [type])

    const mappingDataExxcell = (type) => {
        if (type == SALE_REPORT_CHART_VIEW_TYPE.BY_PRODUCT) {
            dataContext.data.dataReporProduct = dataTab.dataProductChart
        }
        if (type == SALE_REPORT_CHART_VIEW_TYPE.BY_USER) {
            dataContext.data.dataReporUser = dataTab.dataSaleChart
        }
        if (type == SALE_REPORT_CHART_VIEW_TYPE.BY_ORDER || type == SALE_REPORT_CHART_VIEW_TYPE.BY_TIME) {
            dataContext.data.dataReportTime = dataTab.dataSaleChart;
        }
    }

    React.useEffect(() => {
        context.onRefresh()
    }, [dataTab.dataSaleChart])

    const dataWrapbyDate = React.useMemo(() => {
        const map = new Map<string, DataSaleReportChartModel[]>();
        dataTab.dataSaleChart.forEach(el => {
            if (map.has(moment(el.created_at).format("DD/MM/YYYY"))) {
                let data = map.get(moment(el.created_at).format("DD/MM/YYYY"))
                data?.push(el)
                map.set(moment(el.created_at).format("DD/MM/YYYY"), data!)
            } else {
                map.set(moment(el.created_at).format("DD/MM/YYYY"), [el])
            }
        })
        const array = Array.from(map, ([date, data]) => ({ date, data }));
        return array

    }, [dataTab.dataSaleChart])

    const initData = async () => {
        dataTab.isLoading = true
        let resList = await getListSaleChart()
        dataTab.isLoading = false
        if (resList.status) {
            dataTab.dataSaleChart = resList.data.map((item, index) => {
                let p = new DataSaleReportChartModel();
                p.code = item.code
                p.created_at = moment(item.created_at).startOf('day').format()
                p.cost = Math.round(Number(item.cost))
                p.product_sku = item.sku
                p.product_name = item.name
                p.product_count = item.product_count;
                p.product_counting_unit_name = item.counting_unit_name;
                p.value_amount = Math.round(Number(item.value_amount))
                p.grand_total = Math.round(Number(item.grand_total))
                p.value_total = Math.round(Number(item.value_total))
                p.shipping_fee = Math.round(Number(item.shipping_fee || 0))
                p.discount_amount = Math.round(Number(item.discount_amount))
                p.tax_total = Math.round(Number(item.tax_total))
                p.paid_total = Math.round(Number(item.paid_total))
                p.cost = Math.round(Number(item.cost))
                p.return_amount = Math.round(Number(item.return_amount))
                p.receivable_total = Math.round(Number(item.receivable_total))
                p.incur_new_debt = Math.round(Number(item.incur_new_debt))


                p.user_id = item.user_id
                p.fullname = item.fullname
                p.email = item.email
                p.order_count = Math.round(Number(item.order_count))
                p.order_date = item.order_date
                p.product_price_amount = Math.round(Number(item.product_price_amount))
                p.shipping_fee_amount = Math.round(Number(item.shipping_fee_amount))
                p.total_revenue = Math.round(Number(item.total_revenue))
                p.total_cost = Math.round(Number(item.total_cost))
                p.gross_profit = Math.round(Number(item.gross_profit))

                p.receivables = Number(p.value_total) - Number(p.cost) - Number(p.discount_amount) - Number(p.shipping_fee) + Number(p.tax_total)
                p.new_det = Number(p.receivables) - Number(p.paid_total)
                return p

            })
            if (type == SALE_REPORT_CHART_VIEW_TYPE.BY_PRODUCT) {
                dataTab.dataProductChart = resList.data.map((item, index) => {
                    let p = new DataProductReportChartModel();
                    p.code = item.code;
                    p.created_at = item.created_at;
                    p.product_sku = item.product_id;
                    p.product_sku = item.sku
                    p.product_name = item.name
                    p.costs = item.costs;
                    p.return_amounts = item.return_amounts;
                    p.counting_units = item.counting_units;
                    p.quantities = item.quantities;
                    p.value_totals = item.value_totals;
                    p.tax_totals = item.tax_totals;
                    p.value_amounts = item.value_amounts;

                    return p
                })

                dataContext.data.dataReporProduct = dataTab.dataProductChart
                dataContext.data.totalCountProduct = resList.total;
                dataTab.totalCount = resList.total
            }
            if (type == SALE_REPORT_CHART_VIEW_TYPE.BY_PRODUCT) {
                dataContext.data.dataReporUser = dataTab.dataSaleChart;
                dataContext.data.totalCountProduct = resList.total;
                dataTab.totalCount = resList.total
            }
            if (type == SALE_REPORT_CHART_VIEW_TYPE.BY_ORDER || type == SALE_REPORT_CHART_VIEW_TYPE.BY_TIME) {
                dataContext.data.dataReportTime = dataTab.dataSaleChart

            }
            dataContext.data.totalCountProduct = resList.total;
            dataTab.totalCount = resList.total
        }
    }

    const getListSaleChart = async () => {
        let res: any = {
            status: false,
            data: undefined,
            message: "",
            total: undefined,
        }
        let param: any = {
            start_date: dataContext.data.start,
            end_date: dataContext.data.end,
            view_mode: undefined,
            ...filter
        }

        if (dataContext.data.pos_id) {
            param.pos_id = dataContext.data.pos_id;
        }

        if (type == SALE_REPORT_CHART_VIEW_TYPE.BY_PRODUCT) {
            param.view_mode = SALE_REPORT_CHART_VIEW_TYPE.BY_PRODUCT
        }
        if (type == SALE_REPORT_CHART_VIEW_TYPE.BY_USER) {
            param.view_mode = SALE_REPORT_CHART_VIEW_TYPE.BY_USER
        }
        if (type == SALE_REPORT_CHART_VIEW_TYPE.BY_ORDER) {
            param.view_mode = SALE_REPORT_CHART_VIEW_TYPE.BY_ORDER
        }
        if (type == SALE_REPORT_CHART_VIEW_TYPE.BY_TIME) {
            param.view_mode = SALE_REPORT_CHART_VIEW_TYPE.BY_TIME
        }

        let resApi = await ReportAPI.listSaleReport(param);
        if (resApi.Status) {
            res.data = resApi.Data.data
            res.status = resApi.Status
            res.message = resApi.Message;
            res.total = resApi.Data.total
        }
        return res
    }

    const onFilterData = (sorFiled: DataSaleChartModelKeys, sortType: SortType) => {
        let service = new SortFilterCase<DataSaleReportChartModel>(dataTab.dataSaleChart, sorFiled)
        service.doFilter(sortType)
        let data = service.getSortData()
        let newDataTab = Object.assign(new SaleReportChartDataModel(), dataTab)
        newDataTab.dataSaleChart = data
        setDataTab(newDataTab)
        context.onRefresh()
    }

    return (
        <SaleReportTabContentContext.Provider
            value={{
                dataWrapbyDate,
                onFilterData,
                isShowFilter,
                setShowFilter,
                ...context,
                filter,
                dataTab
            }}
        >
            {children}
        </SaleReportTabContentContext.Provider>
    )
})
