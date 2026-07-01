import { useCreateTrasferContext } from "core-modules";
import { observer } from "mobx-react";
import Barcode from "react-barcode";
import { useTranslation } from "react-i18next";

export const HeaderCreateTransfer = observer(() => {
  const [t, i18n, ready] = useTranslation('transfer', { keyPrefix: 'create_transfer' });
  const { data, clearData } = useCreateTrasferContext()
  
  return <div className="w-full h-[92px] px-4 flex flex-row justify-between items-center border-dashed border-b-2 relative">
    <div className="w-[165px] h-[78px] flex flex-col flex-none">
      {
        <>
          <Barcode value={data.code} width={1} height={44} displayValue={false} marginLeft={0} />
          <span className='font-normal text-lxs px-[9px]'>{t('code')}: {data.code}</span>
        </>
      }
    </div>
    <div className="flex flex-col justify-center items-center space-y-1">
      <span className='text-xl font-semibold text-black uppercase'>{t('title')}</span>
    </div>
    <div className="w-[165px]  flex flex-row items-center space-x-1">
      
    </div>
    {/* {data?.step === TRANSFER_STATUS.STATUS_WAIT_ACCEPTANCE &&
      <CompleteExport />
    } */}
  </div>
})
