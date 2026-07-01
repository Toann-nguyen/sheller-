import { useSaleOrdersContext } from 'core-modules';
import { WAREHOUSE_PROCESSING_STATE } from 'core-server';
import { observer } from 'mobx-react';
import { useTranslation } from 'react-i18next';
import { ButtonIcon } from 'web-components';

interface IProps {
  state?: WAREHOUSE_PROCESSING_STATE;
}
export const FilterToolbarSaleOrdersCustom = observer(({ state }: IProps) => {
  const [t, i18n, ready] = useTranslation('warehouse-process-order', { keyPrefix: 'list' });
  const { indexPage, pageSize, onRefresh, filter, total, onNext, onPrev, data, dataSelect, setDataSelect, onDelete } = useSaleOrdersContext();
  let pageSizeTemp = pageSize * indexPage;
  if (pageSize * indexPage >= total) {
    pageSizeTemp = total;
  }
  let showIndexTemp = 1;
  if (indexPage > 1) {
    showIndexTemp = indexPage * pageSize - pageSize;
  }

  return (
    <div className='h-8 min-w-[440px] flex-none px-1.5 flex justify-between items-center bg-gray-50 border-b border-gray-100 text-gray-700'>
      <div className='flex flex-row space-x-2 items-center'>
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
