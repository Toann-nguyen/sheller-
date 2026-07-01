import classNames from "classnames";
import { currencyFormat } from "core-common";
import { ExpenditureType, PlanningExpenseBillActionType, SpendingPlanModel } from "core-model";
import { PlanningExpenseBillDetailProvider, useManagementRefundDepositContext } from "core-modules";
import { observer } from "mobx-react";
import moment from "moment";
import { useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { ExpensePlanDetailModal } from "../../containers/expenditure/expense-plan-modal-detial/expense-plan-detail-modal";

interface IProps {
    item: SpendingPlanModel;
    isSub?: boolean;
}

export const ItemSpendingPlanRefund = observer(({ item, isSub }: IProps) => {
    const [t] = useTranslation("accountant", { keyPrefix: "list" });
    const modalBillRef = useRef<any>();
    const { onRefresh } = useManagementRefundDepositContext()
    const [actionType, setActionType] = useState<PlanningExpenseBillActionType | undefined>(undefined)

    const renderStatus = () => {
        if (item.status === ExpenditureType.UNPAY) {
            return <div className="px-2 h-6 rounded-full bg-yellow-100 flex flex-row items-center">
                <span className='text-lmd text-yellow-400'>{t('not_yet_doneV2')}</span>
            </div>
        }
        if (item.status === ExpenditureType.OVERDUE) {
            return <div className="px-2 h-6 rounded-full bg-red-100 flex flex-row items-center">
                <span className='text-lmd text-red-300'>{t('overdue')}</span>
            </div>
        }
        if (item.status === ExpenditureType.DONE) {
            return <div className="px-2 h-6 rounded-full bg-green-50 flex flex-row items-center">
                <span className='text-lmd text-green-600'>{t('done')}</span>
            </div>
        }
        if (item.status === ExpenditureType.CANCEL) {
            return <div className="px-2 h-6 rounded-full bg-gray-50 flex flex-row items-center">
                <span className='text-lmd text-gray-300'>{t('close')}</span>
            </div>
        }
        return null;
    }

    const renderOverdue = () => {
        let numDays = moment(item.expected_date).diff(moment(), 'days')
        if (numDays < 0) {
            return <span className={classNames({ "text-red-300": numDays < 0 })}>{String(numDays).replace('-', "")} {t("day").toLocaleLowerCase()}</span>
        }
        if (numDays >= 0) {
            return <span></span>
        }
        return null;
    }

    const onHandleActionExpenseditureBill = async () => {
        setActionType(PlanningExpenseBillActionType.EXPENSE)
        modalBillRef.current?.open()
    }

    return <>
        <div className="flex flex-row w-full h-[44px] py-1 flex-none border-b items-center text-lmd text-gray-700">
            <div className="px-3 flex-1 flex "> {renderStatus()}</div>
            <div className="px-3 flex-1 flex ">{renderOverdue()}</div>
            <div className="px-3 flex-1 flex">{item.expected_date ? moment(item.expected_date).format("DD/MM/YYYY") : undefined}</div>
            <div className="px-3 flex-1 flex">{item.finish_day ? moment(item.finish_day).format("DD/MM/YYYY") : undefined}</div>
            <div className="px-3 flex-1 flex">
                <p className="line-clamp-1" title={item.receiver_name}>{item.receiver_name}</p>
            </div>
            <div className="px-3 flex-1 flex">{currencyFormat(Number(item.expected_amount))}</div>
            <div className="w-[180px] px-3 flex justify-end">
                <button
                    onClick={(e) => {
                        e.stopPropagation()
                        item.status == ExpenditureType.UNPAY && onHandleActionExpenseditureBill()
                        item.status == ExpenditureType.OVERDUE && onHandleActionExpenseditureBill()
                    }
                    }
                    className="text-lmd text-blue-400">
                    {t('expenditure')}
                </button>
            </div>
        </div>
        <PlanningExpenseBillDetailProvider actionType={actionType} bill={item}>
            <ExpensePlanDetailModal ref={modalBillRef} />
        </PlanningExpenseBillDetailProvider>
    </>
})