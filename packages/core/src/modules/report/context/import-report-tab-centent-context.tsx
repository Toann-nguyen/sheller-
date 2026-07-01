import { makeObservable, observable } from 'mobx';
import { observer } from 'mobx-react';
import * as React from 'react';
import { useState } from "react";
import { IBaseContextLocalType, useBaseContextLocalProvider } from '../../../based/context';
import { DataImportChartModel, DataImportChartModelKeys, IMPORT_REPORT_CHART_VIEW_TYPE, IProduct, ImportReportChartDataModel, ReportAPI } from '../../../based/servers';
import { ResponseUseCase, VendorModel } from '../../../models';
import { SortFilterCase, SortType } from '../usecase';
import { useImportReportContext } from './import-report-context';

export class FilterImportReportTabContent {
    @observable query?: string = undefined
    @observable product_id?: string = undefined
    @observable product_select?: IProduct[] = []
    @observable vendor_id?: string = undefined
    @observable vendor_select?: VendorModel[] = []
    constructor() {
        makeObservable(this)
    }
}

export class ImportReportTabContentContextType extends IBaseContextLocalType<DataImportChartModel> {
    filter!: FilterImportReportTabContent
    @observable dataTab!: ImportReportChartDataModel
    isShowFilter: boolean = false
    setShowFilter!: (value: boolean) => void
    onRefreshTabContent!: () => void;
    dataWrapbyDate!: { date: string, data: DataImportChartModel[] }[]
    onFilterData!: (sorFiled: DataImportChartModelKeys, sortType: SortType) => void
    constructor() {
        super()
        makeObservable(this)
    }
}

interface IProviderProps {
    setDataExcelle?: (data: any) => void
    children?: React.ReactNode
    type: IMPORT_REPORT_CHART_VIEW_TYPE
}

