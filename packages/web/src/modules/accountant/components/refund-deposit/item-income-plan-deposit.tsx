import classNames from "classnames";
import { currencyFormat } from "core-common";
import { BillType, InCommingPlanModel } from "core-model";
import { PlanningReceiptBillActionType, PlanningReceiptBillDetailProvider, useManagementRefundDepositContext } from "core-modules";
import { observer } from "mobx-react";
import moment from "moment";
import { useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { PlanningBillDetailModal } from "../../containers/revenue/list/planning-receip-tbill/bill-detail-modal/planning-bill-detail-modal";
import { ReconfirmBillModal } from "../../containers/revenue/list/planning-receip-tbill/bill-detail-modal/reconfirm-modal";

interface IProps {
    item: InCommingPlanModel;
}

export const ItemIncomePlanDeposit = observer(({ item }: IProps) => {
    const [t] = useTranslation("accountant", { keyPrefix: "list" });
    const modalBillRef = useRef<any>();
    const modalReconfirm = useRef<any>();
    const [actionType, setActionType] = useState<PlanningReceiptBillActionType | undefined>(undefined)
    const [setOpenModal] = useState(false)
    const { onRefresh } = useManagementRefundDepositContext()

    const renderStatus = () => {
        if (item.status === BillType.NOT_YET_DONE) {
            return <div className="px-2 h-6 rounded-full bg-yellow-100 flex flex-row items-center">
                <span className='text-lmd text-yellow-400'>{t('not_yet_done')}</span>
            </div>
        }
        if (item.status === BillType.OVERDUE) {
            return <div className="px-2 h-6 rounded-full bg-red-100 flex flex-row items-center">
                <span className='text-lmd text-red-300'>{t('overdue')}</span>
            </div>
        }
        if (item.status === BillType.RECONCILIATION) {
            return <div className="px-2 h-6 rounded-full bg-blue-50 flex flex-row items-center">
                <span className='text-lmd text-blue-600'>{t('reconciliation')}</span>
            </div>
        }

        if (item.status === BillType.RECONFIRM) {
            return <div className="px-2 h-6 rounded-full bg-purple-50 flex flex-row items-center">
                <span className='text-lmd text-purple-300'>{t('reconfirm')}</span>
            </div>
        }
        if (item.status === BillType.FAIL) {
            return <div className="px-2 h-6 rounded-full bg-orange-50 flex flex-row items-center">
                <span className='text-lmd text-orange-300'>{t('fail')}</span>
            </div>
        }
        if (item.status === BillType.CANCEL) {
            return <div className="px-2 h-6 rounded-full bg-gray-200 flex flex-row items-center">
                <span className='text-lmd text-gray-700'>{t('cancel')}</span>
            </div>
        }
        if (item.status === BillType.DONE) {
            return <div className="px-2 h-6 rounded-full bg-green-50 flex flex-row items-center">
                <span className='text-lmd text-green-600'>{t('done')}</span>
            </div>
        }
        return null;
    }

    const renderOverdue = () => {
        if (item.status === BillType.DONE) {
            let numDays = moment(item.payment_duedate).diff(moment(item.income_sheet_tmp?.payment_at), 'days')
            if (numDays < 0) {
                return <span className={classNames({ "text-red-300": numDays < 0 })}>{String(numDays).replace('-', "")} {t("day").toLocaleLowerCase()}</span>
            }
            if (numDays >= 0) {
                return <span>{0} {t("day").toLocaleLowerCase()}</span>
            }
        } else if (item.status === BillType.NOT_YET_DONE || item.status === BillType.OVERDUE) {
            let numDays = moment(item.payment_duedate).diff(moment(), 'days')
            if (numDays < 0) {
                return <span className={classNames({ "text-red-300": numDays < 0 })}>{String(numDays).replace('-', "")} {t("day").toLocaleLowerCase()}</span>
            }
            if (numDays >= 0) {
                return <span>{0} {t("day").toLocaleLowerCase()}</span>
            }
        } else {
            let numDays = moment(item.payment_duedate).diff(moment(item.income_sheet_tmp?.sales_receipt_at), 'days')
            if (numDays < 0) {
                return <span className={classNames({ "text-red-300": numDays < 0 })}>{String(numDays).replace('-', "")} {t("day").toLocaleLowerCase()}</span>
            }
            if (numDays >= 0) {
                return <span>{0} {t("day").toLocaleLowerCase()}</span>
            }
        }
        return null;
    }

    const returnRealColectDate = () => {
        if (item.status === BillType.DONE) {
            return item.income_sheet_tmp?.payment_at ? moment(item.income_sheet_tmp?.payment_at).format("DD/MM/YYYY") : undefined
        }
        if (item.status === BillType.RECONFIRM || item.status === BillType.FAIL || item.status === BillType.RECONCILIATION) {
            return item.income_sheet_tmp?.sales_receipt_at ? moment(item.income_sheet_tmp?.sales_receipt_at).format("DD/MM/YYYY") : undefined
        }
        return null
    }

    const returnDataToProvider = () => {
        if (item.status == BillType.NOT_YET_DONE || item.status == BillType.OVERDUE || item.status == BillType.CANCEL) {
            return item
        }
        if (item.status == BillType.RECONFIRM || item.status == BillType.FAIL || item.status == BillType.RECONCILIATION) {
            return item.income_sheet_tmp
        }
        return item
    }

    return <>
        <div className="flex flex-row w-full h-[44px] flex-none border-b items-center text-lmd text-gray-700">
            <div className="px-3 flex-1 flex "> {renderStatus()}</div>
            <div className="px-3 flex-1 flex ">{renderOverdue()}</div>
            <div className="px-3 flex-1 flex">{item.payment_duedate ? moment(item.payment_duedate).format("DD/MM/YYYY") : undefined}</div>
            <div className="px-3 flex-1 flex">{returnRealColectDate()}</div>
            <div className="px-3 flex-1 flex">{item.payer_name}</div>
            <div className="px-3 flex-1 flex">{currencyFormat(Number(item.amount))}</div>
            <div className="w-[180px] px-3 flex justify-end">{
                <button
                    onClick={(e) => {
                        setActionType(PlanningReceiptBillActionType.PAYNOW);
                        modalBillRef.current?.open()
                    }
                    }
                    className="text-lmd text-blue-400">
                    {t('payoff')}
                </button>}</div>
        </div>
        <PlanningReceiptBillDetailProvider actionType={actionType} bill={returnDataToProvider()}>
            <PlanningBillDetailModal ref={modalBillRef} />
            <ReconfirmBillModal ref={modalReconfirm} />
        </PlanningReceiptBillDetailProvider>
    </>
})