import { currencyFormat } from "core-common";
import { BILL_RECONCIALIATION_FAIL_REASON } from "core-model";
import { usePlanningReceiptBillDetailContext } from "core-modules";
import { observer } from "mobx-react";
import moment from "moment";
import { useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { BankAccountItem } from "src/modules/accountant/components/income-planning/bank-account";
import { CollapseExtend, IconBase } from "web-components";

export const AccountantReqReconfirm = observer(() => {
    const [toogleView, setToogleView] = useState(false)
    const [t] = useTranslation('accountant', { keyPrefix: "list" })
    const { data } = usePlanningReceiptBillDetailContext();
    const modalBankRef = useRef<any>(null)

    const dataReconfirmReason = [
        {
            label: t("incorrect_amount")!,
            type: BILL_RECONCIALIATION_FAIL_REASON.NOT_CORRECT_AMOUNT
        },
        {
            label: t("incorrect_account")!,
            type: BILL_RECONCIALIATION_FAIL_REASON.NOT_CORRECT_ACCOUNT
        },
        {
            label: t("no_payment_at_account")!,
            type: BILL_RECONCIALIATION_FAIL_REASON.NOT_RECEIVED_ANY_MONEY
        },
        {
            label: t("insufficient_information_for_reconciliation")!,
            type: BILL_RECONCIALIATION_FAIL_REASON.NOT_ENOUGH_INFO
        },
        {
            label: t("other")!,
            type: BILL_RECONCIALIATION_FAIL_REASON.OTHER
        },
    ]

    const returnMessage = () => {
        let message = ""
        if (data.billDetail?.income_sheet_tmp?.confirm_reason && data.billDetail?.income_sheet_tmp?.confirm_reason.length > 0) {
            let reasons = data.billDetail.income_sheet_tmp.confirm_reason.split(",") || []
            dataReconfirmReason.forEach(el => {
                if (reasons.find(x => x == el.type as any)) {
                    message = el.label + " " + ","
                }
            })
        }
        return message
    }


    return (
        <div className='w-full flex-none flex flex-col border-b'>
            <div
                onClick={() => setToogleView(!toogleView)}
                className="bg-gray-50 flex flex-row justify-between items-center cursor-pointer hover:bg-blue-50 p-3 text-md font-medium">
                <span>{t("view_setting")}</span>
                {!toogleView ?
                    <IconBase icon='arrowup' size={16} />
                    :
                    <IconBase icon='arrowdown' size={16} />
                }
            </div>
            <CollapseExtend isOpen={!toogleView}>
                <div className="flex flex-col space-y-3 p-3 text-lmd">
                    <div className="flex flex-row justify-between items-center">
                        <span>{t("accountant")}</span>
                        <span>{data.billDetail?.income_sheet_tmp?.payer_information?.user_name}</span>
                    </div>
                    <div>{t("reason")}: {returnMessage()}</div>
                    <div className="flex flex-row justify-between items-center">
                        <span>{t("money_accountant_confirm")}</span>
                        <span>{currencyFormat(Number(data.billDetail?.income_sheet_tmp?.accounts_receipt))}</span>
                    </div>
                    <div className="flex flex-row justify-between items-center">
                        <span>{t("payment_date_by_accountant")}</span>
                        <span>{moment(data.billDetail?.income_sheet_tmp?.payment_at).format("DD/MM/YYYY")}</span>
                    </div>
                    <div className="flex flex-row justify-between items-center">
                        <span>{t("sale_real_amount")}</span>
                        <span>{currencyFormat(Number(data.billDetail?.income_sheet_tmp?.sales_receipt))}</span>
                    </div>
                    <div className="flex flex-row justify-between items-center">
                        <span>{t("discrepancy1")}</span>
                        <span>{currencyFormat(Number(data.billDetail?.income_sheet_tmp?.accounts_receipt) - Number(data.billDetail?.income_sheet_tmp?.sales_receipt))}</span>
                    </div>
                    <div className="flex flex-col space-y-2 ">
                        <div className="flex flex-row space-x-2 items-center">
                            <span className=" font-medium">{t("payment_method")}:</span>
                        </div>
                        {data.billDetail?.income_sheet_tmp?.money_account_id && <BankAccountItem
                            moneyAccountId={Number(data.billDetail?.income_sheet_tmp?.money_account_id)}
                            paymentMethodId={Number(data.billDetail?.income_sheet_tmp?.payment_method_id)}
                        />}
                    </div>
                    <span>{t("message")} :{data.billDetail?.income_sheet_tmp?.reason}</span>
                </div>
            </CollapseExtend>
        </div>
    )
})
