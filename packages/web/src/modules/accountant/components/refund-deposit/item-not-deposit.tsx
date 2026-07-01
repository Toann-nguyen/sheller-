import classNames from "classnames";
import { currencyFormatRound } from "core-common";
import { InCommingPlanModel, RefunđepositModel } from "core-model";
import { PlanningReceiptBillActionType, PlanningReceiptBillDetailProvider, useManagementRefundDepositContext } from "core-modules";
import { AccountingAPI } from "core-server";
import { observer } from "mobx-react";
import moment from "moment";
import { useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { PlanningBillDetailModal } from "../../containers/revenue/list/planning-receip-tbill/bill-detail-modal/planning-bill-detail-modal";

interface IProps {
    item: RefunđepositModel
}

export const ItemNotDeposit = observer(({ item }: IProps) => {
    const [t, i18n, ready] = useTranslation('accountant', { keyPrefix: "refund_deposit" });
    const modalBillRef = useRef<any>();
    const { onRefresh } = useManagementRefundDepositContext()
    const [actionType, setActionType] = useState<PlanningReceiptBillActionType | undefined>(undefined)
    const [inComplan, setInComplan] = useState<InCommingPlanModel>(new InCommingPlanModel())
    const renderOverdue = () => {
        let numDays = moment(item.maturity_at).diff(moment(), 'days')
        if (numDays < 0) {
            return <span className={classNames({ "text-red-300": numDays < 0 })}>{String(numDays).replace('-', "")} {t("days").toLocaleLowerCase()}</span>
        }
        if (numDays >= 0) {
            return <span>{0} {t("days").toLocaleLowerCase()}</span>
        }
        return null;
    }

    const getDetailInCommingPlan = async () => {
        let res = await AccountingAPI.detailIcomeplan(item.income_plan_id)
        if (res.Status) {
            setInComplan(res.Data.data)
        }
    }

    const handleClickCollectMoney = async (e: any) => {
        await getDetailInCommingPlan()
        setActionType(PlanningReceiptBillActionType.PAYNOW);
        modalBillRef.current?.open()
    }

    return (
        <div className="w-full flex flex-row gap-2 text-lmd font-medium border-b border-gray-100 hover:shadow-md">
            <span className="flex-1 p-3 text-blue-400">#{item.code}</span>
            <span className="flex-1 p-3 ">{renderOverdue()}</span>
            <span className="flex-1 p-3 ">{item.maturity_at ? moment(item.maturity_at).format("DD/MM/YYYY") : ""}</span>
            <span className="flex-1 p-3 ">{item.buyer_name}</span>
            <span className="flex-1 p-3 ">{currencyFormatRound(item.value_total)}</span>
            <span className="flex-1 p-3 ">{currencyFormatRound(item.amount)}</span>
            <span className="w-[108px] items-center p-3">
                <button
                    onClick={(e) => handleClickCollectMoney(e)}
                    className="text-lmd text-blue-400">
                    {t('collect_money')}
                </button>
            </span>
            <PlanningReceiptBillDetailProvider refresh={onRefresh} actionType={actionType} bill={inComplan}>
                <PlanningBillDetailModal ref={modalBillRef} />
            </PlanningReceiptBillDetailProvider>
        </div>
    )
})
