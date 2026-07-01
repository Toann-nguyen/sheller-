import { ImportReportTabContentContext, ImportReportTabContentContextType } from 'core-modules';
import { observer } from 'mobx-react';
import { useContext, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Colors } from 'web-assets';
import { IconBase } from 'web-components';
import { DropDownSelectProduct } from '../../sale-report/filter/dropdown-selection-product';


export const FilterSelectProduct = observer(() => {
    const [t, i18n, ready] = useTranslation('sale-report');
    const { filter, onRefreshTabContent } = useContext(ImportReportTabContentContext) as ImportReportTabContentContextType;
    const [showAll, setAll] = useState(true);

    const onRemoveItem = (item) => {
        filter.product_select = filter?.product_select?.filter((x) => x !== item);
        filter.product_id = filter?.product_select?.map((x) => x.id).join(',');
        if (filter?.product_id?.length === 0) {
            setAll(true);
        }
        onRefreshTabContent();
    };

    const onSelectUser = (item) => {
        let check = filter?.product_select?.find((x) => x.id === item.id);
        if (!check) filter.product_select = [...filter!.product_select!, item];
        filter.product_id = filter?.product_select?.map((x) => x.id).join(',');
        onRefreshTabContent();
    };

    return (
        <div className='flex flex-row w-full items-center gap-2'>
            {showAll && filter?.product_select?.length === 0 && (
                <button
                    className='px-2 py-1 space-x-2 flex flex-row items-center text-lmd relative rounded-full bg-blue-50'
                    onClick={() => {
                        setAll(false);
                    }}
                >
                    <span className='text-lmd text-blue-600'>{t('any')}</span>
                    <IconBase icon='close-outline' size={'16px'} color={Colors.blue[600]} />
                </button>
            )}
            {filter?.product_select?.length! > 0 && (
                <div className='gap-2 flex flex-row flex-none'>
                    {filter?.product_select?.map((item, index) => (
                        <div
                            key={index}
                            className='px-2 py-1 relative rounded-full bg-blue-50 space-x-2 flex flex-row items-center text-lmd'
                        >
                            <span className='line-clamp-1 text-blue-600'>{item.sku}</span>
                            <button
                                onClick={() => {
                                    onRemoveItem(item);
                                }}
                                className=' flex items-center justify-center'
                            >
                                <IconBase icon='close-outline' size={'16px'} color={Colors.blue[600]} />
                            </button>
                        </div>
                    ))}
                </div>
            )}
            {!showAll && (
                <DropDownSelectProduct
                    excludeIds={filter?.product_select?.map((x) => x.id!)}
                    isFirstSearch={filter?.product_select?.length === 0}
                    onSelect={(item) => {
                        onSelectUser(item);
                    }}
                    onBlur={() => {
                        if (filter?.product_select?.length === 0) {
                            setAll(true);
                        }
                    }}
                />
            )}
        </div>
    );
});
