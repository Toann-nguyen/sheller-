import { isNullOrEmpty } from "core-common";
import { REFFERENCE_EXPENDITURE_TYPE } from "core-model";
import { useManagementExpenditureBillsContext, usePlanningExpenseBillDetailContext } from "core-modules";
import { observer } from "mobx-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { hideLoading, showLoading } from "web-common";
import { ButtonBase, Toast } from "web-components";
import { ModalNotiFyWarning } from "web-container";
import { AccountantExpenditure } from "./accountant-expenditure";
interface IProps {
    close: () => void;
}
export const BillSetupForSpendingPlan = observer(({ close }: IProps) => {
    const { data, onExxpenseForPlanning } = usePlanningExpenseBillDetailContext();
    const { onRefresh } = useManagementExpenditureBillsContext()
    const [t] = useTranslation('accountant', { keyPrefix: "list" })
    const [openModal, setOpenModal] = useState(false);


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

    const validatePaymenmethod = async () => {
        data.billDetail!.errorSelectPaymentMethod = undefined
        data.billDetail!.errorMoneyAccount = undefined
        if (data.billDetail!.payment_method_id == undefined) {
            data.billDetail!.errorSelectPaymentMethod = 'error_select_money_source'
            return false
        }
        if (Number(data.billDetail!.money_account_select?.amount) < Number(data.billDetail!.real_bill_amount)) {
            data.billDetail!.errorMoneyAccount = 'error_money_account'
            return false
        }
        return true
    }

    const validateOrder = async () => {
        let pass = true
        pass = await validateAllocationToOrder()
        return pass
    }

    const validateContract = async () => {
        let pass = true
        pass = await validateAllocationToContract()
        return pass
    }


    const validateCommon = async () => {
        let pass = true
        data.billDetail!.errorInputAmout = undefined
        data.billDetail!.errorPayername = undefined
        data.billDetail!.errorAddress = undefined
        data.billDetail!.errorMoneyCollect = undefined
        if (isNullOrEmpty(data.billDetail?.real_bill_amount) || data.billDetail?.real_bill_amount == "0") {
            data.billDetail!.errorInputAmout = 'error_input_amout'
            pass = false
        }
        if (isNullOrEmpty(data.billDetail!.receiverInformation?.receiver_name)) {
            data.billDetail!.errorPayername = 'error_epense_name'
            pass = false
        }
        if (isNullOrEmpty(data.billDetail!.receiverInformation?.address?.address)) {
            data.billDetail!.errorSpecialAddress = 'error_select_special_address'
            pass = false
        }
        if (isNullOrEmpty(data.billDetail!.receiverInformation?.address?.province)) {
            data.billDetail!.errorAddress = 'error_select_address'
            pass = false
        }
        if (isNullOrEmpty(data.billDetail!.receiverInformation?.address?.district)) {
            data.billDetail!.errorAddress = 'error_select_address'
            pass = false
        }
        if (isNullOrEmpty(data.billDetail!.receiverInformation?.address?.ward)) {
            data.billDetail!.errorAddress = 'error_select_address'
            pass = false
        }
        return pass
    }

    const validator = async () => {
        let pass: boolean[] = []

        if (data.billDetail?.expense_type === REFFERENCE_EXPENDITURE_TYPE.ORDER || data.billDetail?.expense_type === REFFERENCE_EXPENDITURE_TYPE.OTHER) {
            pass.push(await validateOrder())
        }
        if (data.billDetail?.expense_type === REFFERENCE_EXPENDITURE_TYPE.CONTRACT) {
            pass.push(await validateContract())
        }
        pass.push(await validateCommon())
        pass.push(await validatePaymenmethod())
        return !pass.some(el => el == false)
    }

    const onConfirm = async () => {
        showLoading()
        let res = await onExxpenseForPlanning();
        if (res.status) {
            Toast(res.message || "", "success")
            close()
            setOpenModal(false)
            onRefresh()
        }
        else {
            Toast(res.message || "", "error")
        }
        hideLoading()
    }

    const onExpense = async () => {
        try {
            let pass = await validator()
            if (pass) {
                setOpenModal(true)
            }
        } catch (error) {
            console.warn(error)
        }
    }

    return <div className="flex flex-col h-full w-[380px] flex-none  border-l">
        <div className="w-full h-full flex flex-col overflow-auto" style={{}}>
            <AccountantExpenditure />
        </div>
        <div className="flex flex-row justify-between h-[50px] flex-none items-center px-3 border-t bg-white">
            <div className="flex flex-row space-x-3 justify-end w-full">
                <ButtonBase label={t("cancel")!} onClick={() => close()} size="xs" template="ActionBase" />
                <ButtonBase label={t("expenditure")!} size="xs" template="ActionBlue"
                    onClick={onExpense}
                />
            </div>
        </div>
        <ModalNotiFyWarning
            icon="warning"
            onCloseModal={setOpenModal}
            isOpenModal={openModal}
            onCancel={() => { setOpenModal(false) }}
            onConfirm={() => onConfirm()}
            message={t("confirm_expense_message")}
        />
    </div >
})