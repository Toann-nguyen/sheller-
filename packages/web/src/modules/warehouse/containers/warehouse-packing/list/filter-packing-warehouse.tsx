import classNames from "classnames";
import { PACKING_WAREHOUSE_STATUS } from "core-model";
import { PackingWarehouseContext, PackingWarehouseContextType } from "core-modules";
import { observer } from "mobx-react";
import { useContext } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { IconBase } from "web-components";

export const FilterPackingWareHouse = observer(() => {
    const [t, i18n, ready] = useTranslation('packing_warehouse');
    const { filter, onRefresh, setFilter, isShowFilter } = useContext(PackingWarehouseContext) as PackingWarehouseContextType;
    const [t2] = useTranslation('warehouse-packing', { keyPrefix: 'create_packing' });
    const dataStep = [
        { key: PACKING_WAREHOUSE_STATUS.STATUS_NEW, label: t2('create') },
        { key: PACKING_WAREHOUSE_STATUS.STATUS_PACK_CONFIGURATION, label: t2('config') },
        { key: PACKING_WAREHOUSE_STATUS.STATUS_CHECKING, label: t2('check') },
        { key: PACKING_WAREHOUSE_STATUS.STATUS_PACKING, label: t2('packing') },
        { key: PACKING_WAREHOUSE_STATUS.STATUS_COMPLETED, label: t2('complete') },
        { key: PACKING_WAREHOUSE_STATUS.STATUS_CANCELED, label: t2('cancel') },
        { key: PACKING_WAREHOUSE_STATUS.STATUS_DRAFT, label: t2('darft') }
    ]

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
                <IconBase icon='diamond-outline' size={12} color={Colors.gray[500]} />
                <span className='text-lmd text-gray-500 ml-[2px] mr-3'>{t('status')}:</span>
                <div className='flex flex-row items-center space-x-2'>
                    {dataStep.map((item, index) => (
                        <button key={index}
                            className={classNames(
                                'flex items-center justify-center py-1 px-[10px] rounded-full',
                                { 'bg-gray-100 ': !filter?.status?.includes(item.key.toString()) },
                                { 'bg-blue-50 ': filter?.status?.includes(item.key.toString()) }
                            )}
                            onClick={() => {
                                onSelectStatus(item.key.toString())
                            }}
                        >
                            <span
                                className={classNames(
                                    'text-lmd text-blue-600',
                                    { 'text-gray-500': !filter?.status?.includes(item.key.toString()) },
                                    { 'text-blue-600 font-medium': filter?.status?.includes(item.key.toString()) }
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
