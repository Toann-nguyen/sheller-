import { PACKING_WAREHOUSE_STATUS } from "core-model";
import { useDetailPackingWarehousesContext } from "core-modules";
import { observer } from "mobx-react";
import Barcode from "react-barcode";
import { useTranslation } from "react-i18next";
import { CompleteExport } from "src/modules/warehouse/components/export-warehouse/complete-export";

export const DetailHeader = observer(() => {
    const [t, i18n, ready] = useTranslation('warehouse-packing', { keyPrefix: 'create_packing' });
    const { detail } = useDetailPackingWarehousesContext()

    return <div className="w-full h-[92px] px-4 flex flex-row justify-between items-center border-dashed border-b-2 relative">
        <div className="h-[78px] flex flex-none flex-row justify-between w-1/2 items-center">
            <Barcode value={detail?.code!} width={1} height={44} displayValue={true} marginLeft={0} fontSize={14} />
            <span className='text-[20px] font-medium text-black uppercase'>{t('title')}</span>
        </div>
        <div className="flex flex-row items-center space-x-1">
        </div>
        {detail?.step === PACKING_WAREHOUSE_STATUS.STATUS_COMPLETED &&
            <CompleteExport />
        }
    </div>
})