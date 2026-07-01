

import { makeObservable, observable } from 'mobx'
import { observer } from 'mobx-react'
import moment from 'moment'
import * as React from 'react'
import { IBaseContextType, IContextFilter, useBaseContextProvider } from '../../../based/context'
import { InventoryReportUseCase } from '../usecase/inventory-report-usecase'


export class InventoryReportContextType extends IBaseContextType<any, FilterInventoryReportType> {
    dataGridRef?: React.MutableRefObject<any>;
    beginPeriodAmount?: number;
    endPeriodAmount?: number;
    importInPeriodAmount?: number;
    exportInPeriodAmount?: number;
}

export class FilterInventoryReportType extends IContextFilter {
    @observable warehosueId?: number = undefined
    @observable start_date?: string = moment().startOf('year').format('YYYY-MM-DD')
    @observable end_date?: string = moment().endOf('week').format('YYYY-MM-DD')

    constructor() {
        super()
        makeObservable(this)
    }
}

interface IProviderProps {
    children: React.ReactNode
}

export const useInventoryReportContext = (): InventoryReportContextType => {
    return React.useContext(InventoryReportContext) as InventoryReportContextType
}

export const InventoryReportContext = React.createContext<InventoryReportContextType | null>(null)
const InventoryReportProvider = observer(({ children }: IProviderProps) => {
    const dataGridRef = React.useRef(null);
    const [beginPeriodAmount, setBeginPeriodAmount] = React.useState<number>(0);
    const [endPeriodAmount, setEndPeriodAmount] = React.useState<number>(0);
    const [importInPeriodAmount, setImportInPeriodAmount] = React.useState<number>(0);
    const [exportInPeriodAmount, setExportInPeriodAmount] = React.useState<number>(0);

    const context = useBaseContextProvider<FilterInventoryReportType, any>(
        new FilterInventoryReportType(),
        request
    )

    React.useEffect(() => {
        context.onRefresh()
    }, [])

    async function request(
        filter: FilterInventoryReportType,
        index,
        pageSize
    ): Promise<{ count: number; list: any[]; offset: number }> {
        const uc = new InventoryReportUseCase()
        const newFilter = JSON.parse(JSON.stringify(filter));
        context.loading = true;
        let res = await uc.fetchInternal(
            {
                ...newFilter,
            },
            index,
            pageSize
        );
        context.loading = false;
        setBeginPeriodAmount(res.begin_period_amount || 0);
        setEndPeriodAmount(res.end_period_amount || 0);
        setImportInPeriodAmount(res.import_in_period_amount || 0);
        setExportInPeriodAmount(res.export_in_period_amount || 0);

        return res;
    }

    return <InventoryReportContext.Provider value={{
        ...context,
        dataGridRef,
        beginPeriodAmount,
        endPeriodAmount,
        importInPeriodAmount,
        exportInPeriodAmount,
    }}>
        {children}
    </InventoryReportContext.Provider>
})
export { InventoryReportProvider }

