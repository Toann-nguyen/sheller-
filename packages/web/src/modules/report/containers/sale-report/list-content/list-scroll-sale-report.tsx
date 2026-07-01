import { Spin } from 'antd'
import { useSaleReportTabContentContext } from 'core-modules'
import { SALE_REPORT_CHART_VIEW_TYPE } from 'core-server'
import { observer } from 'mobx-react'
import { ListItemByProductTab } from '../../import-report/list-content/list-item-by-product'
import { ListItemByOrderTab } from './list-item-by-order'
import { ListItemBySaleStaff } from './list-item-by-sale-staff'
import { ListItemByTimeTab } from './list-item-by-time'

interface Iprops {
    type: SALE_REPORT_CHART_VIEW_TYPE
}

export const ListScrollSaleReport = observer(({ type }: Iprops) => {
    const { dataTab } = useSaleReportTabContentContext()
    return (
        <>
            {dataTab.isLoading &&
                <div className='absolute bg-[rgba(0,0,0,0.1)] left-0 right-0 bottom-0 top-0 flex flex-row justify-center items-center w-full h-full'>
                    <Spin size='large' />
                </div>
            }
            <div className='w-full h-full overflow-x-auto overflow-y-auto'>
                {type == SALE_REPORT_CHART_VIEW_TYPE.BY_PRODUCT &&
                    <ListItemByProductTab />
                }
                {type == SALE_REPORT_CHART_VIEW_TYPE.BY_USER &&
                    <ListItemBySaleStaff />
                }
                {type == SALE_REPORT_CHART_VIEW_TYPE.BY_ORDER &&
                    <ListItemByOrderTab />
                }
                {type == SALE_REPORT_CHART_VIEW_TYPE.BY_TIME &&
                    <ListItemByTimeTab />
                }
            </div >
        </>
    )
})
