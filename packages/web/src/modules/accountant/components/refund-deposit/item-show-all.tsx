import { currencyFormatRound } from "core-common";
import { DepositStatus, RefunđepositModel } from "core-model";
import { useManagementRefundDepositContext } from "core-modules";
import { AccountingAPI } from "core-server";
import { observer } from "mobx-react";
import moment from "moment";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { hideLoading, showLoading } from "web-common";
import { Toast } from "web-components";
import { ModalNotiFyWarning } from "web-container";

interface IProps {
    item: RefunđepositModel
}

export const ItemShowAll = observer(({ item }: IProps) => {
    const [t, i18n, ready] = useTranslation('accountant', { keyPrefix: "refund_deposit" });
    const [openWarning, setOpenWarning] = useState(false)
    const { onRefresh } = useManagementRefundDepositContext()

    const onClear = () => {
        setOpenWarning(false)
        onRefresh()
    }

    const handleClickDeDeposit = async (item: any) => {
        showLoading()
        let res = await AccountingAPI.cancelDepoitById(item?.id)
        if (res.Status) {
            Toast(res.Message || "", "success")
            onClear()
        } else {
            Toast(res.Message || "", "error")
        }
        hideLoading()
    }

    const dataStatus = {
        [DepositStatus.NOT_DEPOSIT]: t("not_collected"),
        [DepositStatus.DEPOSIT]: t("deposited"),
        [DepositStatus.REFUNDED]: t("refunded"),
        [DepositStatus.CANCELLED]: t("cancelled"),
    }

    let statusString = ""
    const returnStatusPriorities = () => {
        if (item.status == "0") {
            statusString = dataStatus[DepositStatus.CANCELLED]
        } else {
            if (!Boolean(item.is_refunded) && !Boolean(item.is_confirmed)) {
                statusString = dataStatus[DepositStatus.NOT_DEPOSIT]
            }
            if (Boolean(item.is_confirmed) && Boolean(item.is_refunded)) {
                statusString = dataStatus[DepositStatus.REFUNDED]
            }
            if (!Boolean(item.is_refunded) && Boolean(item.is_confirmed)) {
                statusString = dataStatus[DepositStatus.DEPOSIT]
            }
        }
        return statusString
    }

    const checkShow = () => {
        let show = false
        dataStatus[DepositStatus.DEPOSIT] == statusString && (show = true)
        return show
    }


    return (
        <div className="w-full flex flex-row gap-2 text-lmd font-medium border-b border-gray-100 hover:shadow-md">
            <div className="flex-1 p-3 ">
                <span className="text-blue-600 bg-blue-50 py-1  px-2.5 rounded-md">{returnStatusPriorities()}</span>
            </div>
            <span className="flex-1 p-3 text-blue-400">#{item.code}</span>
            <span className="flex-1 p-3 ">{item.actually_maturity_at ? moment(item.actually_maturity_at).format("DD/MM/YYYY") : ""}</span>
            <span className="flex-1 p-3 ">{item.actually_refund_at ? moment(item.actually_refund_at).format("DD/MM/YYYY") : ""}</span>
            <span className="flex-1 p-3 ">{item.cancellation_date ? moment(item.cancellation_date).format("DD/MM/YYYY") : ""}</span>
            <span className="flex-1 p-3 ">{currencyFormatRound(item.value_total)}</span>
            <span className="flex-1 p-3 ">{currencyFormatRound(item.amount)}</span>
            <span className="w-[108px] items-center p-3">
                {checkShow() && <button
                    onClick={(e) => setOpenWarning(true)}
                    className="text-lmd text-blue-400"
                >
                    {t("de-posited")}
                </button>}
            </span>
            <ModalNotiFyWarning
                icon="warning"
                onCloseModal={setOpenWarning}
                isOpenModal={openWarning}
                onCancel={() => setOpenWarning(false)}
                onConfirm={() => handleClickDeDeposit(item)}
                message={t("confirm_cancel_order", { code: item.code })}
            />
        </div >
    )
})
