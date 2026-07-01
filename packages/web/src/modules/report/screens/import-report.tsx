import { ImportReportContextProvider, useImportReportContext } from "core-modules"
import { observer } from "mobx-react"
import { FilterImportChart } from "../containers/import-report/filter-chart"
import { HeaderImport } from "../containers/import-report/header"
import { TabImportReportByType } from "../containers/import-report/tab-import-report-by-type"

export const ImportReportScreen = observer(() => {
    return (
        <ImportReportContextProvider>
            <ImportReportLayout />
        </ImportReportContextProvider>
    )
})

export const ImportReportLayout = observer(() => {
    const { data } = useImportReportContext()
    return (
        <div className="w-full p-0 overflow-y-auto">
            <HeaderImport />
            <FilterImportChart />
            <TabImportReportByType />
        </div>
    )
})