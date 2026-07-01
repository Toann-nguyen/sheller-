import { ShippingQuotesContext, ShippingQuotesContextType } from 'core-modules';
import { observer } from 'mobx-react';
import { useContext, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Colors } from 'web-assets';
import { IconBase } from 'web-components';
import { SelectWarehouseVariant3 } from 'web-container';

export const FilterSelectWarehouseHandle = observer(() => {
    const [t, i18n, ready] = useTranslation('shipping', { keyPrefix: 'shipping_process_and_quoting' });
    const { filter, onRefresh, setFilter } = useContext(ShippingQuotesContext) as ShippingQuotesContextType
    const [showAll, setAll] = useState(true);

    const onRemoveItem = (item) => {
        filter.warehouse = filter?.warehouse?.filter((x) => x !== item);
        filter.to_warehouse_id = filter?.warehouse?.map((x) => x.id).join(',');
        if (filter?.to_warehouse_id?.length === 0) {
            setAll(true);
        }
        onRefresh();
    };

    const onSelectWarehouse = (item) => {
        let check = filter?.warehouse?.find((x) => x.id === item.id);
        if (!check) filter.warehouse = [...filter!.warehouse!, item];
        filter.to_warehouse_id = filter?.warehouse?.map((x) => x.id).join(',');
        onRefresh();
    };

    return (
        <div className='flex flex-row w-full items-center gap-2'>
            {showAll && filter?.warehouse?.length === 0 && (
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
            {filter?.warehouse?.length! > 0 && (
                <div className='gap-2 flex flex-row flex-none'>
                    {filter?.warehouse?.map((item, index) => (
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
                <SelectWarehouseVariant3
                    excludeIds={filter?.warehouse?.map((x) => x.id!)}
                    isFirstSearch={filter?.warehouse?.length === 0}
                    onSelect={(item) => {
                        onSelectWarehouse(item);
                    }}
                    onBlur={() => {
                        if (filter?.warehouse?.length === 0) {
                            setAll(true);
                        }
                    }}
                />
            )}
        </div>
    );
});
