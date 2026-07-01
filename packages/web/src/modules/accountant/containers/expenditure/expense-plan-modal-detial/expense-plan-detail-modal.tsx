import { Modal } from "antd";
import { usePlanningExpenseBillDetailContext } from "core-modules";
import { useCoreStores } from "core-store";
import { observer } from "mobx-react";
import moment from "moment";
import { forwardRef, useCallback, useEffect, useImperativeHandle, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { hideLoading, showLoading } from "web-common";
import { IconBase } from "web-components";
import { PrintPreviewExpenseBill } from "web-container";
import { BillSetupForSpendingPlan } from "./bill-setup-for-planning";
import './expense-plan-detail-modal.css';

interface IProps {
    refresh?: () => void
}

export const ExpensePlanDetailModal = observer(forwardRef(({ refresh }: IProps, ref) => {
    const [t] = useTranslation('accountant', { keyPrefix: "list" })
    const { data, loading, onRefresh } = usePlanningExpenseBillDetailContext();
    const [isOpen, setOpen] = useState<boolean>(false);

    const { sessionStore } = useCoreStores()

    useEffect(() => {
        if (loading) {
            showLoading()
        } else {
            hideLoading()
        }
    }, [loading])

    useEffect(() => {
        if (isOpen) {
            onRefresh()
        }
    }, [isOpen])

    let dataBill = useMemo(() => {
        let newbill: any = {
            order: data.billDetail?.order,
            contract: data.billDetail?.contract,
            amount: data.billDetail?.real_bill_amount ? Number(data.billDetail.real_bill_amount) : "",
            payment_at: moment(),
            descriptions: data.billDetail?.receiverInformation?.reason_for_payment ? data.billDetail?.receiverInformation?.reason_for_payment : undefined,
            receiver_name: data.billDetail?.receiverInformation.receiver_name,
            receiver_address: data.billDetail?.receiverInformation.address?.address,
            province: data.billDetail?.receiverInformation.address?.province,
            district: data.billDetail?.receiverInformation.address?.district,
            ward: data.billDetail?.receiverInformation.address?.ward,
            receiver_information: {
                user_id: data.billDetail?.spender ? data.billDetail?.spender?.id : sessionStore.profile?.id,
                user_name: data.billDetail?.spender ? data.billDetail?.spender?.fullname : sessionStore.profile?.fullname,
            },
            money_account_select: {
                id: data.billDetail?.money_account_select ? data.billDetail.money_account_select.id : undefined,
                number: data.billDetail?.money_account_select ? data.billDetail.money_account_select.number : undefined,
                bank_name: data.billDetail?.money_account_select ? data.billDetail.money_account_select.bank_name : undefined,
                owner: data.billDetail?.money_account_select ? data.billDetail.money_account_select.owner : undefined
            },
            payment_method: data.billDetail?.payment_method ? data.billDetail?.payment_method : undefined,
        }
        return newbill
    }, [JSON.stringify(data.billDetail)])

    const close = useCallback(() => {
        setOpen(false)
    }, [])

    const open = useCallback(() => {

        setOpen(true)
    }, [])

    useImperativeHandle(ref, () => ({
        close,
        open
    }))

    return <Modal
        style={{ top: "5vh", padding: 0, paddingLeft: "12%", paddingRight: "10%" }}
        bodyStyle={{ height: "80vh", padding: 0 }}
        closable={false}
        width={"100vw"}
        open={isOpen}
        footer={null}
        className="expense-bill-detail-modal"
    >
        <div className="flex flex-col h-full w-full">
            <div className="flex flex-row justify-between flex-none items-center h-[52px] px-3 border-b">
                <span className="text-llg text-black font-medium">{t("expenditure")}</span>
                <button onClick={close}>
                    <IconBase icon="close-outline" size={"16px"} />
                </button>
            </div>
            <div className="flex flex-row h-[calc(100%-52px)] ">
                <div className='w-full overflow-y-auto flex flex-row justify-center py-4 px-14 bg-gray-50'>
                    <div className='aspect-[297/210] w-full h-full'>
                        <PrintPreviewExpenseBill
                            dataBill={dataBill}
                            type="preview"
                            pageSize='A4'
                        />
                    </div>
                </div>
                <BillSetupForSpendingPlan close={close} />
            </div>
        </div>
    </Modal >
}))

