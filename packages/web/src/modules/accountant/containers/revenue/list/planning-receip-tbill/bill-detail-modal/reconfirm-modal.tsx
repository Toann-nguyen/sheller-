import { Modal } from "antd";
import { isNullOrEmpty, isVietnamesePhoneNumber } from "core-common";
import { RECONFIRM_SOLUTION, ResponseUseCase } from "core-model";
import { useManagementAccountantBillsContext, usePlanningReceiptBillDetailContext } from "core-modules";
import { observer } from "mobx-react";
import { forwardRef, useCallback, useEffect, useImperativeHandle, useState } from "react";
import { useTranslation } from "react-i18next";
import { hideLoading, showLoading } from "web-common";
import { ButtonBase, IconBase, Toast } from "web-components";
import { BillReconfirmForReceiptBill } from "./bill-update-reconfirm for-receipt";
import { ListTabInforReconcilation } from "./reconfirm-tab/list-tab-infor-reconcilation";
import "./style/bill-detail-modal.css";

interface IProps {
    refresh?: () => void
}

export const ReconfirmBillModal = observer(forwardRef(({ refresh }: IProps, ref) => {
    const [t] = useTranslation('accountant', { keyPrefix: "list" })
    const { data, loading, onReconfirmAgain, cancelTempBill, onRefresh } = usePlanningReceiptBillDetailContext();
    const [isOpen, setOpen] = useState<boolean>(false);
    const { onRefresh: TabRefresh } = useManagementAccountantBillsContext()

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

    const validateNewAccountSelected = async () => {
        let pass = true
        data.billDetail!.errorSelectPaymentMethod = undefined
        if (isNullOrEmpty(data.billDetail?.payment_method_id) || isNullOrEmpty(data.billDetail?.money_account_id)) {
            data.billDetail!.errorSelectPaymentMethod = 'error_select_payment_method'
            pass = false
        }
        return pass
    }


    const validateionBasicInformationInput = async () => {
        const fields = [
            {
                value: data.billDetail?.payerInformation?.name,
                validate() {
                    return isNullOrEmpty(data.billDetail?.payerInformation?.name)
                },
                errorField: 'errorPayername', errorMessage: 'error_payername'
            },
            {
                value: data.billDetail?.payerInformation?.address?.address,
                validate() {
                    return isNullOrEmpty(data.billDetail?.payerInformation?.address?.address)
                },
                errorField: 'errorSelectSpecialAddress', errorMessage: 'error_select_special_address'
            },
            {
                value: data.billDetail?.payerInformation?.address?.province,
                validate() {
                    return isNullOrEmpty(data.billDetail?.payerInformation?.address?.province)
                },
                errorField: 'errrorSelectAddress', errorMessage: 'error_select_address'
            },
            {
                value: data.billDetail?.payerInformation?.address?.district,
                validate() {
                    return isNullOrEmpty(data.billDetail?.payerInformation?.address?.district)
                },
                errorField: 'errrorSelectAddress', errorMessage: 'error_select_address'
            },
            {
                value: data.billDetail?.payerInformation?.address?.ward,
                validate() {
                    return isNullOrEmpty(data.billDetail?.payerInformation?.address?.ward)
                },
                errorField: 'errrorSelectAddress', errorMessage: 'error_select_address'
            },
            {
                value: data.billDetail?.payerInformation?.payer_phone_number,
                validate() {
                    return !isVietnamesePhoneNumber(data.billDetail?.payerInformation?.payer_phone_number)
                },
                errorField: 'errorPhone', errorMessage: 'error_phone'
            },
        ];
        fields.forEach(field => data.billDetail![field.errorField] = undefined);
        const invalidFields = fields.filter(field => field.validate());
        invalidFields.forEach(field => data.billDetail![field.errorField] = field.errorMessage);
        return invalidFields.length === 0;
    }

    const validatePartToUpdate = async () => {
        let pass = true
        if (data.billDetail?.is_update_payer_info) {
            pass = await validateionBasicInformationInput() && pass
        }
        if (data.billDetail?.is_update_money_account) {
            pass = await validateNewAccountSelected() && pass
        }
        if (data.billDetail?.is_update_amount) {
            data.billDetail.errorInputAmout = undefined
            if (isNullOrEmpty(data.billDetail?.real_bill_amount)) {
                data.billDetail.errorInputAmout = 'error_input_amout'
                pass = false
            }
        }
        return pass
    }

    const validateSelectSolution = async () => {
        let pass = true
        data.billDetail!.errorSelectSolution = undefined
        data.billDetail!.errorSelectPartToUpdate = undefined
        if (data.billDetail?.optionActive == RECONFIRM_SOLUTION.UPDATE) {

            if (data.billDetail?.is_update_payer_info == false &&
                data.billDetail?.is_update_money_account == false &&
                data.billDetail?.is_update_amount == false) {
                data.billDetail!.errorSelectPartToUpdate = 'error_select_part_to_update'
                pass = false
            }
        }
        if (data.billDetail?.optionActive == undefined) {
            data.billDetail!.errorSelectSolution = 'error_select_solution'
            pass = false
        }
        return pass
    }

    const validator = async () => {
        let pass = true
        pass = await validateSelectSolution()
        if (data.billDetail?.optionActive == RECONFIRM_SOLUTION.REJECT || data.billDetail?.optionActive == RECONFIRM_SOLUTION.CHANGE_ACCOUNT) {
            pass = true && pass
        }
        if (data.billDetail?.optionActive == RECONFIRM_SOLUTION.UPDATE) {
            pass = await validatePartToUpdate() && pass
        }
        return pass
    }

    const onReconfirmTempFail = async () => {
        try {
            let pass = await validator()
            if (pass) {
                showLoading()
                let res: ResponseUseCase<any> = {
                    status: false,
                    data: undefined,
                    message: "",
                }
                if (data.billDetail?.optionActive == RECONFIRM_SOLUTION.CHANGE_ACCOUNT || data.billDetail?.optionActive == RECONFIRM_SOLUTION.UPDATE) {
                    res = await onReconfirmAgain();
                }
                if (data.billDetail?.optionActive == RECONFIRM_SOLUTION.REJECT) {
                    res = await cancelTempBill();
                }
                if (res.status) {
                    Toast(res.message || "", "success")
                    TabRefresh()
                    close()
                }
                else {
                    Toast(res.message || "", "error")
                }
                hideLoading()
            }
        } catch (error) {
            console.warn(error)
        }
    }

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
                <span className="text-llg text-black font-medium">{t("reconfirm")}</span>
                <button onClick={close}>
                    <IconBase icon="close-outline" size={"16px"} />
                </button>
            </div>
            <div className="flex flex-row h-[calc(100%-52px)]">
                <BillReconfirmForReceiptBill />
                <ListTabInforReconcilation />
            </div>
            <div className="flex flex-row justify-between h-[50px] items-center px-3 border-t bg-white flex-none">
                <div className="flex flex-row space-x-3 items-center justify-end w-full">
                    <ButtonBase label={t("cancel")!} onClick={() => close()} size="xs" template="ActionBase" />
                    <ButtonBase label={t("confirm")!} size="xs" template="ActionBlue"
                        onClick={onReconfirmTempFail}
                    />
                </div>
            </div>
        </div>
    </Modal >
}))

