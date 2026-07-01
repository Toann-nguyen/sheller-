import { CURRENCY_MONEY } from "core-assets";
import { currencyFormat } from "core-common";
import { ExpenditureType } from "core-model";
import { useCreatePlanningExpenditureBillsContext } from "core-modules";
import { observer } from "mobx-react";
import moment from "moment";
import { useTranslation } from "react-i18next";

export const ListExpenseBillReferenceInContract = observer(() => {
    const [t, i18n, ready] = useTranslation("accountant", { keyPrefix: "expenditure_bill" });
    const { data } = useCreatePlanningExpenditureBillsContext()
    const dataTab = [
        {
            id: ExpenditureType.EXPENSE_SHEET_WATTING_HANDLE,
            name: t('not_yet_done'),
        },
        {
            id: ExpenditureType.EXPENSE_SHEET_COMPLETE,
            name: t('done'),
        },
    ]

    return (
        <div className='flex flex-col py-2.5 px-3 w-full h-[180px]'>
            <div className='flex flex-row w-full font-medium text-lmd'>
                <span className='w-20'>{"STT"}</span>
                <span className='flex-1'>{t("expense_voucher")}</span>
                <span className='flex-1'>{t("expense_date")}</span>
                <span className='flex-1'>{t("beneficiary")}</span>
                <span className='flex-1'>{t("monney_count")} ({CURRENCY_MONEY.VND})</span>
                <span className='flex-1'>{t("detail")}</span>
            </div>
            <div className='w-full overflow-y-auto flex flex-col items-center justify-start h-[160px]'>
                {!data.orderSelect?.id &&
                    <div className="w-full h-full flex flex-col items-center justify-center">
                        <span>{t("emty_plan")}</span></div>
                }
                {data.orderSelect?.id &&
                    <div className='flex flex-col w-full'>
                        {data?.orderSelect?.expense?.map((el, index) =>
                            <div key={index} className='flex flex-row'>
                                <span className='w-20'>{index + 1}</span>
                                <span className='flex-1'>{el?.code}</span>
                                <span className='flex-1'>{moment(el?.payment_at).format("DD/MM/YYYY")}</span>
                                <span className='flex-1'>{el?.receiver_name}</span>
                                <span className='flex-1'>{currencyFormat(Math.round(Number(el?.amount)))}</span>
                                <span className='flex-1'>{dataTab.find(x => x.id == el.status!)?.name}</span>
                            </div>
                        )}
                    </div>
                }
            </div>
        </div>
    )
})
