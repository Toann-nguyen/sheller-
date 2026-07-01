import classNames from 'classnames';
import { PRODUCT_QUOTE_SHEET_TYPE } from 'core-model';
import { useTranslation } from 'react-i18next';

export const StepTrackbarCreateAdvanceRefundMoney = ({step }) => {
    const [t,] = useTranslation("accountant", { keyPrefix: "advance_refund_money" });
    const dataStep = [
        { key: 1, label: t('create_bill') },
        { key: 2, label: t('approve') },
        { key: 3, label: t('spend_money') },
        { key: 4, label: t('complete') },
    ]

    return (
        <div className='flex flex-col items-end py-3 px-5'>
            <div className="flex flex-row space-x-1">
                {dataStep.map((item, index) =>
                    <div key={index} className="flex flex-row items-center space-x-1">
                        <div className={classNames('w-4 h-4 rounded-full flex items-center justify-center border border-gray-400',
                            { ' bg-blue-600 border-0': (step! >= (item.key || PRODUCT_QUOTE_SHEET_TYPE.NEW)) })}>
                            <span className={classNames('text-sm text-gray-900',
                                { ' text-white': (step! >= (item.key || PRODUCT_QUOTE_SHEET_TYPE.NEW)) })}>
                                {item.key}
                            </span>
                        </div>
                        <span className={classNames('text-lxs',
                            { ' text-blue-600': (step! >= (item.key || PRODUCT_QUOTE_SHEET_TYPE.NEW)) }
                        )}>
                            {item.label}
                        </span>
                        {(item.key < 4) &&
                            <div className='w-[18px] border-b border-gray-500'></div>
                        }
                    </div>
                )}
            </div>

        </div>
    )
}
