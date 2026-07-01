import { SaleReportTabContentContext, SaleReportTabContentContextType } from 'core-modules';
import { observer } from 'mobx-react';
import { useContext, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Colors } from 'web-assets';
import { IconBase } from 'web-components';
import { DropdownSelectOrderSource } from './dropdown-selection-order-source';

export const FilterSelecOrderSource = observer(() => {
    const [t, i18n, ready] = useTranslation('sale-report');
    const { filter, onRefresh } = useContext(SaleReportTabContentContext) as SaleReportTabContentContextType;
    const [showAll, setAll] = useState(true);

    const onRemoveItem = (item) => {
        filter.source_select = filter?.source_select?.filter((x) => x !== item);
        filter.source_type = filter?.source_select?.map((x) => x.id).join(',');
        if (filter?.source_type?.length === 0) {
            setAll(true);
        }
        onRefresh();
    };

    const onSelectUser = (item) => {
        let check = filter?.source_select?.find((x) => x.id === item.id);
        if (!check) filter.source_select = [...filter!.source_select!, item];
        filter.source_type = filter?.source_select?.map((x) => x.id).join(',');
        onRefresh();
    };

    return (
        <div className='flex flex-row w-full items-center gap-2'>
            {showAll && filter?.source_select?.length === 0 && (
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
            {filter?.source_select?.length! > 0 && (
                <div className='gap-2 flex flex-row flex-none'>
                    {filter?.source_select?.map((item, index) => (
                        <div
                            key={index}
                            className='px-2 py-1 space-x-2 flex flex-row items-center text-lmd relative rounded-full bg-blue-50'
                        >
                            <span className='line-clamp-1 text-blue-600'>{item.name}</span>
                            <button
                                onClick={() => {
                                    onRemoveItem(item);
                                }}
                                className=''
                            >
                                <IconBase icon='close-outline' size={'16px'} color={Colors.blue[600]} />
                            </button>
                        </div>
                    ))}
                </div>
            )}
            {!showAll && (
                <DropdownSelectOrderSource
                    isFirstSearch={filter?.source_select?.length === 0}
                    onSelect={(item) => {
                        onSelectUser(item);
                    }}
                    onBlur={() => {
                        if (filter?.source_select?.length === 0) {
                            setAll(true);
                        }
                    }}
                />
            )}
        </div>
    );
});
