import classNames from "classnames";
import { currencyFormat } from "core-common";
import { BillType, ExpenditureType } from "core-model";
import { useCreatePlanningExpenditureBillsContext } from "core-modules";
import { observer } from "mobx-react";
import moment from "moment";
import { useTranslation } from "react-i18next";

export const ListSpendingPlanInContract = observer(() => {
    const [t, i18n, ready] = useTranslation("accountant", { keyPrefix: "expenditure_bill" });
    const { data, } = useCreatePlanningExpenditureBillsContext()

    const dataTab = [
        {
            id: ExpenditureType.UNPAY,
            name: t("not_yet_done"),
        },
        {
            id: ExpenditureType.OVERDUE,
            name: t("overdue"),
        },
        {
            id: ExpenditureType.DONE,
            name: t("done"),
        },
        {
            id: ExpenditureType.CANCEL,
            name: t("close"),
        },
    ]

    const renderOverdue = (item) => {
        if (item.status === BillType.DONE) {
            let numDays = moment(item.expected_date).diff(moment(item.finish_day), 'days')
            if (numDays < 0) {
                return <span className={classNames({ "text-red-300": numDays < 0 })}>{String(numDays).replace('-', "")} {t("date").toLocaleLowerCase()}</span>
            }
            if (numDays >= 0) {
                return <span></span>
            }
        } else {
            let numDays = moment(item.expected_date).diff(moment(), 'days')
            if (numDays < 0) {
                return <span className={classNames({ "text-red-300": numDays < 0 })}>{String(numDays).replace('-', "")} {t("date").toLocaleLowerCase()}</span>
            }
            if (numDays >= 0) {
                return <span></span>
            }
        }
        return null;
    }

    return (
        <div className='flex flex-col py-2.5 px-3 w-full h-[180px]'>
            <div className='flex flex-row w-full font-medium text-lmd'>
                <span className='w-20'>{"STT"}</span>
                <span className='flex-1'>{t("expense_deadline")}</span>
                <span className='flex-1'>{t("overdue")}</span>
                <span className='flex-1'>{t("real_expense")}</span>
                <span className='flex-1'>{t("monney_count")}</span>
                <span className='flex-1'>{t("status")}</span>
            </div>
            <div className='w-full overflow-y-auto flex flex-col h-[160px]'>
                {!data.contractSelect?.id &&
                    <div className="w-full h-full flex flex-col items-center justify-center">
                        <span>{t("emty_plan")}</span></div>
                }
                {data.contractSelect?.id &&
                    <div className='flex flex-col w-full'>
                        {data.contractSelect?.expense_plan?.map((el, index) =>
                            <div className='flex flex-row' key={index}>
                                <span className='w-20'>{index + 1}</span>
                                <span className='flex-1'>{moment(el.expected_date).format("DD/MM/YYYY")}</span>
                                <span className='flex-1'>{renderOverdue(el)}</span>
                                <span className='flex-1'>{currencyFormat(Number(el.collected_amount))}</span>
                                <span className='flex-1'>{currencyFormat(Number(el.expected_amount))}</span>
                                <span className='flex-1'>{dataTab.find(x => x.id == el.status!)?.name}</span>
                            </div>
                        )}
                    </div>
                }
            </div>
        </div>
    )
})
