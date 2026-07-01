import classNames from 'classnames';
import { INVENTORY_EXPORT_STATUS } from 'core-model';
import { ExportWarehouseContext, ExportWarehouseContextType } from 'core-modules';
import { observer } from 'mobx-react';
import { useContext } from 'react';
import { useTranslation } from 'react-i18next';
import { Colors } from 'web-assets';
import { IconBase } from 'web-components';

export const WarehouseExportFilterContainer = observer(() => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'export_list' });
    const { filter, onRefresh, setFilter, isShowFilter } = useContext(
        ExportWarehouseContext
    ) as ExportWarehouseContextType;
    const dataFilter = [
        {
            id: INVENTORY_EXPORT_STATUS.STATUS_NEW,
            label: t('bill_new')
        },
        {
            id: INVENTORY_EXPORT_STATUS.STATUS_IN_PROGRESS,
            label: t('bill_inprogress')
        },
        {
            id: INVENTORY_EXPORT_STATUS.STATUS_FINISHED,
            label: t('bill_complete')
        },
        {
            id: INVENTORY_EXPORT_STATUS.STATUS_DRAFT,
            label: t('darft')
        },
        {
            id: INVENTORY_EXPORT_STATUS.STATUS_CANCELED,
            label: t('bill_cancel')
        }
    ];

    const onSelectStatus = (item) => {
        if (filter.status?.includes(item.id)) {
            filter.status = filter.status.filter(x => x != item.id);
        } else {
            filter.status = [...filter.status || [], item.id]
        }
        onRefresh();
    }

    return (
        <div className='flex flex-col w-full h-auto px-3 border-t-[1px] border-gray-100 pt-[10px]'>
            <div className='flex flex-row items-center mb-2'>
                <IconBase icon='diamond-outline' size={12} color={Colors.gray[500]} />
                <span className='text-lmd text-gray-500 ml-[2px] mr-3'>{t('status')}:</span>
                <div className='flex flex-row items-center space-x-2'>
                    {dataFilter.map((item, index) => (
                        <button
                            key={index}
                            className={classNames(
                                'flex items-center justify-center py-1 px-[10px] rounded-full',
                                { 'bg-gray-100 ': !filter.status?.includes(item.id) },
                                { 'bg-blue-50 ': filter.status?.includes(item.id) }
                            )}
                            onClick={() => {
                                onSelectStatus(item)
                            }}
                        >
                            <span
                                className={classNames(
                                    'text-lmd text-blue-600',
                                    { 'text-gray-500': !filter.status?.includes(item.id) },
                                    { 'text-blue-600 font-medium': filter.status?.includes(item.id) }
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
