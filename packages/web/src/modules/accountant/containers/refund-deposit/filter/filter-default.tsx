import classNames from 'classnames';
import { DepositCategories } from 'core-model';
import { useRefundDepoBillContext } from 'core-modules';
import { observer } from 'mobx-react';
import { useTranslation } from 'react-i18next';
import { Colors } from 'web-assets';
import { IconBase } from 'web-components';

export const RefundDepositBillFilterDefault = observer(() => {
    const [t] = useTranslation("accountant", { keyPrefix: "refund_deposit" });
    const { filter, onRefresh, setFilter, isShowFilter } = useRefundDepoBillContext();
    const dataFilter = [
        {
            id: DepositCategories.ORDER,
            label: t('order'),
        },
        {
            id: DepositCategories.CONTRACT,
            label: t('contract'),
        },
    ];

    const onSelectpurpose = (key) => {
        if (filter?.type?.includes(key)) {
            filter!.type = filter?.type.filter(x => x !== key);
        } else {
            filter!.type = [...filter?.type || [], key];
        }
        onRefresh();
    }

    return (
        <div className='flex flex-col w-full h-auto px-3 border-t-[1px] border-gray-100 pt-[10px]'>
            <div className='flex flex-row items-center mb-2'>
                <IconBase icon='diamond-outline' size={12} color={Colors.gray[500]} />
                <span className='text-lmd text-gray-500 ml-[2px] mr-3'>{t('type')}:</span>
                <div className='flex flex-row items-center space-x-2'>
                    {dataFilter.map((item, index) => (
                        <button
                            key={index}
                            className={classNames(
                                'flex items-center justify-center py-1 px-[10px] rounded-full',
                                { 'bg-gray-100 ': !filter!.type?.includes(item.id) },
                                { 'bg-blue-50 ': filter!.type?.includes(item.id) }
                            )}
                            onClick={() => {
                                onSelectpurpose(item.id)
                            }}
                        >
                            <span
                                className={classNames(
                                    'text-lmd text-blue-600',
                                    { 'text-gray-500': !filter!.type?.includes(item.id) },
                                    { 'text-blue-600 font-medium': filter!.type?.includes(item.id) }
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
