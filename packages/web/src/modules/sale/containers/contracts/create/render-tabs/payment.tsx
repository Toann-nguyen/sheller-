import { mdiRadioboxBlank, mdiRadioboxMarked } from "@mdi/js"
import Icon from "@mdi/react"
import classNames from "classnames"
import { CURRENCY_MONEY } from "core-assets"
import { currencyFormatRound } from "core-common"
import { CONTRACT_PAYMENT_METHOD, CONTRACT_PAYMENT_PERIOD_TYPE } from "core-model"
import { useCreateContractssContext } from "core-modules"
import { observer } from "mobx-react"
import { useTranslation } from "react-i18next"
import { Colors } from "web-assets"
import { RadioGroup } from "web-components"
import { CaculatorPaymentDeposit } from "./vat-container/payment/caculator-payment-deposit"
import { CaculatorPaymentOneDeposit } from "./vat-container/payment/caculator-payment-one-deposit"

export const PaymentTab = observer(() => {
    const { data } = useCreateContractssContext()
    const [t, i18n, ready] = useTranslation('contracts');

    const dataContractPaymentType = [
        {
            value: CONTRACT_PAYMENT_METHOD.CASH,
            label: t("money"),
        },
        {
            value: CONTRACT_PAYMENT_METHOD.INTERNET_BAKING,
            label: t("bank"),
        },
        {
            value: CONTRACT_PAYMENT_METHOD.OTHER,
            label: t("other"),
        },
    ]

    const dataPaymentPeriod = [
        {
            type: CONTRACT_PAYMENT_PERIOD_TYPE.ONE,
            name: t("pay_one_period"),
        },
        {
            type: CONTRACT_PAYMENT_PERIOD_TYPE.MULTIPLE,
            name: t("pay_mutiple_preiod"),
        },
    ]

    const onSelectOptionPayment = (item: CONTRACT_PAYMENT_PERIOD_TYPE) => {
        data!.option_deposit!.data_deposit = [];
        data!.option_payment = item;
    }

    return (
        <div className="w-full flex flex-col py-4 px-3 space-y-2.5">
            <div className="flex items-center flex-row space-x-2">
                <div className="w-[150px] flex justify-end">
                    <span className="font-medium">{t('method_payment')}:</span>
                </div>
                <RadioGroup
                    primary
                    value={data.payment_method}
                    onChange={(values) => data.payment_method = values}
                    data={dataContractPaymentType}
                />
            </div>
            <div className="flex flex-row space-x-2">
                <div className="w-[150px] flex justify-end">
                    <span className="font-medium">{t('payment_period')}:</span>
                </div>
                <div className="px-3 w-full">
                    {dataPaymentPeriod.map((item, index) =>
                        <div key={index} className={classNames("flex flex-col w-1/2", { "bg-gray-50": data!.option_payment == item.type })}>
                            <button
                                className="flex flex-row items-center h-8 px-2 w-full"
                                onClick={() => { onSelectOptionPayment(item.type) }}
                            >
                                <Icon path={data?.option_payment === item.type ? mdiRadioboxMarked : mdiRadioboxBlank}
                                    size={"14px"}
                                    color={data?.option_payment === item.type ? Colors.blue[700] : Colors.gray[400]}
                                    style={{ marginRight: 8 }} />
                                <span className="font-medium">{(item.name)} {item.type === CONTRACT_PAYMENT_PERIOD_TYPE.ONE ? `(${currencyFormatRound(data?.contract_value)} ${CURRENCY_MONEY.VND})` : ""}</span>
                            </button>
                            {data?.option_payment === CONTRACT_PAYMENT_PERIOD_TYPE.MULTIPLE && data?.option_payment === item.type &&
                                <CaculatorPaymentDeposit />
                            }
                            {data?.option_payment === CONTRACT_PAYMENT_PERIOD_TYPE.ONE && data?.option_payment === item.type &&
                                <CaculatorPaymentOneDeposit />
                            }
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
})