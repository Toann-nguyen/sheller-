import { PackingRequirementsWarehouseContext, PackingRequirementsWarehouseContextType } from 'core-modules';
import { observer } from 'mobx-react';
import { useContext, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Colors } from 'web-assets';
import { IconBase } from 'web-components';
import { SelectEmployeeInWarehouse } from './select-employee-in-warehouse';

export const FilterSelectUsersCreated = observer(() => {
    const [t, i18n, ready] = useTranslation('warehouse');
    const { filter, onRefresh, setFilter, isShowFilter } = useContext(PackingRequirementsWarehouseContext) as PackingRequirementsWarehouseContextType;

    const [showAll, setAll] = useState(true);

    const onRemoveItem = (item) => {
        filter.users_created = filter?.users_created?.filter((x) => x !== item);
        filter.created_by_id = filter?.users_created?.map((x) => x.id).join(',');
        if (filter?.created_by_id?.length === 0) {
            setAll(true);
        }
        onRefresh();
    };

    const onSelectUser = (item) => {
        let check = filter?.users_created?.find((x) => x.id === item.id);
        if (!check) filter.users_created = [...filter!.users_created!, item];
        filter.created_by_id = filter?.users_created?.map((x) => x.id).join(',');
        onRefresh();
    };

    return (
        <div className='flex flex-row w-full items-center gap-2'>
            {showAll && filter?.users_created?.length === 0 && (
                <button
                    className='px-2 py-1 relative rounded-full bg-blue-50'
                    onClick={() => {
                        setAll(false);
                    }}
                >
                    <span className='text-lmd text-blue-600'>{t('any')}</span>
                    <div className='border border-blue-600 w-4 flex items-center justify-center h-4 rounded-full absolute z-10 -top-1 -right-1'>
                        <IconBase icon='close-outline' size={'12px'} color={Colors.blue[600]} />
                    </div>
                </button>
            )}
            {filter?.users_created?.length! > 0 && (
                <div className='gap-2 flex flex-row flex-none'>
                    {filter?.users_created?.map((item, index) => (
                        <div
                            key={index}
                            className='relative flex-none flex items-center px-2 py-1 rounded-full bg-blue-50 space-x-1.5'
                        >
                            <span className='line-clamp-1 text-blue-600'>{item.fullname}</span>
                            <button
                                onClick={() => {
                                    onRemoveItem(item);
                                }}
                                className='border border-blue-600 w-4 flex items-center justify-center h-4 rounded-full absolute z-10 -top-1 -right-1'
                            >
                                <IconBase icon='close-outline' size={'12px'} color={Colors.blue[600]} />
                            </button>
                        </div>
                    ))}
                </div>
            )}
            {!showAll && (
                <SelectEmployeeInWarehouse
                    excludeIds={filter?.users_created?.map((x) => x.id!)}
                    isFirstSearch={filter?.users_created?.length === 0}
                    onSelect={(item) => {
                        onSelectUser(item);
                    }}
                    onBlur={() => {
                        if (filter?.users_created?.length === 0) {
                            setAll(true);
                        }
                    }}
                />
            )}
        </div>
    );
});
