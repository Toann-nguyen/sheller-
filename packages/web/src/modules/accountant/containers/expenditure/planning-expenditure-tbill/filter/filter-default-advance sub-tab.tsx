import { SpendingPlanContext, SpendingPlanContextType } from 'core-modules';
import { observer } from 'mobx-react';
import { useContext } from 'react';
import { useTranslation } from 'react-i18next';

export const ExpenseFilterAdvanceSubtab = observer(() => {
    const [t, i18n, ready] = useTranslation('accountant', { keyPrefix: 'list' });
    const { filter, onRefresh, } = useContext(SpendingPlanContext) as SpendingPlanContextType;

    const onRemoveAdvanceFilter = () => {

    }

    const onApllyFilter = () => {
        onRefresh();
    }

    return (
        <div className='flex flex-col w-full h-auto px-3 border-t-[1px] border-gray-100 pt-[10px]'>
            {/* <div className='flex flex-row items-center mb-2'>
                <IconBase icon='diamond-outline' size={12} color={Colors.gray[500]} />
                <span className='text-lmd text-gray-500 ml-[2px] mr-3'>{t('deadline')}:</span>
                <div className='flex flex-row items-center space-x-2'>
                    {dataFilter.map((item, index) => (
                        <button key={index}
                            className={classNames(
                                'flex items-center justify-center py-1 px-[10px] rounded-full',
                                { 'bg-gray-100 ': !filter.deadline?.includes(item.id) },
                                { 'bg-blue-50 ': filter.deadline?.includes(item.id) }
                            )}
                            onClick={() => {
                                onSelectFilter(item.id)
                            }}
                        >
                            <span
                                className={classNames(
                                    'text-lmd text-blue-600',
                                    { 'text-gray-500': !filter.deadline?.includes(item.id) },
                                    { 'text-blue-600 font-medium': filter.deadline?.includes(item.id) }
                                )}
                            >
                                {item.label}
                            </span>
                        </button>
                    ))}
                </div>
            </div> */}
            {/* <div className='flex flex-row items-center mb-2' >
                <IconBase icon='diamond-outline' size={12} color={Colors.gray[500]} />
                <span className='text-lmd text-gray-500 ml-[2px] mr-3'>{t('target')}:</span>
                <div className='flex flex-row items-center space-x-2'>
                    <FilterSelectUsers />
                </div>
            </div >
            <div className='flex flex-row items-center mb-2'>
                <IconBase icon='diamond-outline' size={12} color={Colors.gray[500]} />
                <span className='text-lmd text-gray-500 ml-[2px] mr-3'>{t('contact')}:</span>
                <div className='flex flex-row items-center space-x-2'>
                    <FilterSelectContact />
                </div>
            </div>
            <div className='flex flex-row items-center mb-2'>
                <IconBase icon='diamond-outline' size={12} color={Colors.gray[500]} />
                <span className='text-lmd text-gray-500 ml-[2px] mr-3'>{t('customer')}:</span>
                <div className='flex flex-row items-center space-x-2'>
                    <FilterSelectContact />
                </div>
            </div> */}
            {/* <div className='border-gray-100 border-t flex flex-row p-2 justify-end space-x-2'>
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
            </div> */}
        </div >
    )
})

