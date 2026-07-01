import { CURRENCY_MONEY } from "core-assets";
import { currencyFormat } from "core-common";
import { BillType } from "core-model";
import { useCreatePlanningReceiptBillsContext } from "core-modules";
import { observer } from "mobx-react";
import moment from "moment";
import { useTranslation } from "react-i18next";

export const ListBillReferenceInContract = observer(() => {
    const [t, i18n, ready] = useTranslation("accountant", { keyPrefix: "receipt_bill" });
    const { data } = useCreatePlanningReceiptBillsContext()

    const dataTab = [
        {
            id: BillType.NOT_YET_DONE,
            name: t("not_yet_done"),
        },
        {
            id: BillType.OVERDUE,
            name: t("deadline_overdue"),
        },
        {
            id: BillType.RECONCILIATION,
            name: t("reconciliation"),
        },
        {
            id: BillType.RECONFIRM,
            name: t("reconfirm"),
        },
        {
            id: BillType.DONE,
            name: t("done"),
        },
        {
            id: BillType.FAIL,
            name: t("fail"),
        },
        {
            id: BillType.CANCEL,
            name: t("cancelled"),
        },
    ]
    console.log(data.contractSelect?.income_sheet, "data?.contractSelect?.income")

    return (
        <div className='flex flex-col py-2.5 px-3 w-full h-[180px]'>
            <div className='flex flex-row w-full font-medium text-lmd'>
                <span className='w-20'>{"STT"}</span>
                <span className='flex-1'>{t("bill_code")}</span>
                <span className='flex-1'>{t("monney_count")} ({CURRENCY_MONEY.VND})</span>
                <span className='flex-1'>{t("collection_at")}</span>
                <span className='flex-1'>{t("payer")}</span>
                <span className='flex-1'>{t("status")}</span>
            </div>
            <div className='w-full overflow-y-auto flex flex-col items-center justify-start h-[160px]'>
                {!data.contractSelect?.id &&
                    <div className="w-full h-full flex flex-col items-center justify-center">
                        <span>{t("emty_plan")}</span></div>
                }
                {data.contractSelect?.id &&
                    <div className='flex flex-col w-full'>
                        {data?.contractSelect?.income_sheet?.map((el, index) =>
                            <div key={index} className='flex flex-row'>
                                <span className='w-20'>{index + 1}</span>
                                <span className='flex-1'>{el?.code}</span>
                                <span className='flex-1'>{currencyFormat(Math.round(Number(el?.amount)))}</span>
                                <span className='flex-1'>{moment(el?.created_at).format("DD/MM/YYYY")}</span>
                                <span className='flex-1'>{el?.payer_name}</span>
                                <span className='flex-1'>{dataTab.find(x => x.id == el.status!)?.name}</span>
                            </div>
                        )}
                    </div>
                }
            </div>
        </div>
    )
})
