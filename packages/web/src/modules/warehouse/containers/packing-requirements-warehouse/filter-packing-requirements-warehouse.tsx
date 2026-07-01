import classNames from "classnames";
import { PACKING_REQUIREMENTS_WAREHOUSE_STATUS } from "core-model";
import { PackingRequirementsWarehouseContext, PackingRequirementsWarehouseContextType } from "core-modules";
import { observer } from "mobx-react";
import { useContext } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { IconBase } from "web-components";

export const FilterPackingRequirementsWareHouse = observer(() => {
    const [t, i18n, ready] = useTranslation('packing_requirements');
    const { filter, onRefresh, setFilter, isShowFilter } = useContext(PackingRequirementsWarehouseContext) as PackingRequirementsWarehouseContextType;
    const dataFilter = [
        {
            id: PACKING_REQUIREMENTS_WAREHOUSE_STATUS.STATUS_WAIT_ACCEPTANCE,
            label: t('wait_approve'),
        },
        {
            id: PACKING_REQUIREMENTS_WAREHOUSE_STATUS.STATUS_ACCEPTED,
            label: t('approved'),
        },
        {
            id: PACKING_REQUIREMENTS_WAREHOUSE_STATUS.STATUS_DISCUSSING,
            label: t('exchange'),

        },
        {
            id: PACKING_REQUIREMENTS_WAREHOUSE_STATUS.STATUS_CANCELED,

            label: t('cancel'),
        },
        {
            id: PACKING_REQUIREMENTS_WAREHOUSE_STATUS.STATUS_REFUSE,
            label: t('refuse'),
        },
        {
            id: PACKING_REQUIREMENTS_WAREHOUSE_STATUS.STATUS_DRAFT,

            label: t('draft'),
        },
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
                        <button key={index}
                            className={classNames(
                                'flex items-center justify-center py-1 px-[10px] rounded-full',
                                { 'bg-gray-100 ': !filter?.status?.includes(item.id) },
                                { 'bg-blue-50 ': filter?.status?.includes(item.id) }
                            )}
                            onClick={() => {
                                onSelectStatus(item)
                            }}
                        >
                            <span
                                className={classNames(
                                    'text-lmd text-blue-600',
                                    { 'text-gray-500': !filter?.status?.includes(item.id) },
                                    { 'text-blue-600 font-medium': filter?.status?.includes(item.id) }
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
