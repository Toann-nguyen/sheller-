
import classNames from 'classnames';
import { ADVANCE_REFUND_MONEY_STATUS } from 'core-model';
import { useApproveAdvancedOrderContext } from 'core-modules';
import { observer } from 'mobx-react';
import { useTranslation } from 'react-i18next';
import { Colors } from 'web-assets';
import { IconBase } from 'web-components';

export const ApproveAdvancedOrderFilerDefault = observer(() => {
    const [t, i18n, ready] = useTranslation("payment-order");
    const { filter, onRefresh } = useApproveAdvancedOrderContext()

    const dataFilter = [
        {
            id: ADVANCE_REFUND_MONEY_STATUS.STATUS_APPROVAL,
            name: t('pending_approval'),
            color: Colors.yellow[100],
            colorText: Colors.yellow[400],
        },
        {
            id: ADVANCE_REFUND_MONEY_STATUS.STATUS_APPROVAL_APPROVED,
            name: t('accepted'),
            color: Colors.green[100],
            colorText: Colors.green[400],
        },
        {
            id: ADVANCE_REFUND_MONEY_STATUS.STATUS_APPROVAL_REJECTED,
            name: t('decline'),
            color: Colors.red[100],
            colorText: Colors.red[400],
        },
    ]

    const onSelectStatus = (item) => {
        if (filter.status?.includes(item.id)) {
            filter.status = filter.status.filter(x => x != item.id);
        } else {
            filter.status = [...filter.status || [], item.id]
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
                        <button
                            key={index}
                            className={classNames(
                                'flex items-center justify-center py-1 px-[10px] rounded-full',
                                { 'bg-gray-100 ': !filter!.status?.includes(item.id) },
                            )}
                            style={filter?.status?.includes(item.id) ? { backgroundColor: item.color, color: item.colorText } : {}}

                            onClick={() => {
                                onSelectStatus(item)
                            }}
                        >
                            <span
                                className={classNames(
                                    'text-lmd text-blue-600',
                                    { 'text-gray-500': !filter!.status?.includes(item.id) },
                                )}
                                style={filter?.status?.includes(item.id) ? { color: item.colorText } : {}}

                            >
                                {item.name}
                            </span>
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
});
