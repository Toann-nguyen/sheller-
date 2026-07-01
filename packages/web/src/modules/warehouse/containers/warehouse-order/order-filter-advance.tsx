import { OrderWarehouseListContext, OrderWarehouseListContextType } from 'core-modules';
import { ORDER_WAREHOUSE_STATUS } from 'core-server';
import { observer } from 'mobx-react';
import { useContext } from 'react';
import { useTranslation } from 'react-i18next';
import { Colors } from 'web-assets';
import { IconBase } from 'web-components';
import { FilterSelectUsersCreated } from './filter-order-warehouse/filter-select-users-created';
import { FilterSelectUsersOrdered } from './filter-order-warehouse/filter-select-users-ordered';

export const OrderFilterAdvance = observer(() => {
    const [t, i18n, ready] = useTranslation('warehouse');
    const { filter, onRefresh, setFilter, isShowFilter } = useContext(OrderWarehouseListContext) as OrderWarehouseListContextType;
    const dataFilter = [
        {
            id: ORDER_WAREHOUSE_STATUS.STATUS_NEW.toString(),
            label: t('order_new'),
        },
        {
            id: ORDER_WAREHOUSE_STATUS.STATUS_FINISHED.toString(),
            label: t('order_complete'),
        },
        {
            id: ORDER_WAREHOUSE_STATUS.STATUS_CANCELED.toString(),
            label: t('order_cancel'),
        },
        {
            id: ORDER_WAREHOUSE_STATUS.STATUS_DRAFT.toString(),
            label: t('draft_bill'),
        },
    ];

    const onSelectStatus = (key) => {
        if (!filter.status) {
            filter.status = key;
        } else {
            if (filter?.status?.includes(key)) {
                let index = filter.status.indexOf(`${key},`)
                filter.status = index >= 0 ? filter.status.replace(`${key},`, '') : filter.status.replace(key, '')
            } else {
                filter.status = `${filter.status},${key}`;
            }
        }
        onRefresh();
    }

    return (
        <div className='flex flex-col w-full h-auto px-3 border-t-[1px] border-gray-100 pt-[10px]'>

            <div className='flex flex-row items-center mb-2'>
                <IconBase icon='collectmoney-outline' size={12} color={Colors.gray[500]} />
                <span className='text-lmd text-gray-500 ml-[2px] mr-3'>{t('order_by')}:</span>
                <div className="flex flex-row space-x-1 items-center">
                    <FilterSelectUsersOrdered />
                </div>
            </div>
            <div className='flex flex-row items-center mb-2'>
                <IconBase icon='collectmoney-outline' size={12} color={Colors.gray[500]} />
                <span className='text-lmd text-gray-500 ml-[2px] mr-3'>{t('created_by')}:</span>
                <div className="flex flex-row space-x-1 items-center">
                    <FilterSelectUsersCreated />
                </div>
            </div>

        </div>
    );
});
