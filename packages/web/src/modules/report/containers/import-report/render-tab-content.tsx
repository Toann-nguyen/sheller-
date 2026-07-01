import { ImportReportTabContentContext, ImportReportTabContentProvider } from 'core-modules'
import { IMPORT_REPORT_CHART_VIEW_TYPE } from 'core-server'
import { observer } from 'mobx-react'
import { FilterAdvance } from './filter/filter-advance'
import { FilterContainerAll } from './filter/filter-other-case'
import { FilterProduct } from './filter/filter-product'
import { ListScrollImportReqport } from './list-content/list-scroll-import-report'
import { ReportToolbar } from './list-content/report-toobar'

interface Iprops {
    type: IMPORT_REPORT_CHART_VIEW_TYPE
}

const renderFilterDefault = (context: any, type: IMPORT_REPORT_CHART_VIEW_TYPE) => {
    if (type == IMPORT_REPORT_CHART_VIEW_TYPE.BY_PRODUCT) {
        return <FilterProduct type={type} />
    }
    return <FilterContainerAll type={type} />
}


export const RenderTabConent = observer(({ type }: Iprops) => {
    return (
        <ImportReportTabContentProvider type={type}>
            <div className='flex flex-col w-full h-full'>
                <FilterAdvance context={ImportReportTabContentContext} type={type} />
                {
                    renderFilterDefault(ImportReportTabContentContext, type)
                }
                <ReportToolbar context={ImportReportTabContentContext} type={type} />
                <div className="flex flex-col w-full h-full">
                    <ListScrollImportReqport type={type} />
                </div>
            </div>
        </ImportReportTabContentProvider>
    )
})
