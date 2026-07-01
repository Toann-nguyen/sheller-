
import { CallingReportProvider, useCallingReportContext } from "core-modules"
import { observer } from "mobx-react"
import { useEffect } from "react"
import { hideLoading, showLoading } from "web-common"
import { CallingReportHeader } from "../containers/calling-report/calling-report-header"
import { ListCallingReport } from "../containers/calling-report/list-calling-report"

export const CallingReport = observer(() => {
    return (
        <CallingReportProvider>
            <ListCallingReportContainer />
        </CallingReportProvider>
    )
})

export const ListCallingReportContainer = observer(() => {
    const { data } = useCallingReportContext();
    useEffect(() => {
        if (data.isLoading)
            showLoading();
        else
            hideLoading();
    }, [data.isLoading])
    return (
        <div className="w-full h-full flex flex-col overflow-y-auto">
            <CallingReportHeader />
            {/* <FilterPostSaleReport /> */}
            <ListCallingReport />
        </div>
    )
})