import { SpendingPlanContext, SpendingPlanContextType } from 'core-modules';
import { RecieverInformation } from 'core-server';
import { observer } from 'mobx-react';
import { useContext, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Colors } from 'web-assets';
import { IconBase } from 'web-components';
import { DropdownSelectBeneficiary } from '../common/dropdown-select-beneficiary';

export const FilterSelectBenificiary = observer(() => {
    const [t, i18n, ready] = useTranslation('accountant', { keyPrefix: 'list' });
    const { filter, onRefresh, } = useContext(SpendingPlanContext) as SpendingPlanContextType;
    const [showAll, setAll] = useState(true);
    const [dataSelect, setDataSelect] = useState<RecieverInformation>()

    const onRemoveItem = () => {
        setDataSelect(undefined)
        setAll(false)
    };

    const onSelectUser = (value) => {
        filter.receiver_id = value?.receiver_id
        filter.receiver_type = value?.receiver_type
        setDataSelect(value)
        setAll(true)
    };

    useEffect(() => {
        if (!filter.receiver_id) {
            setDataSelect(undefined)
            setAll(true)
        }
    }, [filter.receiver_id])

    return (
        <div className='flex flex-row w-full items-center gap-2'>
            {showAll && !dataSelect?.receiver_id &&
                <div className="flex flex-col items-start">
                    <button className="py-1 px-2 min-w-[90px] justify-center items-center flex flex-row space-x-1 rounded-full bg-blue-50"
                        onClick={() => { setAll(false) }}
                    >
                        <span className="text-lmd text-blue-600 font-medium">{t('all')}</span>
                        <IconBase icon="close-outline" size={16} color={Colors.gray[500]} />
                    </button>
                </div>
            }
            <div className='gap-2 flex flex-row flex-none'>
                {dataSelect?.receiver_id && <div
                    className='relative flex-none flex items-center px-2 py-1 rounded-full bg-blue-50 space-x-1'
                >
                    <span className='line-clamp-1 text-blue-600'>{dataSelect.receiver_name}</span>
                    <button
                        onClick={() => {
                            onRemoveItem();
                        }}
                        className=' w-4 flex items-center justify-center h-4 rounded-full'
                    >
                        <IconBase icon='close-outline' size={12} color={Colors.blue[600]} />
                    </button>
                </div>}
            </div>
            {!showAll && <DropdownSelectBeneficiary
                onSelect={(value) => {
                    onSelectUser(value)
                }}
                value={""}
            />}
        </div>
    )
});
