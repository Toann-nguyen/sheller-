import classNames from "classnames";
import { APPROVE_REQ_TRANSFER_WAREHOUSE_STATUS } from "core-model";
import { ApproveReqTransferWarehouseContext, ApproveReqTransferWarehouseContextType } from "core-modules";
import { observer } from "mobx-react";
import { useContext } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { IconBase } from "web-components";

export const FilterApproveReqTransferWareHouse = observer(() => {
    const [t, i18n, ready] = useTranslation('approve-request-transfer');
    const { filter, onRefresh,  } = useContext(ApproveReqTransferWarehouseContext) as ApproveReqTransferWarehouseContextType;
    const dataFilter = [
        {
            id: APPROVE_REQ_TRANSFER_WAREHOUSE_STATUS.STATUS_WAIT_ACCEPTANCE,
            label: t('wait_approve'),
        },
        {
            id: APPROVE_REQ_TRANSFER_WAREHOUSE_STATUS.STATUS_ACCEPTED,
            label: t('approved'),
        },
        {
            id: APPROVE_REQ_TRANSFER_WAREHOUSE_STATUS.STATUS_DISCUSSING,
            label: t('exchange'),

        },
        {
            id: APPROVE_REQ_TRANSFER_WAREHOUSE_STATUS.STATUS_REFUSE,
            label: t('refuse'),
        }
    ];
    const onSelectStatus = (item) => {
        if (filter.status?.includes(item.id)) {
            filter.status = filter.status.filter(x => x != item.id);
        } else {
            filter.status = [...filter.status || [], item.id]
        }
        onRefresh();
    }

    return (
        <div className='flex flex-col w-full h-auto px-3 border-t border-gray-100 py-2.5'>
            <div className='flex items-center'>
                <IconBase icon='diamond-outline' size={12} color={Colors.gray[500]} />
                <span className='text-lmd text-gray-500 ml-0.5 mr-3'>{t('status')}:</span>
                <div className='flex flex-row items-center space-x-2'>
                    {dataFilter.map((item, index) => (
                        <button key={index}
                            className={classNames(
                                'flex items-center justify-center py-1 px-2.5 rounded-full',
                                { 'bg-gray-100 ': !filter?.status?.includes(item.id) },
                                { 'bg-blue-50 ': filter?.status?.includes(item.id) }
                            )}
                            onClick={() => {
                                onSelectStatus(item)
                            }}
                        >
                            <span
                                className={classNames(
                                    'text-lmd text-blue-600',
                                    { 'text-gray-500': !filter?.status?.includes(item.id) },
                                    { 'text-blue-600 font-medium': filter?.status?.includes(item.id) }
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
