import { Modal } from "antd";
import { ReceiptPrintTemplateModal } from "core-model";
import { PlanningReceiptBillActionType, usePlanningReceiptBillDetailContext } from "core-modules";
import { useCoreStores } from "core-store";
import { observer } from "mobx-react";
import moment from "moment";
import { forwardRef, useCallback, useEffect, useImperativeHandle, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { hideLoading, showLoading } from "web-common";
import { IconBase } from "web-components";
import { PrintPreviewReceipt } from "web-container";
import { BillSetupForReceipt } from "./bill-setup for-receipt";
import { BillSetupForPlanningIncome } from "./bill-setup-for-planning";
import "./style/bill-detail-modal.css";
interface IProps {
    refresh?: () => void
}

export const PlanningBillDetailModal = observer(forwardRef(({ refresh }: IProps, ref) => {
    const [t] = useTranslation('accountant', { keyPrefix: "list" })
    const { data, loading, onRefresh } = usePlanningReceiptBillDetailContext();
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
        let newbill: ReceiptPrintTemplateModal = {
            header: {
                code: data.billDetail?.code,
                amount: data.billDetail?.real_bill_amount ? (data.billDetail.real_bill_amount) : "",
                created_at: data.billDetail?.created_at ? moment((data.billDetail?.created_at)) : moment(),
            },
            order: data.billDetail?.order,
            contract: data.billDetail?.contract,
            amount: data.billDetail?.real_bill_amount ? data.billDetail.real_bill_amount : "",
            created_at: data.billDetail?.created_at ? moment((data.billDetail?.created_at)) : moment(),
            reason: data.billDetail?.payerInformation?.reason_for_payment ? data.billDetail?.payerInformation?.reason_for_payment : undefined,
            payer_name: data.billDetail?.payerInformation.name,
            payer_address: data.billDetail?.payerInformation.address?.address,
            province: data.billDetail?.payerInformation.address?.province,
            district: data.billDetail?.payerInformation.address?.district,
            ward: data.billDetail?.payerInformation.address?.ward,

            created_by: {
                id: data.billDetail?.collecter ? data.billDetail?.collecter.id : sessionStore.profile?.id,
                fullname: data.billDetail?.collecter ? data.billDetail?.collecter.fullname : sessionStore.profile?.fullname,
            },
            money_account: data.billDetail?.money_account,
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
        className="bill-detail-modal"
    >
        <div className="flex flex-col h-full w-full">
            <div className="flex flex-row justify-between flex-none items-center h-[52px] px-3 border-b">
                {data.actionType == PlanningReceiptBillActionType.PAYNOW &&
                    <span className="text-llg text-black font-medium">{t("collect_money")}</span>
                }
                {data.actionType == PlanningReceiptBillActionType.RECONCILIATION &&
                    <span className="text-llg text-black font-medium">{t("reconciliation")}</span>
                }
                {data.actionType == PlanningReceiptBillActionType.UPDATE &&
                    <span className="text-llg text-black font-medium">{t("update")}</span>
                }
                {data.actionType == PlanningReceiptBillActionType.RECORFIRM &&
                    <span className="text-llg text-black font-medium">{t("reconfirm")}</span>
                }
                <button onClick={close}>
                    <IconBase icon="close-outline" size={"16px"} />
                </button>
            </div>
            <div className="flex flex-row h-[calc(100%-52px)] ">
                <div className='w-full overflow-y-auto flex flex-row justify-center py-4 px-14 bg-gray-50'>
                    <div className='aspect-[297/210] w-full h-full'>
                        <PrintPreviewReceipt
                            dataBill={dataBill}
                            type="preview"
                            pageSize='A4'
                        />
                    </div>
                </div>
                {data.actionType == PlanningReceiptBillActionType.PAYNOW &&
                    <BillSetupForPlanningIncome close={close} />
                }
                {data.actionType != PlanningReceiptBillActionType.PAYNOW &&
                    <BillSetupForReceipt close={close} />
                }
            </div>
        </div>
    </Modal >
}))

