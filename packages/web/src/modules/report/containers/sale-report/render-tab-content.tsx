import { SaleReportTabContentContext, SaleReportTabContentProvider } from 'core-modules'
import { SALE_REPORT_CHART_VIEW_TYPE } from 'core-server'
import { observer } from 'mobx-react'
import { FilterProductContainer } from './filter-container/filter-product-container'
import { FilterTimeContainer } from './filter-container/filter-time-container'
import { FilterUserContainer } from './filter-container/filter-user-container'
import { FilterAdvance } from './filter/filter-advance'
import { ListScrollSaleReport } from './list-content/list-scroll-sale-report'
import { ReportToolbar } from './list-content/report-toobar'

interface Iprops {
    type: SALE_REPORT_CHART_VIEW_TYPE
}

const renderFilterDefault = (context: any, type: SALE_REPORT_CHART_VIEW_TYPE) => {
    if (type === SALE_REPORT_CHART_VIEW_TYPE.BY_PRODUCT) {
        return <FilterProductContainer type={type} />
    }
    if (type === SALE_REPORT_CHART_VIEW_TYPE.BY_USER) {
        return <FilterUserContainer type={type} />
    }
    if (type === SALE_REPORT_CHART_VIEW_TYPE.BY_ORDER) {
        return <FilterTimeContainer type={type} />
    }
    if (type === SALE_REPORT_CHART_VIEW_TYPE.BY_TIME) {
        return <FilterTimeContainer type={type} />
    }
    return <FilterProductContainer type={type} />
}


export const RenderTabConent = observer(({ type }: Iprops) => {
    
    return (
        <div className='flex flex-col h-full w-full' >
            <SaleReportTabContentProvider type={type}>
                <FilterAdvance context={SaleReportTabContentContext} type={type} />
                {
                    renderFilterDefault(SaleReportTabContentContext, type)
                }
                <ReportToolbar context={SaleReportTabContentContext} type={type} />
                <div className="flex flex-col w-full h-full relative" style={{ minHeight: 0 }}>
                    <ListScrollSaleReport type={type} />
                </div>
            </SaleReportTabContentProvider>
        </div>
    )
})
