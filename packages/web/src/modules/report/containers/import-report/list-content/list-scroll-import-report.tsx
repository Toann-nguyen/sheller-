import { IMPORT_REPORT_CHART_VIEW_TYPE } from 'core-server'
import { observer } from 'mobx-react'
import { InfoInImportBill } from '../info-type/info-in-import-bill'
import { InforDataProduct } from '../info-type/info-in-product'
import { InfoInTime } from '../info-type/info-in-time'

interface Iprops {
    type: IMPORT_REPORT_CHART_VIEW_TYPE
}

export const ListScrollImportReqport = observer(({ type }: Iprops) => {
    return (
        <div className='w-full h-full flex flex-col'>
            {type == IMPORT_REPORT_CHART_VIEW_TYPE.BY_PRODUCT &&
                <InforDataProduct />
            }
            {type == IMPORT_REPORT_CHART_VIEW_TYPE.BY_VENDOR &&
                <InfoInImportBill />
            }
            {type == IMPORT_REPORT_CHART_VIEW_TYPE.BY_TIME &&
                <InfoInTime />
            }
        </div>
    )
})
