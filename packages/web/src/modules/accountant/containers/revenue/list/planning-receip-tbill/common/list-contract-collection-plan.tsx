import classNames from "classnames";
import { currencyFormat } from "core-common";
import { BillType } from "core-model";
import { useCreatePlanningReceiptBillsContext } from "core-modules";
import { observer } from "mobx-react";
import moment from "moment";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { hideLoading, showLoading } from "web-common";
import { Toast } from "web-components";
import { ModalNotiFyWarning } from "web-container";


export const ListContractCollectionPlan = observer(() => {
    const [t, i18n, ready] = useTranslation("accountant", { keyPrefix: "receipt_bill" });
    const { data, onDeleteIncomePlan, onRefreshContractSelect } = useCreatePlanningReceiptBillsContext()
    const [id, setId] = useState<number>()
    const [openModal, setOpenModal] = useState(false)

    const handleCancelIncomPlan = async (id) => {
        showLoading()
        let resApi = await onDeleteIncomePlan(id)
        if (resApi.status) {
            Toast(resApi.message || "", "success")
            onRefreshContractSelect()
            setOpenModal(false)
        } else {
            Toast(resApi.message || "", "error")
        }
        hideLoading()
    }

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

    const renderOverdue = (item) => {
        if (item.status === BillType.DONE) {
            let numDays = moment(item.payment_duedate).diff(moment(item.finish_day), 'days')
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
                <span className='flex-1'>{t("payment_due_date")}</span>
                <span className='flex-1'>{t("overdue")}</span>
                <span className='flex-1'>{t("actual_receipt")}</span>
                <span className='flex-1'>{t("monney_count")}</span>
                <span className='flex-1'>{t("status")}</span>
                <span className='flex-1'>{""}</span>
            </div>
            <div className='w-full overflow-y-auto flex flex-col h-[160px]'>
                {!data.contractSelect?.id &&
                    <div className="w-full h-full flex flex-col items-center justify-center">
                        <span>{t("emty_plan")}</span></div>
                }
                {data.contractSelect?.id &&
                    <div className='flex flex-col w-full'>
                        {data.contractSelect && data.contractSelect?.income_plan?.map((el, index) =>
                            <div className='flex flex-row' key={index}>
                                <span className='w-20'>{index + 1}</span>
                                <span className='flex-1'>{moment(el.expected_date).format("DD/MM/YYYY")}</span>
                                <span className='flex-1'>{renderOverdue(el)}</span>
                                <span className='flex-1'>{currencyFormat(Number(el.collected_amount))}</span>
                                <span className='flex-1'>{currencyFormat(Number(el.expected_amount))}</span>
                                <span className='flex-1'>{dataTab.find(x => x.id == el.status!)?.name}</span>
                                <div
                                    className='flex-1 text-blue-300 cursor-pointer'>
                                    {el.status == BillType.NOT_YET_DONE && <button
                                        onClick={() => {
                                            setId(el.id)
                                            setOpenModal(true)
                                        }}
                                    >{t("cancel")}</button>}
                                </div>
                            </div>
                        )}
                    </div>
                }
            </div>
            <ModalNotiFyWarning
                icon="warning"
                onCloseModal={setOpenModal}
                isOpenModal={openModal}
                onCancel={() => { setOpenModal(false) }}
                onConfirm={() => handleCancelIncomPlan(id)}
                message={t("cancel_plan_message")}
            />
        </div>
    )
})
