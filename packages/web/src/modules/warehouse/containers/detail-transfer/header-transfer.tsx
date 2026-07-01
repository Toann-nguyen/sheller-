import { useDetailTransferContext } from "core-modules";
import { observer } from "mobx-react";
import Barcode from "react-barcode";
import { useTranslation } from "react-i18next";

export const HeaderDetailTransfer = observer(() => {
    const [t, i18n, ready] = useTranslation('transfer', { keyPrefix: 'create_transfer' });
    const { detail } = useDetailTransferContext()

    return <div className="w-full h-[92px] px-4 flex flex-row justify-between items-center border-dashed border-b-2 relative">
        <div className="w-[165px] h-[78px] flex flex-col flex-none">
            {
                <>
                    <Barcode value={detail.code} width={1} height={44} displayValue={false} marginLeft={0} />
                    <span className='font-normal text-lxs px-[9px]'>{t('code')}: {detail.code}</span>
                </>
            }
        </div>
        <div className="flex flex-col justify-center items-center space-y-1">
            <span className='text-xl font-semibold text-black uppercase'>{t('title')}</span>
        </div>
        <div className="w-[165px]  flex flex-row items-center space-x-1">
        </div>
    </div>
})
