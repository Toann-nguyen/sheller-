import { currencyFormat } from "core-common"
import { CONTRACT_DEPOSIT_REFUND_TYPE, CONTRACT_DEPOSIT_TYPE, CONTRACT_PAYMENT_METHOD } from "core-model"
import { useContractDetailsContext } from "core-modules"
import { observer } from "mobx-react"
import moment from "moment"
import { useTranslation } from "react-i18next"

export const PaymentViewOnly = observer(() => {
    const data = useContractDetailsContext()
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

    const dataTimePaymentDeposit = [
        {
            type: CONTRACT_DEPOSIT_TYPE.PAY_DEPOSIT_NOW,
            name: t("deposit_now"),
        },
        {
            type: CONTRACT_DEPOSIT_TYPE.PAY_DEPOSIT_AT_FIRST_PERIOD,
            name: t("deposit_both_payment"),
        },
        {
            type: CONTRACT_DEPOSIT_TYPE.PAY_AT_FURUE_DATE,
            name: t("enter_date"),
        },
    ]
    const dataTimePaymentDepositRefund = [
        {
            type: CONTRACT_DEPOSIT_REFUND_TYPE.DEPOSIT_REFUND_AT_LAST_PERIOD,
            name: t("end_payment"),
        },
        {
            type: CONTRACT_DEPOSIT_REFUND_TYPE.DISCOUND_AT_LAST_PERIOD,
            name: t("minus_payment"),
        },
        {
            type: CONTRACT_DEPOSIT_REFUND_TYPE.REFUND_AT_DATE,
            name: t("enter_date"),
        },
    ]

    return (
        <div className="flex flex-col p-3 space-y-3">
            <div className="flex flex-row space-x-2 ">
                <span className="text-lg font-medium text-bla ck">{t("method_payment")}</span>
                <span className="text-lg font-medium text-black">{dataContractPaymentType.find(x => x.value === data?.payment_method)?.label}</span>
            </div>
            <div className="flex flex-col space-y-2">
                <span className="text-lg font-medium text-black mb-1">{t("method_payment")}</span>
                <ul className=" list-disc list-inside">
                    <li>{t("money_stake")}: {currencyFormat(data.payment_serialized_data?.deposits.down_payment)} {data.currency_code}</li>
                    {
                        data.payment_serialized_data?.deposits.pay_deposit.date ?
                            <li>{t("deposit")}: {moment(data.payment_serialized_data?.deposits.pay_deposit.date).format("DD/MM/YYYY")}</li>
                            :
                            <li>{t("deposit")}: {dataTimePaymentDeposit.find(x => x.type === data?.payment_serialized_data?.deposits.pay_deposit.type)?.name}</li>
                    }
                    {
                        data.payment_serialized_data?.deposits.pay_deposit.date ?
                            <li>{t("deposit_refund")}: {moment(data.payment_serialized_data?.deposits.refund_deposit.date).format("DD/MM/YYYY")}</li>
                            :
                            <li>{t("deposit_refund")}: {dataTimePaymentDepositRefund.find(x => x.type === data?.payment_serialized_data?.deposits.refund_deposit.type)?.name}</li>
                    }
                </ul>
            </div>
            <div className="flex flex-col space-y-2 ">
                <span className="text-lg font-medium text-black">{t("period_payment")}</span>
                <div className="flex flex-col">
                    {data.payment_serialized_data?.payment_cycle?.payment_cycle_number?.map((item, index) => (
                        <div key={index} className=" list-disc list-inside flex flex-row space-x-2">
                            <li>{t("period")}: {index + 1} {moment(item.date).format("DD/MM/YYYY")}</li>
                            {item.paymet && <span>{t("value")} {currencyFormat(item.paymet)} {data.currency_code}</span>}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
})
