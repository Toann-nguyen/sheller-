import classNames from 'classnames';
import { BillPaydateType } from 'core-model';
import { TemporaryRecieptBillInTabType, TemporaryRecieptBillInTabVContext } from 'core-modules';
import { observer } from 'mobx-react';
import { useContext } from 'react';
import { useTranslation } from 'react-i18next';
import { Colors } from 'web-assets';
import { IconBase } from 'web-components';

export const BillFilterDefaultTempReceiptInTab = observer(() => {
    const [t, i18n, ready] = useTranslation('accountant', { keyPrefix: 'list' });
    const { filter, onRefresh } = useContext(TemporaryRecieptBillInTabVContext) as TemporaryRecieptBillInTabType;
    const dataFilter = [
        {
            id: BillPaydateType.ON_TIME,
            label: t('on_time'),
        },
        {
            id: BillPaydateType.OVERDUE,
            label: t('overdue'),
        },
    ];

    const onSelectFilter = (key) => {
        if (filter?.collection_deadline?.includes(key)) {
            filter!.collection_deadline = filter?.collection_deadline.filter(x => x !== key);
        } else {
            filter!.collection_deadline = [...filter?.collection_deadline || [], key];
        }
        onRefresh();
    }

    return (
        <div className='flex flex-col w-full h-auto px-3 border-t-[1px] border-gray-100 pt-[10px]'>
            <div className='flex flex-row items-center mb-2'>
                <IconBase icon='diamond-outline' size={12} color={Colors.gray[500]} />
                <span className='text-lmd text-gray-500 ml-[2px] mr-3'>{t('deadline')}:</span>
                <div className='flex flex-row items-center space-x-2'>
                    {dataFilter.map((item, index) => (
                        <button key={index}
                            className={classNames(
                                'flex items-center justify-center py-1 px-[10px] rounded-full',
                                { 'bg-gray-100 ': !filter.collection_deadline?.includes(item.id) },
                                { 'bg-blue-50 ': filter.collection_deadline?.includes(item.id) }
                            )}
                            onClick={() => {
                                onSelectFilter(item.id)
                            }}
                        >
                            <span
                                className={classNames(
                                    'text-lmd text-blue-600',
                                    { 'text-gray-500': !filter.collection_deadline?.includes(item.id) },
                                    { 'text-blue-600 font-medium': filter.collection_deadline?.includes(item.id) }
                                )}
                            >
                                {item.label}
                            </span>
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
});
