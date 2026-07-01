import { observer } from 'mobx-react';
import { useTranslation } from 'react-i18next';
import { TextIcon } from 'src/based/components/common/text-icon';
import { FilterSelectWarehouse } from './filter-select-warehouse';

export const LocationManagementFilterDefaultContainer = observer(() => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'location_management' });
    return (
        <div className='w-full border-t px-3 py-2 border-gray-100 space-y-[6px]'>
            <div className='w-full space-x-3 flex flex-row items-center'>
                <div className="flex-none">
                    <TextIcon size='medium' label={t('warehouse') + ':'} icon='collectmoney-outline' />
                </div>
                <FilterSelectWarehouse />
            </div>
        </div>
    );
});
