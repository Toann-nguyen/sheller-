import classNames from 'classnames';
import { DepositFilterStatus } from 'core-model';
import { useRefundDepoBillContext } from 'core-modules';
import { observer } from 'mobx-react';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Colors } from 'web-assets';
import { ButtonBase, IconBase } from 'web-components';

export const FilterAdvanceTabUnAll = observer(() => {
    const [t] = useTranslation("accountant", { keyPrefix: "refund_deposit" });
    const { filter, onRefresh, setFilter, isShowFilter } = useRefundDepoBillContext();
    const [listStatus, setListStatus] = useState<number[]>([DepositFilterStatus.ONTIME, DepositFilterStatus.OVERDUE]);

    const dataFilter = [
        {
            id: DepositFilterStatus.ONTIME,
            label: t('on_time'),
        },
        {
            id: DepositFilterStatus.OVERDUE,
            label: t('overdue'),
        },
    ];

    useEffect(() => {

    }, [])

    const onSelectpurpose = (key: number) => {
        if (listStatus?.includes(key)) {
            setListStatus(listStatus.filter(x => x !== key));
        } else {
            setListStatus([...listStatus || [], key]);
        }
    }

    const onRemoveAdvanceFilter = () => {
        setListStatus([])
    }

    const onApllyFilter = () => {
        filter!.status = undefined
        onRefresh();
    }

    return (
        <div className='flex flex-col w-full h-auto px-3 border-t-[1px] border-gray-100 pt-[10px]'>
            <div className='flex flex-row items-center mb-2'>
                <IconBase icon='diamond-outline' size={12} color={Colors.gray[500]} />
                <span className='text-lmd text-gray-500 ml-[2px] mr-3'>{t('status')}:</span>
                <div className='flex flex-row items-center space-x-2'>
                    {dataFilter.map((item, index) => (
                        <button
                            key={index}
                            className={classNames(
                                'flex items-center justify-center py-1 px-[10px] rounded-full',
                                { 'bg-gray-100 ': !listStatus?.includes(item.id) },
                                { 'bg-green-50 ': listStatus?.includes(item.id) && item.id === DepositFilterStatus.ONTIME },
                                { 'bg-red-50 ': listStatus?.includes(item.id) && item.id === DepositFilterStatus.OVERDUE },
                            )}
                            onClick={() => {
                                onSelectpurpose(item.id)
                            }}
                        >
                            <span
                                className={classNames(
                                    'text-lmd text-blue-600',
                                    { 'text-gray-500': !listStatus?.includes(item.id) },
                                    { 'text-green-400 font-medium ': listStatus?.includes(item.id) && item.id === DepositFilterStatus.ONTIME },
                                    { 'text-red-400 font-medium': listStatus?.includes(item.id) && item.id === DepositFilterStatus.OVERDUE },
                                )}
                            >
                                {item.label}
                            </span>
                        </button>
                    ))}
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
        </div>
    );
})
