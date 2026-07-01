import { useCreatePromotionsContext } from 'core-modules';
import { observer } from 'mobx-react';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Colors } from 'web-assets';
import { IconBase } from 'web-components';
import { SelectGroupCustomerContainer } from 'web-container';

export const SelectGroupCustomerApply = observer(() => {
    const [t, i18n, ready] = useTranslation('promotion');
    const { data } = useCreatePromotionsContext();
    const [showAll, setAll] = useState(true);

    const onRemoveItem = (item) => {
        data.group_customer_apply = data.group_customer_apply?.filter((x) => x !== item);
        // filter.check_id = data.group_customer_apply?.map((x) => x.id).join(',');
        // if (filter?.check_id?.length === 0) {
        //     setAll(true);
        // }

    };

    const onSelectGroupCustomer = (item) => {
        let check = data.group_customer_apply?.find((x) => x.id === item.id);
        if (!check) data.group_customer_apply = [...data.group_customer_apply!, item];
        // filter.check_id = filter?.users?.map((x) => x.id).join(',');

    };

    return (
        <div className='flex flex-row space-x-[10px] w-full items-center'>
            {showAll && data.group_customer_apply?.length === 0 && (
                <div className='flex flex-col items-start'>
                    <button
                        className='flex pl-2 pr-[11px] py-1  rounded-full bg-blue-50'
                        onClick={() => {
                            setAll(false);
                        }}
                    >
                        <span className='text-lmd text-blue-600'>{t('all')}</span>
                        <div className=' flex items-center justify-center pl-1 '>
                            <IconBase icon='close-outline' size={'16px'} color={Colors.blue[600]} />
                        </div>
                    </button>
                </div>
            )}
            {data.group_customer_apply?.length! > 0 && (
                <div className='gap-2 flex flex-row'>
                    {data.group_customer_apply?.map((item, index) => (
                        <div
                            key={index}
                            className=' w-full flex items-center text-ellipsis pl-2 pr-[11px] py-1 rounded-full bg-blue-50 space-x-1.5'
                        >
                            <span className='line-clamp-1 text-blue-600 whitespace-nowrap'>{item.name}</span>
                            <button
                                onClick={() => {
                                    onRemoveItem(item);
                                }}
                                className=' flex items-center justify-center '
                            >
                                <IconBase icon='close-outline' size={'16px'} color={Colors.blue[600]} />
                            </button>
                        </div>
                    ))}
                </div>
            )}

            {!showAll && (
                <SelectGroupCustomerContainer
                    isFirstSearch={data.group_customer_apply?.length === 0}
                    onSelect={(item) => {
                        onSelectGroupCustomer(item);
                    }}
                    onBlur={() => {
                        if (data.group_customer_apply?.length === 0) {
                            setAll(true);
                        }
                    }}
                />
            )}
        </div>
    );
});
