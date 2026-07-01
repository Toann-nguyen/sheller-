import { IProvinceShipping } from 'core-model';
import { useWarehouseSaleOrderContext } from 'core-modules';
import { WAREHOUSE_PROCESSING_STATE } from 'core-server';
import { observer } from 'mobx-react';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ButtonIcon, Toast } from 'web-components';
import { FilterOrderByProvince } from './filter-order-by-province';

interface IProps {
  state?: WAREHOUSE_PROCESSING_STATE;
}
export const ProcessFilterToobarCustom = observer(({ state }: IProps) => {
  const [t, i18n, ready] = useTranslation('warehouse-process-order', { keyPrefix: 'list' });
  const { indexPage, pageSize, onRefresh, filter, total, onNext, onPrev, data, dataSelect, setDataSelect, onDelete } = useWarehouseSaleOrderContext();
  const [provinceSelectted, setProvince] = useState<IProvinceShipping | undefined>(undefined)
  const [isCheckAll, setCheckAll] = useState<boolean>(false)
  let pageSizeTemp = pageSize * indexPage;
  if (pageSize * indexPage >= total) {
    pageSizeTemp = total;
  }
  let showIndexTemp = 1;
  if (indexPage > 1) {
    showIndexTemp = indexPage * pageSize - pageSize;
  }

  useEffect(() => {
    if (provinceSelectted) {
      setDataSelect(data.filter(el => el.shipping_address?.address_infor?.province_gso_id == provinceSelectted.gso_id && el.warehouse_processing_state === WAREHOUSE_PROCESSING_STATE.WAREHOUSE_PROCESSING_STATE_WAITING))
    }
    if (!provinceSelectted) {
      setDataSelect([])
    }
  }, [provinceSelectted])


  const isDisplayCheckbox = () => {
    return state === WAREHOUSE_PROCESSING_STATE.WAREHOUSE_PROCESSING_STATE_WAITING ||
      state === WAREHOUSE_PROCESSING_STATE.ALL;
  }

  useEffect(() => {
    if (dataSelect.length == 0 && provinceSelectted) {
      Toast(t('no_orders_arrived', { provinceName: provinceSelectted?.name }), "info")
      setProvince(undefined)
    }
  }, [dataSelect])

  return (
    <div className='h-8 min-w-[440px] flex-none px-1.5 flex justify-between items-center bg-gray-50 border-b border-gray-100 text-gray-700'>
      <div className='flex flex-row space-x-2 items-center'>
        {isDisplayCheckbox() &&
          <FilterOrderByProvince
            province={provinceSelectted}
            onSelect={(item) => {
              setProvince(item)
            }}
            setCheckAll={setCheckAll}
          />}
        <ButtonIcon
          size='xxs'
          icon='refresh-outline'
          className='h-7 w-7 flex items-center justify-center text-gray-700'
          onClick={() => onRefresh()}
        />

      </div>
      {total > 0 && (
        <div className='flex flex-row items-center'>
          <span className='text-xs mr-2 text-gray-800'>
            {showIndexTemp}-{pageSizeTemp} {t('of')} {total} {t('label_orders')}
          </span>
          <ButtonIcon icon='arrowleft' onClick={onPrev} size='xs' className='bg-gray-50'
            disabled={indexPage === 1}
          />
          <ButtonIcon icon='arrowright' onClick={onNext} size='xs' className='bg-gray-50'
            disabled={pageSize * indexPage >= total}
          />
        </div>
      )}
    </div>
  );
});
