import classNames from "classnames";
import { PACKING_WAREHOUSE_STATUS, WAREHOUSE_PACKING_TYPE } from "core-model";
import { useCreatePackingWarehousesContext } from "core-modules";
import { observer } from "mobx-react";
import Barcode from "react-barcode";
import { useTranslation } from "react-i18next";
import { CompleteExport } from "src/modules/warehouse/components/export-warehouse/complete-export";

export const HeaderCreatePacking = observer(() => {
  const [t, i18n, ready] = useTranslation('warehouse-packing', { keyPrefix: 'create_packing' });
  const { data } = useCreatePackingWarehousesContext()
  const dataStep = [
    { key: PACKING_WAREHOUSE_STATUS.STATUS_NEW, label: t('create') },
    { key: PACKING_WAREHOUSE_STATUS.STATUS_PACK_CONFIGURATION, label: t('config') },
    { key: PACKING_WAREHOUSE_STATUS.STATUS_CHECKING, label: t('check') },
    { key: PACKING_WAREHOUSE_STATUS.STATUS_PACKING, label: t('packing') },
    { key: PACKING_WAREHOUSE_STATUS.STATUS_COMPLETED, label: t('complete') }
  ]

  const dataStepCombo = [
    { key: PACKING_WAREHOUSE_STATUS.STATUS_NEW, label: t('create') },
    { key: PACKING_WAREHOUSE_STATUS.STATUS_PACK_CONFIGURATION, label: t('config_combo') },
    { key: PACKING_WAREHOUSE_STATUS.STATUS_CHECKING, label: t('check_combo') },
    { key: PACKING_WAREHOUSE_STATUS.STATUS_PACKING, label: t('packing') },
    { key: PACKING_WAREHOUSE_STATUS.STATUS_COMPLETED, label: t('complete') }
  ]

  return <div className="w-full h-[92px] px-4 flex flex-row justify-between items-center border-dashed border-b-2 relative">
    <div className="h-[78px] flex flex-none flex-row justify-between w-1/2 items-center">
      <Barcode value={data?.code!} width={1} height={44} displayValue={true} marginLeft={0} fontSize={14} />
      <span className='text-[20px] font-medium text-black uppercase'>{t('title')}</span>
    </div>
    <div className="flex flex-row items-center space-x-1">
      {data.type === WAREHOUSE_PACKING_TYPE.ORDER &&
        <>
          {dataStep.map((item, index) =>
            <div key={index} className="flex flex-row items-center space-x-1">
              <div className={classNames('w-4 h-4 flex-none rounded-full flex text-center justify-center border border-gray-400', { ' bg-blue-600 border-0': (data?.step! >= item.key) })}>
                <span className={classNames('text-lsm text-gray-900', { ' text-white': (data?.step! >= item.key) })}>
                  {item.key}
                </span>
              </div>
              <span className={classNames('text-lxs',
                { ' text-blue-600': (data?.step! >= item.key) }
              )}>
                {item.label}
              </span>
              {(item.key < 5) &&
                <div className='w-[18px] border border-gray-500'></div>
              }
            </div>
          )}
        </>
      }
      {(data.type === WAREHOUSE_PACKING_TYPE.COMBO || data.type === WAREHOUSE_PACKING_TYPE.NEW_PRODUCT) &&
        <>
          {dataStepCombo.map((item, index) =>
            <div key={index} className="flex flex-row items-center space-x-1">
              <div className={classNames('w-4 h-4 flex-none rounded-full flex text-center justify-center border border-gray-400', { ' bg-blue-600 border-0': (data?.step! >= item.key) })}>
                <span className={classNames('text-lsm text-gray-900', { ' text-white': (data?.step! >= item.key) })}>
                  {item.key}
                </span>
              </div>
              <span className={classNames('text-lxs',
                { ' text-blue-600': (data?.step! >= item.key) }
              )}>
                {item.label}
              </span>
              {(item.key < 5) &&
                <div className='w-[18px] border border-gray-500'></div>
              }
            </div>
          )}
        </>
      }
    </div>
    {data?.step === PACKING_WAREHOUSE_STATUS.STATUS_COMPLETED &&
      <CompleteExport />
    }
  </div>
})
