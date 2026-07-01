import classNames from "classnames";
import { INVENTORY_EXPORT_STATUS } from "core-model";
import { useCreatePaymentOrderBillContext } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";

export const HeaderTitle = observer(() => {
    const [t, i18n, ready] = useTranslation('payment-order');
    const { data } = useCreatePaymentOrderBillContext()

    const dataStep = [
        { key: 1, label: t('create_receipt') },
        { key: 2, label: t('approval') },
        { key: 3, label: t('pay_money') },
        { key: 4, label: t('complete') },
    ]

    return <div className="w-full h-[92px] px-4 flex flex-row justify-between items-center border-dashed border-b-2 relative">
        <div className="w-[165px] h-[78px] flex flex-col flex-none justify-center">
            <span className='font-medium text-llg px-[9px]'>#{data.code ? data.code : ""}</span>
        </div>
        <div className="flex flex-col justify-center items-center space-y-1">
            <span className='text-[20px] font-[600] text-black uppercase'>{t('payment_request')}</span>
        </div>
        <div className="flex flex-row items-center space-x-1">
            {dataStep.map((item, index) =>
                <div key={index} className="flex flex-row items-center space-x-1">
                    <div className={classNames('w-4 h-4 rounded-full flex text-center justify-center border border-gray-400',
                        { ' bg-blue-600 border-0': (data?.step! >= (item.key || INVENTORY_EXPORT_STATUS.STATUS_DRAFT)) })}>
                        <span className={classNames('text-sm text-gray-900',
                            { ' text-white': (data?.step! >= (item.key || INVENTORY_EXPORT_STATUS.STATUS_DRAFT)) })}>
                            {item.key}
                        </span>
                    </div>
                    <span className={classNames('text-lxs',
                        { ' text-blue-600': (data?.step! >= (item.key || INVENTORY_EXPORT_STATUS.STATUS_DRAFT)) }
                    )}>
                        {item.label}
                    </span>
                    {(item.key < 3) &&
                        <div className='w-[18px] border border-gray-500'></div>
                    }
                </div>
            )}
        </div>
    </div>
})