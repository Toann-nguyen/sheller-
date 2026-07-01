import { BILL_RECONCIALIATION_FAIL_REASON } from "core-model";
import { usePlanningReceiptBillDetailContext } from "core-modules";
import { observer } from "mobx-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { CollapseExtend, IconBase } from "web-components";

export const AccountantReqFail = observer(() => {
    const [toogleView, setToogleView] = useState(false)
    const { data } = usePlanningReceiptBillDetailContext()
    const [t] = useTranslation('accountant', { keyPrefix: "list" })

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
                    <span>{t("reason")} :{returnMessage()}</span>
                    <span>{t("message")} :{data.billDetail?.income_sheet_tmp?.confirm_mesage}</span>
                </div>
            </CollapseExtend>
        </div>
    )
})
