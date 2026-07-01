import classNames from "classnames"
import { useCreateReceiptBillsContext } from "core-modules"
import { observer } from "mobx-react"
import { useTranslation } from "react-i18next"
import { MakeBillStep1 } from "src/modules/accountant/containers/revenue/list/planning-receip-tbill/step/make-bill-step-1"
import { MakeBillStep2 } from "src/modules/accountant/containers/revenue/list/planning-receip-tbill/step/make-bill-step-2"
import { MakeBillStep3 } from "src/modules/accountant/containers/revenue/list/planning-receip-tbill/step/make-bill-step-3"

interface Iprops {
    onCLoseModal?: () => void
}

export const HandleReceiptBillPlayGround = observer(({ onCLoseModal }: Iprops) => {
    const { data } = useCreateReceiptBillsContext()
    const [t, i18n, ready] = useTranslation("accountant", { keyPrefix: "receipt_bill" });

    const dataStep = [
        { key: 1, label: t('create_bill') },
        { key: 2, label: t('collect_monney') },
        { key: 3, label: t('complete') },
    ]

    return (
        <div className="flex flex-col w-2/6 h-full">
            <div className="flex flex-col w-full h-full overflow-y-auto">
                <div className="w-full flex flex-row space-x-2 justify-center py-4 ">
                    {dataStep.map((item, index) =>
                        <div key={index} className="flex flex-row items-center space-x-1">
                            <div className={classNames('w-4 h-4 rounded-full flex text-center justify-center border border-gray-400',
                                { ' bg-blue-600 border-0': (data?.step! >= (item.key || 1)) })}>
                                <span className={classNames('text-sm text-gray-900',
                                    { ' text-white': (data?.step! >= (item.key || 1)) })}>
                                    {item.key}
                                </span>
                            </div>
                            <span className={classNames('text-lxs',
                                { ' text-blue-600': (data?.step! >= (item.key || 1)) }
                            )}>
                                {item.label}
                            </span>
                            {(item.key < 3) &&
                                <div className='w-[18px] border border-gray-500'></div>
                            }
                        </div>
                    )}
                </div>
                <div className="flex-1">
                    {data.step === 1 &&
                        <MakeBillStep1 />
                    }
                    {data.step === 2 &&
                        <MakeBillStep2 />
                    }
                    {data.step === 3 &&
                        <MakeBillStep3 />
                    }
                </div>
            </div>
        </div>
    )
})