export function useImportReportTabContentContext() {
    return React.useContext(ImportReportTabContentContext) as ImportReportTabContentContextType
}
export const ImportReportTabContentContext = React.createContext<ImportReportTabContentContextType | null>(null)
export const ImportReportTabContentProvider = observer(({ type, children, setDataExcelle }: IProviderProps) => {
    const [dataTab, setDataTab] = useState(new ImportReportChartDataModel())
    const [filter, setFilter] = useState(new FilterImportReportTabContent())
    const dataContext = useImportReportContext()
    const context = useBaseContextLocalProvider<DataImportChartModel, any>(dataTab.dataImportChart)
    const [isShowFilter, setShowFilter] = useState(false)

    React.useEffect(() => {
        initData()
    }, [])

    React.useEffect(() => {
        onRefreshTabContent()
    }, [dataContext.isRefreshing])

    React.useEffect(() => {
        mappingDataExxcell(type)
    }, [type])

    const mappingDataExxcell = (type) => {
        if (type == IMPORT_REPORT_CHART_VIEW_TYPE.BY_PRODUCT) {
            dataContext.data.dataReporProduct = dataTab.dataImportChart
        }
        if (type == IMPORT_REPORT_CHART_VIEW_TYPE.BY_VENDOR || type == IMPORT_REPORT_CHART_VIEW_TYPE.BY_TIME) {
            dataContext.data.dataReportTime = dataTab.dataImportChart
        }
    }

    React.useEffect(() => {
        context.onRefresh()
    }, [dataTab.dataImportChart])

    const dataWrapbyDate = React.useMemo(() => {
        const map = new Map<string, DataImportChartModel[]>();
        context.dataView.forEach(el => {
            if (map.has(el.import_at!)) {
                let data = map.get(el.import_at!)
                data?.push(el)
                map.set(el.import_at!, data!)
            } else {
                map.set(el.import_at!, [el])
            }
        })
        const array = Array.from(map, ([date, data]) => ({ date, data }));
        return array

    }, [context.dataView])


    const onRefreshTabContent = async () => {
        initData()
    }

    const initData = async () => {
        let resList = await getListImportChart()
        if (resList.status) {
            dataTab.dataImportChart = resList.data.map((item, index) => {
                let p = new DataImportChartModel();
                p.ID = index
                p.date = item.date
                p.user_fullname = item.user_fullname
                p.code = item.code
                p.import_at = item.import_at
                p.vendor_name = item.vendor_name
                p.import_amount = Math.round(Number(item.import_amount || 0))
                p.discount_amount = Math.round(Number(item.discount_amount || 0))
                p.total_amount_before_tax = Math.round(Number(item.total_amount_before_tax || 0))
                p.tax_amount = Math.round(Number(item.tax_amount || 0))
                p.total_amount_after_tax = Math.round(Number(item.total_amount_after_tax || 0))

                p.vendor_phone_number = item.vendor_phone_number
                p.import_time_count = Math.round(Number(item.import_time_count || 0))
                p.product_price_amount = Math.round(Number(item.product_price_amount || 0))

                p.grand_total = p.product_price_amount - p.discount_amount + p.tax_amount
                p.product_sku = item.product_sku
                p.product_name = item.product_name



                p.total_value = Number(item.total_value || 0)
                p.product_counting_unit_name = item?.total_qty?.counting_unit_name
                p.product_qty_total = item?.total_qty?.qty
                p.product_tax_amount = Number(item?.product_tax_amount || 0)
                p.grand_total_product = Number(item.product_tax_amount || 0) + Number(item.total_value || 0)

                return p
            })
            if (type == IMPORT_REPORT_CHART_VIEW_TYPE.BY_PRODUCT) {
                dataContext.data.dataReporProduct = dataTab.dataImportChart
            }
            if (type == IMPORT_REPORT_CHART_VIEW_TYPE.BY_VENDOR || type == IMPORT_REPORT_CHART_VIEW_TYPE.BY_TIME) {
                dataContext.data.dataReportTime = dataTab.dataImportChart
            }
        }
    }

    const getListImportChart = async () => {
        let res: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: "",
        }
        let param: any = {
            start_date: dataContext.data.start,
            end_date: dataContext.data.end,
            warehouse_id: dataContext.data.warehouseId,
            view_mode: undefined,
            ...filter
        }

        if (type == IMPORT_REPORT_CHART_VIEW_TYPE.BY_PRODUCT) {
            param.view_mode = IMPORT_REPORT_CHART_VIEW_TYPE.BY_PRODUCT
        }
        if (type == IMPORT_REPORT_CHART_VIEW_TYPE.BY_VENDOR) {
            param.view_mode = IMPORT_REPORT_CHART_VIEW_TYPE.BY_TIME
        }
        if (type == IMPORT_REPORT_CHART_VIEW_TYPE.BY_TIME) {
            param.view_mode = IMPORT_REPORT_CHART_VIEW_TYPE.BY_TIME
        }


        let resApi = await ReportAPI.listImportReport(param);
        if (resApi.Status) {
            res.data = resApi.Data.data
            res.status = resApi.Status
            res.message = resApi.Message
        }
        return res
    }

    const onFilterData = (sorFiled: DataImportChartModelKeys, sortType: SortType) => {
        let service = new SortFilterCase<DataImportChartModel>(dataTab.dataImportChart, sorFiled)
        service.doFilter(sortType)
        let data = service.getSortData()
        let newDataTab = Object.assign(new ImportReportChartDataModel(), dataTab)
        newDataTab.dataImportChart = data
        setDataTab(newDataTab)
        context.onRefresh()
    }

    return (
        <ImportReportTabContentContext.Provider
            value={{
                dataWrapbyDate,
                onFilterData,
                onRefreshTabContent,
                isShowFilter,
                setShowFilter,
                ...context,
                filter,
                dataTab
            }}
        >
            {children}
        </ImportReportTabContentContext.Provider>
    )
})
