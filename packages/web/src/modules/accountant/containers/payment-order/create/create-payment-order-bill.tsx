import { Modal } from "antd";
import { isNullOrEmpty } from "core-common";
import { APPROVE_PAYMENT_ORDER_TYPE } from "core-model";
import { useCreatePaymentOrderBillContext, useManagementPaymentOrdersContext } from "core-modules";
import { observer } from 'mobx-react';
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { hideLoading, showLoading } from "web-common";
import { ButtonAdd, ButtonBase, IconBase, Toast } from "web-components";
import { ModalNotiFyWarning } from "web-container";
import { ModalTransferPaymentOrder } from "../modal-transfer-money/modal-transfer-payment-order";
import { HeaderPaymentOrderbill } from './header';
import { HeaderTitle } from './header-title';
import { InforPaymentOrderBill } from './infor-bill';
import { TabListContent } from './tab-list';
const { confirm } = Modal
interface IProps {
}

type NextStepType = "cancel" | "next"


export const CreatePaymentOrderBill = observer((props: IProps) => {
    const [t, i18n, ready] = useTranslation('payment-order');
    const { data, onCreateData, rejectBill, clearData, onUpdateData } = useCreatePaymentOrderBillContext()
    const { onRefresh } = useManagementPaymentOrdersContext();
    const [openModal, setOpenModal] = useState(false)
    const [openModaInstructTransfer, setOpenModalInstructTransfer] = useState(false)

    const onValidateStep2 = () => {
        let allApprove = data.approvers.every(item => item.approval_status == APPROVE_PAYMENT_ORDER_TYPE.APPROVE)
        if (!allApprove) {
            activeModalAskToContinue()
        }
        return allApprove
    }

    const onValidateStep3 = () => {
        let pass = true
        let isTransfer = data.expenseSheet?.money_transfer?.id
        if (!Boolean(isTransfer)) {
            activeModalWaningStep3()
            pass = false
        }
        return pass
    }


    const validateUpdateNext = () => {
        let pass = true
        if (data.step == 2) {
            pass = onValidateStep2()
        }
        if (data.step == 3) {
            pass = onValidateStep3()
        }
        return pass
    }

    const onValidateStep1 = async () => {
        data.error_select_requirer = ""
        data.error_enter_money = ""
        data.error_enter_benificiaries = ""
        data.error_enter_approver = ""
        data.error_select_expense_plan = ""
        let pass = true

        if (!data.requirer?.id) {
            data.error_select_requirer = "error_select_requirer";
            pass = false && pass
        }
        if (!data.receiverInformation.receiver_id) {
            data.error_enter_benificiaries = "eror_enter_benificiaries";
            pass = false && pass
        }
        if (data.approvers.length == 0) {
            data.error_enter_approver = "error_enter_approver";
            pass = false && pass
        }
        if (data.isCheckSpendingPlan && !data.spendingPlanSelect) {
            data.error_select_expense_plan = "error_select_expense_plan";
            pass = false && pass
        }
        if (isNullOrEmpty(data.money_amount)) {
            data.error_enter_money = "error_enter_money";
            pass = false && pass
        }
        return pass
    }

    const onValidateUpdate = async (action) => {
        let pass = true
        switch (action) {
            case "save":
                pass = true
                break;
            case "next":
                pass = validateUpdateNext()
                break;
            default:
                break;
        }
        return pass
    }

    const onSave = async (action: "save" | "next") => {
        let res = true
        let check = await onValidateStep1()
        if (!check) {
            return false
        }
        showLoading()
        try {
            let res = await onCreateData(action)
            if (res.status) {
                Toast(res.message || "", "success")
            } else {
                Toast(res.message || "", "error")
            }
        } catch (error) {
            console.log(error)
        }
        hideLoading()
        return res
    }

    const onUpdate = async (action: "save" | "next") => {
        let res = true
        try {
            let check = await onValidateUpdate(action)
            if (!check) {
                return false
            }
            showLoading()
            let res = await onUpdateData(action)
            if (res.status) {
                Toast(res.message || "", "success")
            } else {
                Toast(res.message || "", "error")
            }
        } catch (e) {
            console.log(e)
        }
        hideLoading()
        return res
    }

    const onContinue = async () => {
        if (data.step == 1) {
            if (data.id) {
                return onUpdate('next')
            }
            if (!data.id) {
                return onSave("next")
            }
        }
        if (data.step == 2) {
            let res = await onUpdate('next')
            if (res) {
                setOpenModalInstructTransfer(true)
            }
            return
        }
        if (data.step == 3) {
            return onUpdate('next')
        }
        if (data.step == 4) {

        }
        return
    }


    const onClose = () => {
        clearData()
        onRefresh();
    }

    const onActionSave = async () => {
        if (data.step == 1) {
            if (data.id) {
                let res = await onUpdate("save")
                if (res) {
                    onClose()
                }
            }
            if (!data.id) {
                let res = await onSave("save")
                if (res) {
                    onClose()
                }
            }
        }
        if (data.step > 1) {
            onUpdate("save")
        }
    }

    const onRejectBill = async () => {
        try {
            let res = await rejectBill()
            if (res.status) {
                Toast(res.message || "", "success")
                onClose()
            } else {
                Toast(res.message || "", "error")
            }
        } catch (error) {
            console.log(error)
        }
    }

    const activeModalTocloseV2 = () => {
        if (data.step == 1) {
            openModalAshToSave()
        }
        if (data.step > 1) {
            onClose()
        }
    }

    const activeModateToClose = () => {
        confirm({
            title: t('warning'),
            content: t('cancel_bill_warnning'),
            okText: t('confirm'),
            onOk() {
                onRejectBill()
            },
            onCancel() {
                onClose()
            },
        })
    }
    const activeModalWaningStep3 = () => {
        confirm({
            title: t('warning'),
            content: t('modal_warning_step3'),
            okText: t('confirm'),
            onOk() {

            },
            onCancel() {
            },
        })
    }

    const activeModalAskToContinue = () => {
        confirm({
            title: t('warning'),
            content: t('modal_warning_approve'),
            okText: t('confirm'),
            onOk() {
            },
            onCancel() {
            },
        })
    }
    const openModalAshToSave = () => {
        confirm({
            title: t('warning'),
            content: t('save_bill_recent_create'),
            okText: t('confirm'),
            onOk() {
                onActionSave()
            },
            onCancel() {
                onClose()
            },
        })
    }

    const onToggleAction = (type: NextStepType) => {
        if (type == "cancel") {
            activeModateToClose()
        }
        if (type == "next") {
            onContinue()
        }
    }

    const handleConfirmTransfer = () => {
        data.isOpenModalTransferBill = false
    }
    const hanđleOpenModalTransfer = () => {
        data.isOpenModalTransferBill = true
        setOpenModalInstructTransfer(false)
    }

    return (
        <div className='w-full z-0 bg-white' >
            <HeaderPaymentOrderbill />
            <HeaderTitle />
            <InforPaymentOrderBill />
            <TabListContent />
            <div className="w-full h-[52px] border-y py-[10px] px-3 flex flex-row items-center justify-end space-x-2">
                {data.step <= 3 && <ButtonBase
                    label={t('close') || ''}
                    onClick={() => activeModalTocloseV2()}
                    size='xs'
                />}
                {data.step <= 3 && <ButtonAdd
                    menus={[
                        {
                            key: '1',
                            icon: <IconBase icon='delete-outline' size={'16px'} color={Colors.red[400]} />,
                            label: t('cancel'),
                            onClick: () => {
                                onToggleAction("cancel")
                            }
                        },
                    ]}
                    iconLeft={"arrowright"}
                    label={t("next") || ""}
                    template='ActionBlue'
                    onClick={() => onToggleAction("next")}
                />}
                {data.step > 3 && <ButtonBase
                    label={t('complete') || ''}
                    template='ActionBlue'
                    iconLeft="complete"
                    onClick={() => activeModalTocloseV2()}
                    size='xs'
                />}
            </div>
            <ModalNotiFyWarning
                icon="verified-outline"
                onCloseModal={setOpenModal}
                isOpenModal={openModal}
                onCancel={() => { setOpenModal(false) }}
                onConfirm={() => handleConfirmTransfer()}
                message={t("cancel_plan_message")}
            />
            <ModalNotiFyWarning
                icon="verified-outline"
                iconColor="grenn"
                onCloseModal={setOpenModalInstructTransfer}
                isOpenModal={openModaInstructTransfer}
                onCancel={() => { setOpenModalInstructTransfer(false) }}
                onConfirm={() => hanđleOpenModalTransfer()}
                buttonConfirmText={t("transfer") || ""}
                buttonCancelText={t("transfer_later") || ""}
                message={t("system_create", { bill: data.expenseSheet?.code })}
            />
            <ModalTransferPaymentOrder
                openModal={data.isOpenModalTransferBill}
                setOpen={(value) => {
                    data.isOpenModalTransferBill = value
                }}
            />

        </div >

    )
})