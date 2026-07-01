import classNames from 'classnames';
import { REASON_EXPORT_TYPE } from 'core-model';
import { ExportWarehouseContext, ExportWarehouseContextType } from 'core-modules';
import { observer } from 'mobx-react';
import { useContext } from 'react';
import { useTranslation } from 'react-i18next';
import { Colors } from 'web-assets';
import { IconBase } from 'web-components';
import { FilterSelectEmployeeCreated } from './filter-select-employee-created';
import { FilterSelectUsersCreated } from './filter-select-users-created';

export const ExportWarehouseFilterAdvanceForCustomer = observer(() => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'export_list' });
    const { filter, onRefresh, setFilter, isShowFilter } = useContext(
        ExportWarehouseContext
    ) as ExportWarehouseContextType;

    const selectObjectFilter = [
        {
            id: REASON_EXPORT_TYPE.REASON_TYPE_CUSTOMER.toString(),
            label: t('customer')
        },
        {
            id: REASON_EXPORT_TYPE.REASON_TYPE_SHIP_VENDOR.toString(),
            label: t('shipping_partner')
        },
    ]

    const onSelectObjectTyp = (obj) => {
        if (filter.reason_type?.includes(obj)) {
        }
    }

    return (
        <div className='flex flex-col w-full h-auto px-3 border-t-[1px] border-gray-100 pt-[10px]'>

            <div className='flex flex-row items-center mb-2'>
                <IconBase icon='collectmoney-outline' size={12} color={Colors.gray[500]} />
                <span className='text-lmd text-gray-500 ml-[2px] mr-3'>{t('creater')}:</span>
                <div className='flex flex-row space-x-1 items-center'>
                    <FilterSelectUsersCreated />
                </div>
            </div>

            <div className='flex flex-row items-center mb-2'>
                <IconBase icon='collectmoney-outline' size={12} color={Colors.gray[500]} />
                <span className='text-lmd text-gray-500 ml-[2px] mr-3'>{t('warehouse_import')}:</span>
                <div className='flex flex-row space-x-1 items-center'>
                    <FilterSelectEmployeeCreated />
                </div>
            </div>

            <div className='flex flex-row items-center mb-2'>
                <IconBase icon='collectmoney-outline' size={12} color={Colors.gray[500]} />
                <span className='text-lmd text-gray-500 ml-[2px] mr-3'>{t('receiver')}:</span>
                <div className='flex flex-row space-x-1 items-center'>
                    <FilterSelectEmployeeCreated />
                </div>
            </div>
            <div className='flex flex-row items-center mb-2'>
                <IconBase icon='collectmoney-outline' size={12} color={Colors.gray[500]} />
                <span className='text-lmd text-gray-500 ml-[2px] mr-3'>{t('object')}:</span>
                <div className='flex flex-row space-x-1 items-center'>
                    {selectObjectFilter.map((item, index) => (
                        <button
                            key={index}
                            className={classNames(
                                'flex items-center justify-center py-1 px-[10px] rounded-full',
                                { 'bg-gray-100 ': !filter.reason_type?.includes(item.id) },
                                { 'bg-blue-50 ': filter.reason_type?.includes(item.id) }
                            )}
                            onClick={() => {
                                onSelectObjectTyp(item)
                            }}
                        >
                            <span
                                className={classNames(
                                    'text-lmd text-blue-600',
                                    { 'text-gray-500': !filter.reason_type?.includes(item.id) },
                                    { 'text-blue-600 font-medium': filter.reason_type?.includes(item.id) }
                                )}
                            >
                                {item.label}
                            </span>
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
});
