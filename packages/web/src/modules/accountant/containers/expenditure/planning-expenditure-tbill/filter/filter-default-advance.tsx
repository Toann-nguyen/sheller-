import classNames from 'classnames';
import { SPENDING_PLANNING_PERIODIC } from 'core-model';
import { SpendingPlanContext, SpendingPlanContextType } from 'core-modules';
import { observer } from 'mobx-react';
import { useContext } from 'react';
import { useTranslation } from 'react-i18next';
import { Colors } from 'web-assets';
import { ButtonBase, IconBase } from 'web-components';
import { FilterSelectBenificiary } from './filter-select-benificiary';

export const ExpenseFilterAdvance = observer(() => {
    const [t, i18n, ready] = useTranslation('accountant', { keyPrefix: 'list' });
    const { filter, onRefresh, } = useContext(SpendingPlanContext) as SpendingPlanContextType;

    const dataFilter = [
        {
            id: SPENDING_PLANNING_PERIODIC.PERIODIC,
            label: t('allocation'),
        },
        {
            id: SPENDING_PLANNING_PERIODIC.NOT_PERIODIC,
            label: t('un_allocation'),
        },
    ];


    const onSelectFilter = (key) => {
        if (filter?.is_allocation?.includes(key)) {
            filter!.is_allocation = filter?.is_allocation.filter(x => x !== key);
        } else {
            filter!.is_allocation = [...filter?.is_allocation || [], key];
        }
    }

    const onRemoveAdvanceFilter = () => {
        filter!.is_allocation = [SPENDING_PLANNING_PERIODIC.NOT_PERIODIC, SPENDING_PLANNING_PERIODIC.PERIODIC];
        filter.receiver_id = undefined
        filter.receiver_type = undefined
    }

    const onApllyFilter = () => {
        onRefresh();
    }
    return (
        <div className='flex flex-col w-full h-auto px-3 border-t-[1px] border-gray-100 pt-[10px]'>
            <div className='flex flex-row items-center mb-2'>
                <IconBase icon='diamond-outline' size={12} color={Colors.gray[500]} />
                <span className='text-lmd text-gray-500 ml-[2px] mr-3'>{t('allocation')}:</span>
                <div className='flex flex-row items-center space-x-2'>
                    {dataFilter.map((item, index) => (
                        <button
                            key={index}
                            className={classNames(
                                'flex items-center justify-center py-1 px-[10px] rounded-full',
                                { 'bg-gray-100 ': !filter!.is_allocation?.includes(item.id) },
                                { 'bg-blue-50 ': filter!.is_allocation?.includes(item.id) }
                            )}
                            onClick={() => {
                                onSelectFilter(item.id)
                            }}
                        >
                            <span
                                className={classNames(
                                    'text-lmd text-blue-600',
                                    { 'text-gray-500': !filter!.is_allocation?.includes(item.id) },
                                    { 'text-blue-600 font-medium': filter!.is_allocation?.includes(item.id) }
                                )}
                            >
                                {item.label}
                            </span>
                        </button>
                    ))}
                </div>
            </div>
            <div className='flex flex-row items-center mb-2'>
                <IconBase icon='diamond-outline' size={12} color={Colors.gray[500]} />
                <span className='text-lmd text-gray-500 ml-[2px] mr-3'>{t('beneficiary')}:</span>
                <div className='flex flex-row items-center space-x-2'>
                    <FilterSelectBenificiary />
                </div>
            </div>
            <div className='border-gray-100 border-t flex flex-row p-2 justify-end space-x-2'>
                <ButtonBase
                    label={t('cancel_filter') || ''}
                    size='xs'
                    onClick={() => onRemoveAdvanceFilter()}
                    template='ActionBase'
                />
                <ButtonBase
                    label={t("apply") || ""}
                    size='xs'
                    onClick={() => onApllyFilter()}
                    template='ActionBlue'
                    iconLeft='complete'
                />
            </div>
        </div >
    )
})

