
import { OBJECT_EXPORT_TYPE } from 'core-server';
import { observer } from 'mobx-react';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { SelectSalePoint } from 'src/based/containers/select-sale-point';
import { Colors } from 'web-assets';
import { IconBase } from 'web-components';

interface IProps {
  filter?: any;
}

export const FilterSelectSalePoint = observer(({ filter }: IProps) => {
  const [t, i18n, ready] = useTranslation('order', { keyPrefix: 'item_order' });
  const [showAll, setAll] = useState(true);

  const onRemoveItem = (item) => {
    filter.object_export_info = filter?.object_export_info?.filter((x) => x !== item);
    filter.object_export_ids = filter?.object_export_info?.map((x) => x.id).join(',');
    if (filter?.object_export_info?.length === 0) {
      filter.object_export_type = undefined;
      setAll(true);
    }
  };

  const onSelect = (item) => {
    let check = filter?.object_export_info?.find((x) => x.id === item.id);
    if (!check) filter.object_export_info = [...filter!.object_export_info!, item];
    filter.object_export_type = OBJECT_EXPORT_TYPE.SALE_POINT;
    filter.object_export_ids = filter?.object_export_info?.map((x) => x.id).join(',');
  };


  return (
    <div className='flex flex-row space-x-2.5 w-full items-center'>
      {showAll && filter?.object_export_info?.length === 0 && (
        <div className='flex flex-col items-start'>
          <button
            className='flex items-center h-6 gap-2.5 pl-2 pr-[11px] py-1 relative rounded-full bg-blue-50'
            onClick={() => {
              setAll(false);
            }}
          >
            <span className='text-lmd text-blue-600'>{t('all')}</span>
            {/* <div className='w-4 flex items-center justify-center h-4  absolute z-10 -top-1 -right-1'> */}
            <IconBase icon='close-outline' size={'16px'} color={Colors.gray[500]} />
            {/* </div> */}
          </button>
        </div>
      )}
      {filter?.object_export_info?.length! > 0 && (
        <div className='gap-2 flex flex-row'>
          {filter?.object_export_info?.map((item, index) => {
            return (
              <div
                key={index}
                className='relative w-full flex items-center h-6 gap-2.5 text-ellipsis pl-2 pr-[11px] py-1 rounded-full bg-blue-50 space-x-1.5'
              >
                <span className='line-clamp-1 text-blue-600 whitespace-nowrap max-w-[150px]'>{item?.name}</span>
                <button
                  onClick={() => {
                    onRemoveItem(item);
                  }}
                  className='w-4 flex items-center justify-center h-4 '
                >
                  <IconBase icon='close-outline' size={'16px'} color={Colors.gray[500]} />
                </button>
              </div>
            )
          })}
        </div>
      )}
      {!showAll && (
        <SelectSalePoint
          isFirstSearch={true}
          onSelect={(item) => {
            onSelect(item);
          }}
          onBlur={() => {
            if (filter?.object_export_ids?.length === 0) {
              setAll(true);
            }
          }}
          excludeIds={filter?.object_export_ids}
        />
      )}
    </div>
  );
});
