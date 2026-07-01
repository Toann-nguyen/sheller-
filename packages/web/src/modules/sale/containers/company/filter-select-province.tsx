import { CompanyContext, CompanyContextType } from 'core-modules';
import { observer } from 'mobx-react';
import { useContext, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Colors } from 'web-assets';
import { IconBase } from 'web-components';
import { SelectProvince } from 'web-container';

export const FilterSelectProvince = observer(() => {
    const [t, i18n, ready] = useTranslation('company', { keyPrefix: 'list' });
    const { filter, onRefresh, setFilter } = useContext(CompanyContext as any) as CompanyContextType;
    const [showAll, setAll] = useState(true);

    const onRemoveItem = (item) => {
        filter.province = filter?.province?.filter((x) => x !== item);
        filter.province_gso_id = filter?.province?.map((x) => x.id).join(',');
        if (filter?.province_gso_id?.length === 0) {
            setAll(true);
        }
    };

    const onSelectProvince = (item) => {
        let check = filter?.province?.find((x) => x.province_gso_id === item.gso_id);
        if (!check) filter.province = [...filter!.province!, {...item, province_gso_id: item.gso_id}];
        filter.province_gso_id = filter?.province?.map((x) => x.province_gso_id).join(',');
    };
    

    return (
        <div className='flex flex-row space-x-2.5 w-full items-center'>
            {showAll && filter?.province?.length === 0 && (
                <div className='flex flex-col items-start'>
                    <button
                        className='flex items-center h-6 gap-2.5 pl-2 pr-[11px] py-1 relative rounded-full bg-blue-50'
                        onClick={() => {
                            setAll(false);
                        }}
                    >
                        <span className='text-lmd text-blue-600'>{t('all')}</span>
                        {/* <div className='w-4 flex items-center justify-center h-4  absolute z-10 -top-1 -right-1'> */}
                            <IconBase icon='close-outline' size={'16px'} color={Colors.gray[500]} />
                        {/* </div> */}
                    </button>
                </div>
            )}
            {filter?.province?.length! > 0 && (
                <div className='gap-2 flex flex-row'>
                    {filter?.province?.map((item, index) => {
                        return (
                            <div
                                key={item.id}
                                className='relative w-full flex items-center h-6 gap-2.5 text-ellipsis pl-2 pr-[11px] py-1 rounded-full bg-blue-50 space-x-1.5'
                            >
                                <span className='line-clamp-1 text-blue-600 whitespace-nowrap'>{item.name}</span>
                                <button
                                    onClick={() => {
                                        onRemoveItem(item);
                                    }}
                                    className='w-4 flex items-center justify-center h-4 '
                                >
                                    <IconBase icon='close-outline' size={'16px'} color={Colors.gray[500]} />
                                </button>
                            </div>
                        )
                    })}
                </div>
            )}
            {!showAll && (
                <SelectProvince
                    isFirstSearch={filter?.province?.length === 0}
                    onSelect={(item) => {
                        onSelectProvince(item);
                    }}
                    onBlur={() => {
                        if (filter?.province?.length === 0) {
                            setAll(true);
                        }
                    }}
                />
            )}
        </div>
    );
});
