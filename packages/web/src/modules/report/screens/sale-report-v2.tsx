
import { SaleReportContextProvider, useSaleReportContext } from "core-modules"
import { ScrollView } from "devextreme-react"
import { observer } from "mobx-react"
import { HeaderSaleReport } from "../containers/sale-report/header"
import { FilterPostSaleReport } from "../containers/sale-report/pos-filter"
import { TabSaleReport } from "../containers/sale-report/tab-sale-report"

export const SaleReportV2 = observer(() => {
    return (
        <SaleReportContextProvider>
            <ListSaleReport />
        </SaleReportContextProvider>
    )
})

export const ListSaleReport = observer(() => {
    const { data } = useSaleReportContext()
    return (
        <ScrollView
            height="100%"
            width="100%"
            showScrollbar="always"
            direction="vertical"
        >
            <HeaderSaleReport />
            <FilterPostSaleReport />
            <TabSaleReport />
        </ScrollView>
    )
})