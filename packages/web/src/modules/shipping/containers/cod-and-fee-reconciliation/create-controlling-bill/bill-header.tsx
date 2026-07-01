import classNames from "classnames";
import { FEE_CHECK_BILL_STATUS } from "core-model";
import { useCreateControllingBillsContext } from "core-modules";
import { observer } from "mobx-react";
import Barcode from "react-barcode";
import { useTranslation } from "react-i18next";
import { CompleteExport } from "src/modules/warehouse/components/export-warehouse/complete-export";

export const ControllingBillHeader = observer(() => {
    const [t, i18n, ready] = useTranslation('shipping', { keyPrefix: 'fee_and_code_reconciliation' });
    const { data, rejectBill } = useCreateControllingBillsContext()
    const dataStep = [
        { key: 1, label: t('add_new') },
        { key: 2, label: t('bill_inprogress') },
        { key: 3, label: t('bill_complete') },
    ]

    return <div className="w-full h-[92px] px-4 flex flex-row justify-between items-center border-dashed border-b-2 relative">
        <div className="w-[165px] h-[78px] flex flex-col flex-none">
            {data.code &&
                <>
                    <Barcode value={data?.code} width={1} height={44} displayValue={false} marginLeft={0} />
                    <span className='font-normal text-lxs px-[9px]'>{t('code')}: {data?.code}</span>
                </>
            }
        </div>
        <div className="flex flex-col justify-center items-center space-y-1">
            <span className='text-[20px] font-[600] text-black uppercase'>{t('bill_title')}</span>
        </div>
        <div className="flex flex-row items-center space-x-1">
            {dataStep.map((item, index) =>
                <div key={index} className="flex flex-row items-center space-x-1">
                    <div className={classNames('w-4 h-4 rounded-full flex text-center justify-center border border-gray-400',
                        { ' bg-blue-600 border-0': (data?.step! >= (item.key || FEE_CHECK_BILL_STATUS.STATUS_DRAFT)) })}>
                        <span className={classNames('text-sm text-gray-900',
                            { ' text-white': (data?.step! >= (item.key || FEE_CHECK_BILL_STATUS.STATUS_DRAFT)) })}>
                            {item.key}
                        </span>
                    </div>
                    <span className={classNames('text-lxs',
                        { ' text-blue-600': (data?.step! >= (item.key || FEE_CHECK_BILL_STATUS.STATUS_DRAFT)) }
                    )}>
                        {item.label}
                    </span>
                    {(item.key < 3) &&
                        <div className='w-[18px] border border-gray-500'></div>
                    }
                </div>
            )}
        </div>
        {data?.step === FEE_CHECK_BILL_STATUS.STATUS_FINISHED &&
            <CompleteExport />
        }
    </div>
})