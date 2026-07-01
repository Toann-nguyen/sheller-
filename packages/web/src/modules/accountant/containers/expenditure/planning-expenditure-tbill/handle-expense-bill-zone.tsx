import classNames from "classnames"
import { isNullOrEmpty } from "core-common"
import { REFFERENCE_EXPENDITURE_TYPE } from "core-model"
import { useCreateExpenditureBillsContext, useManagementExpenditureBillsContext } from "core-modules"
import { debounce } from "lodash"
import { observer } from "mobx-react"
import { useRef, useState } from "react"
import { useTranslation } from "react-i18next"
import { hideLoading, showLoading } from "web-common"
import { ButtonBase, Toast } from "web-components"
import { ModalNotiFyWarning } from "web-container"
import { MakeBillStep1 } from "./step/make-bill-step-1"
import { MakeBillStep2 } from "./step/make-bill-step-2"
import { MakeBillStep3 } from "./step/make-bill-step-3"

type ActionType = "pay" | "complete" | "continue"


export const HandleExpenseBillPlayGround = observer(() => {
    const { data, clearData, onCreateExpenditureBill } = useCreateExpenditureBillsContext()
    const { onRefresh } = useManagementExpenditureBillsContext();
    const modalRef = useRef<any>();
    const [openModal, setOpenModal] = useState(false);
    const [openModalWarning, setOpenModalWarning] = useState(false);
    const [t, i18n, ready] = useTranslation("accountant", { keyPrefix: "expenditure_bill" });

    const onToggleAction = async (type: ActionType) => {
        if (type === "continue") {
            if (data.step == 1) {
                let pass = await validator()
                if (pass) {
                    setOpenModal(true)
                }
            }

            if (data.step == 2) {
                setOpenModalWarning(true)
            }

        }
        if (type === "complete") {
            console.log("click ")
        }
    }

    const onToggleActionClose = () => {
        // if (data.step === 1) {
        //     return () => onCloseBill()
        // }
        // if (data.step === 2) {
        //     return () => data.step = data.step - 1
        // }
        // if (data.step === 3) {
        //     return () => data.step = data.step - 1
        // }
        return () => onCloseBill()
    }

    const returnLabel = () => {
        if (data.step === 1) {
            return t('continue')
        }
        if (data.step === 2) {
            return t('continue')
        }
        if (data.step === 3) {
            return t('complete')
        }
        return t('continue')
    }

    const returnLabelV2 = () => {
        // if (data.step === 1) {
        //     return t('close')
        // }
        // if (data.step === 2) {
        //     return t('comeback')
        // }
        // if (data.step === 3) {
        //     return t('comeback')
        // }
        return t('close')
    }

    const returnIcon = () => {
        if (data.step === 1) {
            return "arrowright"
        }
        if (data.step === 2) {
            return "arrowright"
        }
        return "save-outline"
    }

    const dataStep = [
        { key: 1, label: t('create_bill') },
        { key: 2, label: t('watting_transfer') },
        { key: 3, label: t('complete') },
    ]

    const onCloseBill = () => {
        onRefresh()
        clearData()
    }

    const onCreateExpenseBill = async () => {
        try {
            showLoading()
            let res = await onCreateExpenditureBill()
            if (res.status) {
                Toast(res.message || "", "success")
                onNextSetWithoutValidator()
                setOpenModal(false)
            } else {
                Toast(res.message || "", "error")
            }
            hideLoading()
        } catch (error) {
            console.warn(error)
            hideLoading()
        }
    }

    const validatePaymenmethod = () => {
        data!.errorSelectPaymentMethod = undefined
        data!.errorMoneyAccount = undefined
        if (data!.payment_method_id == undefined) {
            data!.errorSelectPaymentMethod = 'error_select_money_source'
            return false
        }
        if (Number(data!.money_account_select?.amount) < Number(data!.expect_bill_amount)) {
            data!.errorMoneyAccount = 'error_money_account'
            return false
        }
        return true
    }

    const validateAllocationToOrder = async () => {
        let pass = true
        data!.errorAllocation = undefined
        data!.errorAllocationAmountToOrder = undefined
        let totalAllocation = data!.category?.reduce((total, item) => total + Number(item.amount), 0)
        if (data!.category?.length == 0) {
            data!.errorAllocation = 'error_allocation'
            pass = false
        }
        if (totalAllocation != Number(data!.expect_bill_amount)) {
            data!.errorAllocationAmountToOrder = 'error_allocation_amount_to_order'
            pass = false
        }
        return pass
    }

    const validateSubCategoryAmount = () => {
        let pass = true
        data!.category?.forEach((item) => {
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
        data!.errorAllocation = undefined
        data!.errorAllocationAmountToContract = undefined
        let totalAllocation = data!.category?.reduce((total, item) => total + Number(item.amount), 0)
        if (data!.category?.length == 0) {
            data!.errorAllocation = 'error_allocation'
            pass = false
        }
        if (totalAllocation != Number(data!.expect_bill_amount)) {
            data!.errorAllocationAmountToContract = 'error_allocation_amount_to_contract'
            pass = false
        }
        if (!validateSubCategoryAmount()) {
            pass = false
        }
        return pass
    }

    const validateOrderStep2 = async () => {
        let pass = true
        pass = await validateAllocationToOrder()
        return pass
    }

    const validateContractStep2 = async () => {
        let pass = true
        pass = await validateAllocationToContract()
        return pass
    }

    const validatorStep2 = async () => {
        let pass = true
        pass = validatePaymenmethod()
        if (data?.referenceSubjectTypeToBIll === REFFERENCE_EXPENDITURE_TYPE.ORDER) {
            pass = await validateOrderStep2() && pass
        }
        if (data?.referenceSubjectTypeToBIll === REFFERENCE_EXPENDITURE_TYPE.CONTRACT) {
            pass = await validateContractStep2() && pass
        }
        if (data?.referenceSubjectTypeToBIll === REFFERENCE_EXPENDITURE_TYPE.OTHER) {
            pass = await validateOrderStep2() && pass
        }
        return pass
    }


    const validateComonStep1 = async () => {
        const fields = [
            { value: data.payment_date, errorField: 'errorPayementDueDate', errorMessage: 'error_payement_due_date' },
            { value: data.expect_bill_amount, errorField: 'errorInputAmout', errorMessage: 'error_input_amout' },
            { value: data.receiverInformation?.receiver_name, errorField: 'errorPayername', errorMessage: 'error_payername' },
            { value: data.receiverInformation?.address.address, errorField: 'errorAddress', errorMessage: 'error_address' },
            { value: data.receiverInformation?.address.province, errorField: 'errorAddress', errorMessage: 'error_address' },
            { value: data.receiverInformation?.address.district, errorField: 'errorAddress', errorMessage: 'error_address' },
            { value: data.receiverInformation?.address.ward, errorField: 'errorAddress', errorMessage: 'error_address' },
            // { value: data.bank_select, errorField: 'errorBankSelect', errorMessage: 'errorBankSelect' },
            // { value: data.bank_infor_dto?.number, errorField: 'errorBankNumber', errorMessage: 'errorBankNumber' },
            // { value: data.bank_infor_dto?.owner, errorField: 'errorBankOwner', errorMessage: 'errorBankOwner' },
            { value: data.receiverInformation?.reason_for_payment, errorField: 'errorReasonExpense', errorMessage: 'error_reason_expense' },
            { value: data.referenceSubjectTypeToBIll, errorField: 'errorSelectRef', errorMessage: 'error_select_ref' },
        ];
        fields.forEach(field => data[field.errorField] = undefined);
        const invalidFields = fields.filter(field => isNullOrEmpty(field.value));
        invalidFields.forEach(field => data[field.errorField] = field.errorMessage);
        return invalidFields.length === 0;
    }

    const validateOrderStep1 = async () => {
        const fields = [
            { value: data.orderSelect?.id, errorField: 'errorSelectRef', errorMessage: 'error_select_ref' },
        ];
        fields.forEach(field => data[field.errorField] = undefined);
        const invalidFields = fields.filter(field => isNullOrEmpty(field.value));
        invalidFields.forEach(field => data[field.errorField] = field.errorMessage);
        return invalidFields.length === 0;
    }

    const validateContractStep1 = async () => {
        const fields = [
            { value: data.contractSelect?.id, errorField: 'errorSelectRef', errorMessage: 'error_select_ref' },
        ];
        fields.forEach(field => data[field.errorField] = undefined);
        const invalidFields = fields.filter(field => isNullOrEmpty(field.value));
        invalidFields.forEach(field => data[field.errorField] = field.errorMessage);
        return invalidFields.length === 0;
    }

    const validateOtherStep1 = async () => {
        const fields = [
            { value: data.payment_date, errorField: 'errorPayementDueDate', errorMessage: 'error_payement_due_date' },
            { value: data.receiverInformation?.receiver_name, errorField: 'errorPayername', errorMessage: 'error_payername' },
            { value: data.expect_bill_amount, errorField: 'errorInputAmout', errorMessage: 'error_input_amout' },
        ];
        fields.forEach(field => data[field.errorField] = undefined);
        const invalidFields = fields.filter(field => isNullOrEmpty(field.value));
        invalidFields.forEach(field => data[field.errorField] = field.errorMessage);
        return invalidFields.length === 0;
    }

    const validator = async () => {
        let pass = true;

        if (data.step === 1) {
            pass = await validateComonStep1() && pass;

            if (data.referenceSubjectTypeToBIll === REFFERENCE_EXPENDITURE_TYPE.ORDER) {
                pass = await validateOrderStep1() && pass;
            }

            if (data.referenceSubjectTypeToBIll === REFFERENCE_EXPENDITURE_TYPE.CONTRACT) {
                pass = await validateContractStep1() && pass;
            }

            if (data.referenceSubjectTypeToBIll === REFFERENCE_EXPENDITURE_TYPE.OTHER) {
                pass = await validateOtherStep1() && pass;
            }
            pass = await validatorStep2() && pass
        }

        if (data.step === 2) {
            pass = await validatorStep2();
        }

        return pass;
    }

    const onNextSetWithoutValidator = () => {
        data.step = data.step + 1
    }

    const onNextStep = async () => {
        let pass = await validator()
        // let pass = await Promise.resolve(true)
        if (pass) {
            data.step = data.step + 1
        }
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
                    label={returnLabelV2()}
                    template="ActionBase"
                    size="small"
                    onClick={onToggleActionClose()}
                />
                {data.step == 3 &&
                    <ButtonBase
                        label={returnLabel()}
                        template="ActionBlue"
                        size="small"
                        onClick={() => onToggleAction("complete")}
                    />}
                {data.step == 2 &&
                    <ButtonBase
                        size="small"
                        iconLeft={returnIcon()}
                        label={returnLabel()}
                        template='ActionBlue'
                        onClick={() => onToggleAction("continue")}
                    />
                }
                {data.step == 1 &&
                    <ButtonBase
                        size="small"
                        iconLeft={returnIcon()}
                        label={returnLabel()}
                        template='ActionBlue'
                        onClick={() => onToggleAction("continue")}
                    />
                }
                <ModalNotiFyWarning
                    icon="warning"
                    onCloseModal={setOpenModal}
                    isOpenModal={openModal}
                    onCancel={() => { setOpenModal(false) }}
                    onConfirm={debounce(() => {
                        onCreateExpenseBill();
                    }, 500, { leading: true, trailing: false })}
                    message={t("confirm_create_bill")}
                />
                <ModalNotiFyWarning
                    icon="warning"
                    onCloseModal={setOpenModalWarning}
                    isOpenModal={openModalWarning}
                    onCancel={() => { setOpenModalWarning(false) }}
                    onConfirm={() => setOpenModalWarning(false)}
                    message={t("warning_to_transfer")}
                />
            </div>
        </div>
    )
})
