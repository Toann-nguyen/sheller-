import { mdiRadioboxBlank, mdiRadioboxMarked } from "@mdi/js";
import Icon from "@mdi/react";
import classNames from "classnames";
import { BILL_RECONCIALIATION_FAIL_REASON, RECONFIRM_SOLUTION } from "core-model";
import { usePlanningReceiptBillDetailContext } from "core-modules";
import { observer } from "mobx-react";
import moment from "moment";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { UpdateAccount } from "./reconfirm-tab/update-account";
import { UpdateReceiptBillitem } from "./reconfirm-tab/update-receipt-bill-item";
interface IProps {
}
export const BillReconfirmForReceiptBill = observer(({ }: IProps) => {
    const { data } = usePlanningReceiptBillDetailContext();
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

    const choseExportPurpose = [
        { value: RECONFIRM_SOLUTION.UPDATE, label: t('update_receipt_voucher') },
        { value: RECONFIRM_SOLUTION.CHANGE_ACCOUNT, label: t('adjust_receiving_account') },
        { value: RECONFIRM_SOLUTION.REJECT, label: t('cancel_receipt_voucher') },
    ]

    let requester = data.billDetail?.income_sheet_tmp?.incomeVerificationHistories[data.billDetail?.income_sheet_tmp?.incomeVerificationHistories.length - 1]

    return <div className="flex flex-col w-[380px] flex-none h-full border-r overflow-y-auto">
        <div className="py-2.5 px-3 flex flex-col gap-3">
            <div className="flex flex-col gap-2 text-lmd">
                <span className="font-medium">{t("requester")}: {requester?.user_request_name}</span>
                <span className="">{t("request_date")}: {moment(requester?.request_at).format("DD/MM/YYYY")}</span>
                <div className="flex flex-col gap-2 pl-2">
                    <span>{t("reason")}</span>
                    <div className="gap-1 flex flex-col">
                        {data.billDetail?.income_sheet_tmp?.confirm_reason && data.billDetail?.income_sheet_tmp?.confirm_reason?.split(",").map((el, index) => (
                            <li className="list-disc" key={index}>{
                                dataReconfirmReason.find(x => x.type == el as any)?.label
                            }</li>
                        ))}
                    </div>
                    <div className="flex flex-col gap-2">
                        <span>{t("message")}</span>
                        <div className="bg-gray-50 p-3">
                            {data.billDetail?.income_sheet_tmp?.confirm_mesage}
                        </div>
                    </div>
                </div>
            </div>
            <div className="flex flex-col gap-2 text-lmd">
                <span className="font-medium">{t("processing_plan")}: {""}</span>
                <div className={classNames(" flex flex-col gap-2")}>
                    {choseExportPurpose.map((item, index) =>
                        <div key={index} className='flex flex-col justify-start items-start'>
                            <button onClick={(e) => {
                                e.stopPropagation();
                                data.billDetail!.optionActive = item.value
                            }}
                                className="flex flex-row justify-start items-center space-x-2"
                            >
                                {item.value != data.billDetail?.optionActive ?
                                    <Icon path={mdiRadioboxBlank}
                                        size={"16px"} color={Colors.gray[500]}
                                    />
                                    :
                                    <Icon path={mdiRadioboxMarked}
                                        size={"16px"} color={Colors.blue[600]}
                                    />
                                }
                                <span className={"text-black text-md"}>{item.label}</span>
                            </button>
                            <div className='w-full flex flex-col'>
                                {data.billDetail?.optionActive === item.value && item.value === RECONFIRM_SOLUTION.UPDATE &&
                                    <UpdateReceiptBillitem />
                                }
                                {data.billDetail?.optionActive === item.value && item.value === RECONFIRM_SOLUTION.CHANGE_ACCOUNT &&
                                    <UpdateAccount />
                                }
                                {data.billDetail?.optionActive === item.value && item.value === RECONFIRM_SOLUTION.REJECT &&
                                    <div className="flex flex-row p-2 text-red-300 bg-red-50 my-2">
                                        <span>{t("processing_option_notice")}</span>
                                    </div>
                                }
                            </div>
                        </div>
                    )}
                    {data.billDetail?.errorSelectSolution && <span className="text-lmd text-red-500">{t(data.billDetail?.errorSelectSolution)}</span>}
                </div>
            </div>
        </div>
    </div >
})