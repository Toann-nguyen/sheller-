import classNames from 'classnames';
import { DepositStatus } from 'core-model';
import { useRefundDepoBillContext } from 'core-modules';
import { observer } from 'mobx-react';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Colors } from 'web-assets';
import { ButtonBase, IconBase } from 'web-components';

export const FilterAdvanceTabAll = observer(() => {
    const [t] = useTranslation("accountant", { keyPrefix: "refund_deposit" });
    const { filter, onRefresh, setFilter, isShowFilter } = useRefundDepoBillContext();
    const [listScreenType, setListScreenType] = useState<string>(`${DepositStatus.DEPOSIT},${DepositStatus.REFUNDED},${DepositStatus.CANCELLED}`);

    const dataFilter = [
        {
            id: DepositStatus.DEPOSIT,
            label: t('deposited'),
        },
        {
            id: DepositStatus.REFUNDED,
            label: t('refunded'),
        },
        {
            id: DepositStatus.CANCELLED,
            label: t('cancelled'),
        },
    ];

    useEffect(() => {
        filter!.screen = listScreenType
        onRefresh()
    }, [])

    const onSelectpurpose = (key: string) => {
        if (listScreenType?.includes(key)) {
            let keyList = listScreenType.split(',')
            setListScreenType(keyList.filter(x => x !== key).join(','))
        } else {
            setListScreenType([...listScreenType?.split(',') || [], key].join(','))
        }
    }

    const onRemoveAdvanceFilter = () => {
        setListScreenType("")
    }

    const onApllyFilter = () => {
        filter!.screen = listScreenType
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
                                { 'bg-gray-100 ': !listScreenType?.includes(item.id) },
                                { 'bg-blue-50 ': listScreenType?.includes(item.id) }
                            )}
                            onClick={() => {
                                onSelectpurpose(item.id)
                            }}
                        >
                            <span
                                className={classNames(
                                    'text-lmd text-blue-600',
                                    { 'text-gray-500': !listScreenType?.includes(item.id) },
                                    { 'text-blue-600 font-medium': listScreenType?.includes(item.id) }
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
