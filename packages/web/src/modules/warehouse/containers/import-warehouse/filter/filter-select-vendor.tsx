import { ImportWarehouseContext, ImportWarehouseContextType } from 'core-modules';
import { observer } from 'mobx-react';
import { useContext, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Colors } from 'web-assets';
import { IconBase } from 'web-components';
import { SelectVendor } from './select-vendor';

export const FilterSelectVendor = observer(() => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'import_list' });
    const { filter, onRefresh, setFilter } = useContext(ImportWarehouseContext) as ImportWarehouseContextType;
    const [showAll, setAll] = useState(true);

    const onRemoveItem = (item) => {
        filter.vendors = filter?.vendors?.filter((x) => x !== item);
        filter.vendor_id = filter?.vendors?.map((x) => x.id).join(',');
        if (filter?.vendor_id?.length === 0) {
            setAll(true);
        }
        onRefresh();
    };

    const onSelectWarehouse = (item) => {
        let check = filter?.vendors?.find((x) => x.id === item.id);
        if (!check) filter.vendors = [...filter!.vendors!, item];
        filter.vendor_id = filter?.vendors?.map((x) => x.id).join(',');
        onRefresh();
    };

    return (
        <div className='flex flex-row w-full items-center gap-2'>
            {showAll && filter?.vendors?.length === 0 && (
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
            {filter?.vendors?.length! > 0 && (
                <div className='gap-2 flex flex-row flex-none'>
                    {filter?.vendors?.map((item, index) => (
                        <div
                            key={index}
                            className='relative flex-none flex items-center px-2 py-1 rounded-full bg-blue-50 space-x-1.5'
                        >
                            <span className='line-clamp-1 text-blue-600'>{item.name}</span>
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
                <SelectVendor
                    excludeIds={filter?.vendors?.map((x) => x.id!)}
                    isFirstSearch={filter?.vendors?.length === 0}
                    onSelect={(item) => {
                        onSelectWarehouse(item);
                    }}
                    onBlur={() => {
                        if (filter?.vendors?.length === 0) {
                            setAll(true);
                        }
                    }}
                />
            )}
        </div>
    );
});
