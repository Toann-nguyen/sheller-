
import { SaleReportContextProvider, useSaleReportContext } from "core-modules"
import { observer } from "mobx-react"
import { HeaderSaleReport } from "../containers/sale-report/header"
import { FilterPostSaleReport } from "../containers/sale-report/pos-filter"
import { TabSaleReportByType } from "../containers/sale-report/tab-sale-report-by-type"

export const SaleReport = observer(() => {
    return (
        <SaleReportContextProvider>
            <ListSaleReport />
        </SaleReportContextProvider>
    )
})

export const ListSaleReport = observer(() => {
    const { data } = useSaleReportContext()
    return (
        <div className="w-full h-full flex flex-col overflow-y-auto">
            <HeaderSaleReport />
            <FilterPostSaleReport />
            <TabSaleReportByType />
        </div>
    )
})