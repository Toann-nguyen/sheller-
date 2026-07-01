import { ROLE } from "core-assets";
import { checkPermissionRole, isNullOrEmpty } from "core-common";
import { AccountantBillConfirmType, REFFERENCE_RECEIPT_TYPE } from "core-model";
import { PlanningReceiptBillActionType, useManagementAccountantBillsContext, usePlanningReceiptBillDetailContext } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { hideLoading, showLoading } from "web-common";
import { ButtonBase, Toast } from "web-components";
import { ReconciliationBill } from "./reconciliation-bill";
import { SalePaynowBill } from "./sale-paynow-bill";
interface IProps {
    close: () => void;
}
export const BillSetupForReceipt = observer(({ close }: IProps) => {
    const { data, onReconciliation, onUpdateTempBill } = usePlanningReceiptBillDetailContext();
    const { onRefresh } = useManagementAccountantBillsContext()
    const isAccountant = checkPermissionRole(ROLE.ROLE_TYPE_OWS_ACCOUNTANT)
    const [t] = useTranslation('accountant', { keyPrefix: "list" })

    const validateAllocationToOrder = async () => {
        let pass = true
        data.billDetail!.errorSelectPaymentMethod = undefined
        data.billDetail!.errorAllocation = undefined
        data.billDetail!.errorAllocationAmountToOrder = undefined
        let totalAllocation = data.billDetail!.category?.reduce((total, item) => total + Number(item.amount), 0)
        if (data.billDetail!.payment_method_id == undefined) {
            data.billDetail!.errorSelectPaymentMethod = 'error_select_payment_method'
            pass = false
        }
        if (data.billDetail!.category?.length == 0) {
            data.billDetail!.errorAllocation = 'error_allocation'
            pass = false
        }
        if (totalAllocation != data.billDetail!.real_bill_amount) {
            data.billDetail!.errorAllocationAmountToOrder = 'error_allocation_amount_to_order'
            pass = false
        }
        return pass
    }

    const validateAllocationToContract = async () => {
        let pass = true
        data.billDetail!.errorSelectPaymentMethod = undefined
        data.billDetail!.errorAllocation = undefined
        data.billDetail!.errorAllocationAmountToContract = undefined
        let totalAllocation = data.billDetail!.category?.reduce((total, item) => total + Number(item.amount), 0)
        if (data.billDetail!.payment_method_id == undefined) {
            data.billDetail!.errorSelectPaymentMethod = 'error_select_payment_method'
            pass = false
        }
        if (data.billDetail!.category?.length == 0) {
            data.billDetail!.errorAllocation = 'error_allocation'
            pass = false
        }
        if (totalAllocation != data.billDetail!.real_bill_amount) {
            data.billDetail!.errorAllocationAmountToContract = 'error_allocation_amount_to_contract'
            pass = false
        }
        if (!validateSubCategoryAmount()) {
            pass = false
        }
        return pass
    }

    const validateOrder = async () => {
        let pass = true
        if (isAccountant) {
            pass = await validateionBasicInformationInput() && pass;
            pass = await validateAllocationToOrder() && pass;
        }
        if (!isAccountant) {
            pass = await validateionBasicInformationInput() && pass;
            pass = await validateOther() && pass;
        }
        return pass
    }

    const validateContract = async () => {
        let pass = true
        if (isAccountant) {
            pass = await validateionBasicInformationInput() && pass
            pass = await validateAllocationToContract() && pass
        }
        if (!isAccountant) {
            pass = await validateionBasicInformationInput() && pass
            pass = await validateOther() && pass
        }
        return pass
    }


    const validateOther = async () => {
        let pass = true
        data.billDetail!.errorSelectPaymentMethod = undefined
        data.billDetail!.errorMoneyCollect = undefined

        if (data.billDetail!.payment_method_id == undefined) {
            data.billDetail!.errorSelectPaymentMethod = 'error_select_payment_method'
            pass = false
        }
        if (data.billDetail!.real_bill_amount == undefined || data.billDetail!.real_bill_amount == "0") {
            data.billDetail!.errorMoneyCollect = 'error_money_collect'
            pass = false
        }

        const basicInfoValid = await validateionBasicInformationInput();
        return pass && basicInfoValid
    }

    const validateionBasicInformationInput = async () => {
        const fields = [
            { value: data.billDetail?.payerInformation?.name, errorField: 'errorPayername', errorMessage: 'error_payername' },
            { value: data.billDetail?.payerInformation?.address?.address, errorField: 'errorSelectSpecialAddress', errorMessage: 'error_select_special_address' },
            { value: data.billDetail?.payerInformation?.address?.province, errorField: 'errrorSelectAddress', errorMessage: 'error_select_address' },
            { value: data.billDetail?.payerInformation?.address?.district, errorField: 'errrorSelectAddress', errorMessage: 'error_select_address' },
            { value: data.billDetail?.payerInformation?.address?.ward, errorField: 'errrorSelectAddress', errorMessage: 'error_select_address' },
            { value: data.billDetail?.payerInformation?.reason_for_payment, errorField: 'errorSelectReason', errorMessage: 'error_select_reason' },
        ];
        fields.forEach(field => data.billDetail![field.errorField] = undefined);
        const invalidFields = fields.filter(field => isNullOrEmpty(field.value));
        invalidFields.forEach(field => data.billDetail![field.errorField] = field.errorMessage);
        return invalidFields.length === 0;

    }

    const ValidateToRecofirm = async () => {
        let pass = true
        data.billDetail!.errorConfirmMessage = undefined
        if (isNullOrEmpty(data.billDetail!.confirm_mesage)) {
            data.billDetail!.errorConfirmMessage = 'error_confirm_message'
            pass = false
        }
        return pass
    }


    const validateSubCategoryAmount = () => {
        let pass = true
        data.billDetail!.category?.forEach((item) => {
            item.errorAmount = undefined
            item.errorOrder = undefined
            item.errorAllocation = undefined
            item.errorTotalSubCateGory = undefined
            let totalSubCategory = item.subCategory?.reduce((total, subItem) => total + Number(subItem.amount), 0)
            if (isNullOrEmpty(item.amount)) {
                item.errorAmount = 'error_amount'
                pass = false
            }
            if (isNullOrEmpty(item.orderSelect?.id)) {
                item.errorOrder = 'error_order'
                pass = false
            }
            if (item.subCategory?.length == 0) {
                item.errorAllocation = 'error_allocation'
                pass = false
            }
            if (totalSubCategory != Number(item.amount)) {
                item.errorTotalSubCateGory = 'error_total_sub_category'
                pass = false
            }
        })
        return pass
    }

    const validateToPayNow = async () => {
        let pass = true
        if (data.billDetail?.income_type == REFFERENCE_RECEIPT_TYPE.ORDER) {
            pass = await validateAllocationToOrder()
        }
        if (data.billDetail?.income_type == REFFERENCE_RECEIPT_TYPE.CONTRACT) {
            pass = await validateAllocationToContract()
        }
        if (data.billDetail?.income_type == REFFERENCE_RECEIPT_TYPE.OTHER) {
            pass = await validateAllocationToOrder()
        }
        return pass
    }

    const validatorTempBillReconcilation = async () => {
        let pass = true
        if (data.billDetail?.accoutantConfirmType === AccountantBillConfirmType.PAY_FULL_CORRECT) {
            pass = await validateToPayNow()
        }
        if (data.billDetail?.accoutantConfirmType === AccountantBillConfirmType.RECONFIRM) {
            pass = await ValidateToRecofirm()
        }
        if (data.billDetail?.accoutantConfirmType === AccountantBillConfirmType.REJECT) {
            pass = await ValidateToRecofirm()
        }
        return pass
    }

    const validateTempBillUpdate = async () => {
        switch (data.billDetail?.income_type) {
            case REFFERENCE_RECEIPT_TYPE.ORDER:
                return await validateOrder();
            case REFFERENCE_RECEIPT_TYPE.CONTRACT:
                return await validateContract();
            case REFFERENCE_RECEIPT_TYPE.OTHER:
                return await validateOther();
            default:
                return false;
        }
    };


    const onReconcialiation = async () => {
        try {
            let pass = await validatorTempBillReconcilation()
            if (pass) {
                showLoading()
                let res = await onReconciliation();
                if (res.status) {
                    Toast(res.message || "", "success")
                    onRefresh()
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
    const onUpdateTemp = async () => {
        try {
            let pass = await validateTempBillUpdate()
            if (pass) {
                showLoading()
                let res = await onUpdateTempBill();
                if (res.status) {
                    Toast(res.message || "", "success")
                    onRefresh()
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

    return <div className="flex flex-col w-[380px] flex-none h-full border-l">
        {data.actionType === PlanningReceiptBillActionType.RECONCILIATION &&
            <div className="w-full h-full flex flex-col overflow-y-auto" >
                <ReconciliationBill />
                <div className="flex flex-row justify-between h-[50px] items-center px-3 border-t bg-white flex-none">
                    <div />
                    <div className="flex flex-row space-x-3 items-center">
                        <ButtonBase label={t("cancel")!} onClick={() => {
                            close();
                        }} size="xs" template="ActionBase" />
                        <ButtonBase label={t("confirm")!} size="xs" template="ActionBlue"
                            onClick={onReconcialiation}
                        />
                    </div>
                </div>
            </div>
        }
        {
            data.actionType === PlanningReceiptBillActionType.UPDATE &&
            <div className="w-full h-full flex flex-col overflow-y-auto" >
                <div className="flex flex-col w-full h-full overflow-y-auto">
                    <SalePaynowBill />
                </div>
                <div className="flex flex-row justify-between h-[50px] items-center px-3 border-t bg-white flex-none">
                    <div className="flex flex-row space-x-3 items-center w-full justify-end">
                        <ButtonBase label={t("cancel")!} onClick={() => {
                            close();
                        }} size="xs" template="ActionBase" />
                        <ButtonBase label={t("confirm")!} size="xs" template="ActionBlue"
                            onClick={onUpdateTemp}
                        />
                    </div>
                </div>
            </div>
        }
    </div >
})