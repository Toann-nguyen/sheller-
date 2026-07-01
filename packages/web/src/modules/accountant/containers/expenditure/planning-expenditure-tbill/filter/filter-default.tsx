import classNames from 'classnames';
import { ExpenditureType } from 'core-model';
import { SpendingPlanContext, SpendingPlanContextType } from 'core-modules';
import { observer } from 'mobx-react';
import { useContext } from 'react';
import { useTranslation } from 'react-i18next';
import { Colors } from 'web-assets';
import { IconBase } from 'web-components';

export const ExpensePlanFilterDefault = observer(() => {
    const [t, i18n, ready] = useTranslation('accountant', { keyPrefix: 'list' });
    const { filter, onRefresh } = useContext(SpendingPlanContext) as SpendingPlanContextType;

    const dataFilter = [
        {
            id: ExpenditureType.UNPAY,
            label: t('not_yet_doneV2'),
            color: Colors.yellow[100],
            colorText: Colors.yellow[400],
        },
        {
            id: ExpenditureType.OVERDUE,
            label: t('overdue'),
            color: Colors.red[100],
            colorText: Colors.red[300],
        },
        {
            id: ExpenditureType.DONE,
            label: t('done'),
            color: Colors.green[50],
            colorText: Colors.green[600],
        },
        {
            id: ExpenditureType.CANCEL,
            label: t('cancel'),
            color: Colors.gray[200],
            colorText: Colors.gray[700],
        },

    ];

    const onSelectStatus = (key) => {
        if (filter?.status?.includes(key)) {
            filter!.status = filter?.status.filter(x => x !== key);
        } else {
            filter!.status = [...filter?.status || [], key];
        }
        onRefresh();
    }

    return (
        <div className='flex flex-col w-full h-auto px-3 border-t-[1px] border-gray-100 pt-[10px]'>
            <div className='flex flex-row items-center mb-2'>
                <IconBase icon='diamond-outline' size={12} color={Colors.gray[500]} />
                <span className='text-lmd text-gray-500 ml-[2px] mr-3'>{t('status')}:</span>
                <div className='flex flex-row items-center space-x-2'>
                    {dataFilter.map((item, index) => (
                        <button key={index}
                            className={classNames(
                                'flex items-center justify-center py-1 px-[10px] rounded-full',
                                { 'bg-gray-100 ': !filter?.status?.find(x => item.id === x) },

                            )}
                            style={filter?.status?.find(x => item.id === x) && { backgroundColor: item.color, color: item.colorText }}
                            onClick={() => {
                                onSelectStatus(item.id)
                            }}
                        >
                            <span
                                className={classNames(
                                    'text-lmd text-blue-600',
                                    { 'text-gray-500': !filter?.status?.find(x => item.id === x) },
                                    { 'font-medium': filter?.status?.find(x => item.id === x) }
                                )}
                                style={filter?.status?.find(x => item.id === x) && { color: item.colorText }}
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
