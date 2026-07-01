
import { computed, makeObservable, observable } from 'mobx'
import { observer } from 'mobx-react'
import moment from 'moment'
import * as React from 'react'
import { useContext } from 'react'
import { DataImportChartModel, IMPORT_REPORT_CHART_VIEW_TYPE, ReportAPI } from '../../../based/servers'

export class ImmPortReportDataModel {
    @observable start: string = moment().startOf('month').format('YYYY-MM-DD')
    @observable end: string = moment().endOf('month').format('YYYY-MM-DD')
    @observable switchNde?: IMPORT_REPORT_CHART_VIEW_TYPE = IMPORT_REPORT_CHART_VIEW_TYPE.BY_PRODUCT
    @observable warehouseId?: number = undefined
    @observable import_list_count?: number = undefined
    @observable import_amount?: string = undefined
    @observable product_count?: number = undefined
    @observable dataReporProduct?: DataImportChartModel[] = []
    @observable dataReportTime?: DataImportChartModel[] = []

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

export interface ImmPortReportDataModelType {
    data: ImmPortReportDataModel
    isRefreshing?: boolean
    onRefresh: () => void
}

interface IProviderProps {
    children: React.ReactChild
}

export const ImportReportContext = React.createContext<ImmPortReportDataModelType>(
    {
        data: new ImmPortReportDataModel(),
        onRefresh: () => { },
        isRefreshing: false
    }
)

export function useImportReportContext(): ImmPortReportDataModelType {
    return useContext(ImportReportContext)
}

export const ImportReportContextProvider = observer(({ children }: IProviderProps) => {
    const data = useProviderManagementExportWarehousesContext()


    return <ImportReportContext.Provider value={data}>
        {children}
    </ImportReportContext.Provider>
})

const useProviderManagementExportWarehousesContext = (): ImmPortReportDataModelType => {
    const [data, setData] = React.useState(new ImmPortReportDataModel())
    const [isRefreshing, setRefreshing] = React.useState<boolean>(false)

    const onRefresh = () => {
        setRefreshing(true);
        setTimeout(() => {
            setRefreshing(false)
        }, 1000)
    }

    React.useEffect(() => {
        getImportSummery()
    }, [isRefreshing])


    const getImportSummery = async () => {
        let params = {
            start_date: data.start,
            end_date: data.end,
            warehouse_id: data.warehouseId
        }
        let resApi = await ReportAPI.getImportReportSummery(params)
        if (resApi.Status) {
            data.import_list_count = resApi.Data.data.import_list_count
            data.import_amount = resApi.Data.data.import_amount
            data.product_count = resApi.Data.data.product_count
        }
    }

    return {
        data,
        onRefresh,
        isRefreshing,
    }
}
