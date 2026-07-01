import classNames from "classnames"
import { ROLE } from "core-assets"
import { checkPermissionRole, isNullOrEmpty } from "core-common"
import { REFFERENCE_RECEIPT_TYPE } from "core-model"
import { useCreateReceiptBillsContext, useManagementAccountantBillsContext } from "core-modules"
import { useCoreStores } from "core-store"
import { observer } from "mobx-react"
import { useRef, useState } from "react"
import { useTranslation } from "react-i18next"
import { hideLoading, showLoading } from "web-common"
import { ButtonBase, Toast } from "web-components"
import { ModalNotiFyWarning } from "web-container"
import { ModalWarningAddNewBill } from "./modal-warning/modal-warnning-add-new-bill"
import { MakeBillStep1 } from "./step/make-bill-step-1"
import { MakeBillStep2 } from "./step/make-bill-step-2"
import { MakeBillStep3 } from "./step/make-bill-step-3"

type ActionType = "collect" | "complete" | "continue"

interface Iprops {
    onCLoseModal?: () => void
}

export const HandleReceiptBillPlayGround = observer(({ onCLoseModal }: Iprops) => {
    const { data, clearData, onCreateReceiptBillDraft } = useCreateReceiptBillsContext()
    const { onRefresh } = useManagementAccountantBillsContext();
    const modalRef = useRef<any>();
    const [t, i18n, ready] = useTranslation("accountant", { keyPrefix: "receipt_bill" });
    const { sessionStore } = useCoreStores()
    const isAccountant = checkPermissionRole(ROLE.ROLE_TYPE_OWS_ACCOUNTANT)
    const [openModalWarningAccountant, setOpenModalWarningccountant] = useState(false)
    const [openModalWarningSale, setOpenModalWarningSale] = useState(false)
    const [message, setMessage] = useState("error_input_amout")

    const onToggleAction = (type: ActionType) => () => {
        if (type === "continue") {
            onNextStep1()
        }
        if (type === "collect") {
            onNextStep2()
        }
        if (type === "complete") {
            onComplete()
        }
    }

    const onComeBack = () => {
        data.step = data.step - 1
    }

    const onToggleActionCloseAction = () => () => {
        if (data.step == 1) {
            onCloseBill()
        }
        if (data.step == 2) {
            onComeBack()
        }
        if (data.step == 3) {
            onComeBack()
        }
    }

    const returnCloseLabel = () => {
        if (data.step === 1) {
            return t('close')
        }
        if (data.step === 2) {
            return t('comback')
        }
        if (data.step === 3) {
            return t('comback')
        }
        return t('close')
    }


    const returnLabel = () => {
        if (data.step === 1) {
            return t('continue')
        }
        if (data.step === 2) {
            return t('collect_monney')
        }
        if (data.step === 3) {
            return t('complete')
        }
        return t('continue')
    }

    const returnIcon = () => {
        if (data.step === 1) {
            return "arrowright"
        }
        if (data.step === 2) {
            return "verified-outline"
        }
        if (data.step === 3) {
            return "complete"
        }
        return "save-outline"
    }
    const dataStep = [
        { key: 1, label: t('create_bill') },
        { key: 2, label: t('collect_monney') },
        { key: 3, label: t('complete') },
    ]

    const onCloseBill = () => {
        onCLoseModal && onCLoseModal()
        onRefresh()
        clearData()
    }

    const validateAcountantSelectPlan = async () => {
        let pass = true
        setMessage("")
        if (data.referenceSubjectTypeToBIll === REFFERENCE_RECEIPT_TYPE.ORDER) {
            if (Number(data.expect_bill_amount) == Number(data.orderSelect?.totalUnColectionInBill)) {
                if (!isSomePlanCheck()) {
                    setMessage("error_slect_plan")
                    setOpenModalWarningccountant(true)
                    pass = false
                }
            }
            if (Number(data.expect_bill_amount) > Number(data.orderSelect?.totalUnColectionInBill)) {
                setMessage("money_overflow")
                setOpenModalWarningccountant(true)
                pass = false
            }
            if (Number(data.expect_bill_amount) < Number(data.orderSelect?.totalUnColectionInBill)) {
                let totalAmountPlanCheck = data.orderSelect?.income_plan.filter(item => item.isCheck == true).reduce((acc, cur) => acc + Number(cur.expected_amount), 0)
                if (!isSomePlanCheck()) {
                    setMessage("error_slect_plan")
                    setOpenModalWarningccountant(true)
                    pass = false
                }
                if (isSomePlanCheck()) {
                    if (Number(data.expect_bill_amount) != Number(totalAmountPlanCheck)) {
                        setMessage("money_not_match")
                        setOpenModalWarningccountant(true)
                        pass = false
                    }
                }
            }
        }
        if (data.referenceSubjectTypeToBIll === REFFERENCE_RECEIPT_TYPE.CONTRACT) {
            if (Number(data.expect_bill_amount) == Number(data.contractSelect?.totalUnColectionInBill)) {
                pass = true
            }

            if (Number(data.expect_bill_amount) > Number(data.contractSelect?.totalUnColectionInBill)) {
                setMessage("money_overflow")
                setOpenModalWarningccountant(true)
                pass = false
            }

            if (Number(data.expect_bill_amount) < Number(data.contractSelect?.totalUnColectionInBill)) {
                let totalAmountPlanCheck = data.contractSelect?.income_plan.filter(item => item.isCheck).reduce((acc, cur) => acc + Number(cur.expected_amount), 0)
                if (Number(data.expect_bill_amount)! != totalAmountPlanCheck) {
                    if (isSomePlanCheck()) {
                        setMessage("money_not_match")
                        setOpenModalWarningccountant(true)
                        pass = false
                    }
                    if (!isSomePlanCheck()) {
                        setMessage("error_slect_plan")
                        setOpenModalWarningccountant(true)
                        pass = false
                    }
                }
            }
        }
        return pass
    }

    const validateSaleSelectPlan = async () => {
        let pass = true
        if (data.referenceSubjectTypeToBIll === REFFERENCE_RECEIPT_TYPE.ORDER) {
            let isCheckPlan = data.orderSelect?.income_plan.some(el => el.isCheck)
            if (!isCheckPlan) {
                setOpenModalWarningSale(true)
                pass = false
            }
        }
        if (data.referenceSubjectTypeToBIll === REFFERENCE_RECEIPT_TYPE.CONTRACT) {
            let isCheckPlan = data.contractSelect?.income_plan.some(el => el.isCheck)
            if (!isCheckPlan) {
                setOpenModalWarningSale(true)
                pass = false
            }
        }
        return pass
    }

    const validateSelectPlan = async () => {
        let pass = false
        if (isAccountant) {
            pass = await validateAcountantSelectPlan()
        }
        if (!isAccountant) {
            pass = await validateSaleSelectPlan()
        }
        return pass
    }

    const validateAllocationToOrder = async () => {
        let pass = true
        data.collection.errorSelectPaymentMethod = undefined
        data.collection.errorAllocation = undefined
        data.collection.errorAllocationAmountToOrder = undefined
        let totalAllocation = data.collection.category?.reduce((total, item) => total + Number(item.amount), 0)
        if (data.collection.payment_method_id == undefined) {
            data.collection.errorSelectPaymentMethod = 'error_select_payment_method'
            pass = false
        }
        if (data.collection.category?.length == 0) {
            data.collection.errorAllocation = 'error_allocation'
            pass = false
        }
        if (totalAllocation != data.collection.real_bill_amount) {
            data.collection.errorAllocationAmountToOrder = 'error_allocation_amount_to_order'
            pass = false
        }
        return pass
    }

    const validateSubCategoryAmount = () => {
        let pass = true
        data.collection.category?.forEach((item) => {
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
        data.collection.errorSelectPaymentMethod = undefined
        data.collection.errorAllocation = undefined
        data.collection.errorAllocationAmountToContract = undefined
        let totalAllocation = data.collection.category?.reduce((total, item) => total + Number(item.amount), 0)
        if (data.collection.payment_method_id == undefined) {
            data.collection.errorSelectPaymentMethod = 'error_select_payment_method'
            pass = false
        }
        if (data.collection.category?.length == 0) {
            data.collection.errorAllocation = 'error_allocation'
            pass = false
        }
        if (totalAllocation != data.collection.real_bill_amount) {
            data.collection.errorAllocationAmountToContract = 'error_allocation_amount_to_contract'
            pass = false
        }
        if (!validateSubCategoryAmount()) {
            pass = false
        }
        return pass
    }

    const isSomePlanCheck = () => {
        let pass: boolean | undefined = false
        if (data.referenceSubjectTypeToBIll === REFFERENCE_RECEIPT_TYPE.ORDER) {
            pass = data.orderSelect?.income_plan.some(el => el.isCheck)
        }
        if (data.referenceSubjectTypeToBIll === REFFERENCE_RECEIPT_TYPE.CONTRACT) {
            pass = data.orderSelect?.income_plan.some(el => el.isCheck)
        }
        return pass
    }

    const validateComonStep1 = async () => {
        let pass = true
        data.errorPayementDueDate = undefined
        data.errorInputAmout = undefined
        data.errorPayername = undefined
        data.errorAdress = undefined
        data.errorSelectReason = undefined
        data.errorSpecialAddress = undefined
        data.errorSelectRef = undefined
        if (data.payement_due_date == undefined) {
            data.errorPayementDueDate = 'error_payement_due_date'
            pass = false
        }
        if (isNullOrEmpty(data.expect_bill_amount) || data.expect_bill_amount == "0" || data.expect_bill_amount == "") {
            data.errorInputAmout = 'error_input_amout'
            pass = false
        }
        if (data.referenceSubjectTypeToBIll == undefined) {
            data.errorSelectRef = 'error_select_ref'
            pass = false
        }
        if (isNullOrEmpty(data.payerInformation?.name)) {
            data.errorPayername = 'error_payername'
            pass = false
        }
        if (isNullOrEmpty(data.payerInformation?.address?.address)) {
            data.errorSpecialAddress = 'error_select_special_address'
            pass = false
        }
        if (isNullOrEmpty(data.payerInformation?.address?.province)) {
            data.errorAdress = 'error_address'
            pass = false
        }
        if (isNullOrEmpty(data.payerInformation?.address?.district)) {
            data.errorAdress = 'error_address'
            pass = false
        }
        if (isNullOrEmpty(data.payerInformation?.address?.ward)) {
            data.errorAdress = 'error_address'
            pass = false
        }
        if (isNullOrEmpty(data.payerInformation?.reason_for_payment)) {
            data.errorSelectReason = 'error_select_reason'
            pass = false
        }
        return pass
    }

    const validateOrderStep2 = async () => {
        let pass = true
        if (isAccountant) {
            pass = await validateAllocationToOrder()
        }
        if (!isAccountant) {
            pass = await validateOtherStep2()
        }
        return pass
    }

    const validateContractStep2 = async () => {
        let pass = true
        if (isAccountant) {
            pass = await validateAllocationToContract()
        }
        if (!isAccountant) {
            pass = await validateOtherStep2()
        }
        return pass
    }

    const validateOtherStep2 = async () => {
        let pass = true
        data.collection.errorSelectPaymentMethod = undefined
        data.collection.errorMoneyCollect = undefined
        if (data.collection.payment_method_id == undefined) {
            data.collection.errorSelectPaymentMethod = 'error_select_payment_method'
            pass = false
        }
        if (data.collection.real_bill_amount == undefined || data.collection.real_bill_amount == "0") {
            data.collection.errorMoneyCollect = 'error_money_collect'
            pass = false
        }
        return pass
    }

    const validator = async () => {
        let pass = true
        if (data.step == 1) {
            pass = await validateComonStep1()
        }
        if (data.step == 2) {
            if (data.referenceSubjectTypeToBIll === REFFERENCE_RECEIPT_TYPE.ORDER) {
                pass = await validateOrderStep2()
            }
            if (data.referenceSubjectTypeToBIll === REFFERENCE_RECEIPT_TYPE.CONTRACT) {
                pass = await validateContractStep2()
            }
            if (data.referenceSubjectTypeToBIll === REFFERENCE_RECEIPT_TYPE.OTHER) {
                pass = await validateOrderStep2()
            }
        }
        return pass
    }

    const onNextStep1 = async () => {
        let pass2 = false
        let pass = await validator()
        if (pass) {
            pass2 = await validateSelectPlan()
        }
        if (pass2) {
            data.collection.collecter.id = sessionStore.profile?.id
            data.collection.collecter.fullname = sessionStore.profile?.fullname
            data.collection!.amount = data.expect_bill_amount
            data.collection!.real_bill_amount = data.expect_bill_amount
            data.collection!.payerInformation = data.payerInformation!
            data.collection!.contract = data.contractSelect!
            data.collection.income_type = data.referenceSubjectTypeToBIll
            data.step = data.step + 1
        }
    }

    const onNextStep2 = async () => {
        let pass = await validator()
        if (pass) {
            data.step = data.step + 1
        }
    }

    const onComplete = async () => {
        showLoading()
        let resApi = await onCreateReceiptBillDraft()
        if (resApi.status) {
            Toast(resApi.message || "", "success")
            onCloseBill()
        } else {
            Toast(resApi.message || "", "error")
        }
        hideLoading()
    }


    return (
        <div className="flex flex-col w-2/6 h-full">
            <div className="flex flex-col w-full h-full overflow-y-auto">
                <div className="w-full flex flex-row space-x-2 justify-center py-4 ">
                    {dataStep.map((item, index) =>
                        <div key={index} className="flex flex-row items-center space-x-1">
                            <div className={classNames('w-4 h-4 rounded-full flex text-center justify-center border border-gray-400',
                                { ' bg-blue-600 border-0': (data?.step! >= (item.key || 1)) })}>
                                <span className={classNames('text-sm text-gray-900',
                                    { ' text-white': (data?.step! >= (item.key || 1)) })}>
                                    {item.key}
                                </span>
                            </div>
                            <span className={classNames('text-lxs',
                                { ' text-blue-600': (data?.step! >= (item.key || 1)) }
                            )}>
                                {item.label}
                            </span>
                            {(item.key < 3) &&
                                <div className='w-[18px] border border-gray-500'></div>
                            }
                        </div>
                    )}
                </div>
                <div className="flex-1">
                    {data.step === 1 &&
                        <MakeBillStep1 />
                    }
                    {data.step === 2 &&
                        <MakeBillStep2 />
                    }
                    {data.step === 3 &&
                        <MakeBillStep3 />
                    }
                </div>
            </div>
            <div className="flex flex-row py-2.5 px-3 justify-end border-t border-gray-100 gap-2.5">
                <ButtonBase
                    label={returnCloseLabel()}
                    template="ActionBase"
                    size="small"
                    onClick={onToggleActionCloseAction()}
                />
                {data.step == 3 &&
                    <ButtonBase
                        size="small"
                        iconLeft={returnIcon()}
                        label={returnLabel()}
                        template='ActionBlue'
                        onClick={onToggleAction("complete")}
                    />}
                {data.step == 2 &&
                    <ButtonBase
                        size="small"
                        iconLeft={returnIcon()}
                        label={returnLabel()}
                        template='ActionBlue'
                        onClick={onToggleAction("collect")}
                    />
                }
                {data.step == 1 &&
                    <ButtonBase
                        size="small"
                        iconLeft={returnIcon()}
                        label={returnLabel()}
                        template='ActionBlue'
                        onClick={onToggleAction("continue")}
                    />
                }
                <ModalWarningAddNewBill ref={modalRef} />
                <ModalNotiFyWarning
                    icon="warning"
                    onCloseModal={setOpenModalWarningSale}
                    isOpenModal={openModalWarningSale}
                    onCancel={() => { setOpenModalWarningSale(false) }}
                    onConfirm={() => setOpenModalWarningSale(false)}
                    message={t("please_select_plan")}
                />
                <ModalNotiFyWarning
                    icon="warning"
                    onCloseModal={setOpenModalWarningccountant}
                    isOpenModal={openModalWarningAccountant}
                    onCancel={() => { setOpenModalWarningccountant(false) }}
                    onConfirm={() => {
                        setOpenModalWarningccountant(false)
                    }}
                    message={t(message)}
                />
            </div>
        </div>
    )
})
