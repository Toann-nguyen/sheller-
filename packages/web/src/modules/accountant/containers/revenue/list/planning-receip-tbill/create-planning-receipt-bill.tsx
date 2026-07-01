import { isNullOrEmpty } from "core-common";
import { REFFERENCE_RECEIPT_TYPE } from "core-model";
import { useCreatePlanningReceiptBillsContext, useManagementAccountantBillsContext } from "core-modules";
import { CreateInComePlanDataModel } from "core-server";
import { observer } from "mobx-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { hideLoading, showLoading } from "web-common";
import { ButtonBase, RadioGroup, Toast } from "web-components";
import { ModalNotiFyWarning, ModalWarning } from "web-container";
import { PlanReferenceByContract } from "./create-planning-bill/plan-reference-by-contract";
import { PlanReferenceByOrder } from "./create-planning-bill/plan-reference-by-order";
import { PlanReferenceByOther } from "./create-planning-bill/plan-reference-by-other";

export const CreatePlanningReceiptBill = observer(() => {
    const { data, setData, clearData, onCreateInComePlan } = useCreatePlanningReceiptBillsContext()
    const { onRefresh } = useManagementAccountantBillsContext();
    const [t, i18n, ready] = useTranslation("accountant", { keyPrefix: "receipt_bill" });
    const [openModal, setOpenModal] = useState(false)
    const [openModalWarning, setOpenModalWarning] = useState(false)
    const onCloseBill = () => {
        onRefresh()
        clearData()
    }

    const returnCode = () => {
        let code = ""
        if (data.referenceSubjectTypeToPlanning == REFFERENCE_RECEIPT_TYPE.ORDER) {
            code = data.orderSelect?.code || ""
        }
        if (data.referenceSubjectTypeToPlanning == REFFERENCE_RECEIPT_TYPE.CONTRACT) {
            code = data.contractSelect?.contract_number || ""
        }
        return code
    }

    const validateionOrderFillInput = async () => {
        const fields = [
            { value: data.orderSelect?.id, errorField: 'errorSelectRef', errorMessage: 'error_select_ref' },
            { value: data.payement_due_date, errorField: 'errorPayementDueDate', errorMessage: 'error_payement_due_date' },
            { value: data.payerInformation?.name, errorField: 'errorPayername', errorMessage: 'error_payername' },
            { value: data.payerInformation?.address?.address, errorField: 'errorSelectSpecialAddress', errorMessage: 'error_select_special_address' },
            { value: data.payerInformation?.address?.province, errorField: 'errrorSelectAddress', errorMessage: 'error_select_address' },
            { value: data.payerInformation?.address?.district, errorField: 'errrorSelectAddress', errorMessage: 'error_select_address' },
            { value: data.payerInformation?.address?.ward, errorField: 'errrorSelectAddress', errorMessage: 'error_select_address' },
            { value: data.payerInformation?.reason_for_payment, errorField: 'errorSelectReason', errorMessage: 'error_select_reason' },
            { value: data.expect_bill_amount, errorField: 'errorInputAmout', errorMessage: 'error_input_amout' },
            {
                value: data.expect_bill_amount,
                validate: (value) => {
                    let validationResult = { isValid: true, errorMessage: 'error_input_amout' };
                    if (Number(data.orderSelect?.totalUnColectionMenyPlan) < Number(value)) {
                        validationResult.isValid = false; // Indicate validation failure
                        validationResult.errorMessage = 'error_input_amout_overhead';
                    }
                    return validationResult;
                },
                errorField: 'errorInputAmout',
                errorMessage: 'error_input_amout'
            },
        ];

        fields.forEach(field => data[field.errorField] = undefined);
        const invalidFields = fields.filter(field => {
            if (field.validate) {
                let validationResult = field.validate(field.value);
                if (!validationResult.isValid) {
                    field.errorMessage = validationResult.errorMessage;
                    return true;
                }
                return false;
            }
            return isNullOrEmpty(field.value);
        });
        invalidFields.forEach(field => data[field.errorField] = field.errorMessage);
        return invalidFields.length === 0;
    }

    const validateTionContract = async () => {
        const fields = [
            { value: data.contractSelect?.id, errorField: 'errorSelectRef', errorMessage: 'error_select_ref' },
            { value: data.payerInformation?.name, errorField: 'errorPayername', errorMessage: 'error_payername' },
            { value: data.payerInformation?.address?.address, errorField: 'errorSelectSpecialAddress', errorMessage: 'error_select_special_address' },
            { value: data.payerInformation?.address?.province, errorField: 'errrorSelectAddress', errorMessage: 'error_select_address' },
            { value: data.payerInformation?.address?.district, errorField: 'errrorSelectAddress', errorMessage: 'error_select_address' },
            { value: data.payerInformation?.address?.ward, errorField: 'errrorSelectAddress', errorMessage: 'error_select_address' },
            { value: data.payerInformation?.reason_for_payment, errorField: 'errorSelectReason', errorMessage: 'error_select_reason' },
            { value: data.expect_bill_amount, errorField: 'errorInputAmout', errorMessage: 'error_input_amout' },
            {
                value: data.expect_bill_amount,
                validate: (value) => {
                    let validationResult = { isValid: true, errorMessage: 'error_input_amout' };
                    if (Number(data.contractSelect?.totalUnColectionMenyPlan) < Number(value)) {
                        validationResult.isValid = false; // Indicate validation failure
                        validationResult.errorMessage = 'error_input_amout_overhead';
                    }
                    return validationResult;
                },
                errorField: 'errorInputAmout',
                errorMessage: 'error_input_amout'
            },
            {
                value: data.payement_due_date,
                validate: (value) => {
                    let validationResult = { isValid: true, errorMessage: 'error_payement_due_date' };
                    if (data.periodic) {
                        validationResult.isValid = true
                    }
                    if (!data.periodic && isNullOrEmpty(value)) {
                        validationResult.isValid = false
                    }
                    return validationResult;
                },
                errorField: 'errorPayementDueDate',
                errorMessage: 'error_payement_due_date',
            },
            {
                value: data.income_plans,
                validate: (value) => {
                    let validationResult = { isValid: true, errorMessage: 'error_income_plan' };
                    if (data.periodic && data.income_plans.length == 0) {
                        validationResult.isValid = false
                    }
                    if (!data.periodic) {
                        validationResult.isValid = true
                    }
                    return validationResult;
                },
                errorField: 'errorSelectIncomPlan',
                errorMessage: 'error_income_plan',
            },

        ];
        fields.forEach(field => data[field.errorField] = undefined);
        const invalidFields = fields.filter(field => {
            if (field.validate) {
                let validationResult = field.validate(field.value);
                if (!validationResult.isValid) {
                    field.errorMessage = validationResult.errorMessage;
                    return true;
                }
                return false;
            }
            return isNullOrEmpty(field.value);
        });
        invalidFields.forEach(field => data[field.errorField] = field.errorMessage);
        return invalidFields.length === 0;
    }
    const validateTionOther = async () => {
        const fields = [
            { value: data.payerInformation?.name, errorField: 'errorPayername', errorMessage: 'error_payername' },
            { value: data.payerInformation?.address?.address, errorField: 'errorSelectSpecialAddress', errorMessage: 'error_select_special_address' },
            { value: data.payerInformation?.address?.province, errorField: 'errrorSelectAddress', errorMessage: 'error_select_address' },
            { value: data.payerInformation?.address?.district, errorField: 'errrorSelectAddress', errorMessage: 'error_select_address' },
            { value: data.payerInformation?.address?.ward, errorField: 'errrorSelectAddress', errorMessage: 'error_select_address' },
            { value: data.payerInformation?.reason_for_payment, errorField: 'errorSelectReason', errorMessage: 'error_select_reason' },
            { value: data.expect_bill_amount, errorField: 'errorInputAmout', errorMessage: 'error_input_amout' },
            {
                value: data.payement_due_date,
                errorField: 'errorPayementDueDate',
                errorMessage: 'error_payement_due_date',
                validate: (value) => {
                    let error = false
                    if (data.periodic) {
                        error = false
                    }
                    if (!data.periodic) {
                        error = isNullOrEmpty(value)
                    }
                    return error
                }
            },
            {
                value: data.income_plans,
                errorField: 'errorSelectIncomPlan',
                errorMessage: 'error_income_plan',
                validate: (value) => {
                    let error = false
                    if (data.periodic) {
                        error = data.income_plans.length == 0
                    }
                    if (!data.periodic) {
                        error = false
                    }
                    return error
                }
            },
        ];
        fields.forEach(field => data[field.errorField] = undefined);
        const invalidFields = fields.filter(field => {
            if (field.validate) {
                return field.validate(field.value);
            }
            return isNullOrEmpty(field.value);
        });
        invalidFields.forEach(field => data[field.errorField] = field.errorMessage);
        return invalidFields.length === 0;
    }

    const validateionMoneyPlanInOrder = async () => {
        let pass = true
        if (Number(data.orderSelect?.totalMoneyInColectionPlan) == Number(data.orderSelect?.value_total)) {
            pass = false
            setOpenModalWarning(true)
        }
        return pass
    }

    const validatationMoneyPlanInContract = async () => {
        let pass = true
        if (Number(data.contractSelect?.totalMoneyInColectionPlan) == Number(data.contractSelect?.contract_value)) {
            pass = false
            setOpenModalWarning(true)
        }
        return pass
    }

    const vlaidateCorrectPlan = async () => {
        let pass = true
        if (data.referenceSubjectTypeToPlanning == REFFERENCE_RECEIPT_TYPE.ORDER) {
            return validateionMoneyPlanInOrder()
        }
        if (data.referenceSubjectTypeToPlanning == REFFERENCE_RECEIPT_TYPE.CONTRACT) {
            return validatationMoneyPlanInContract()
        }
        return pass
    }

    const validateTion = async () => {
        if (data.referenceSubjectTypeToPlanning == REFFERENCE_RECEIPT_TYPE.ORDER) {
            return validateionOrderFillInput()
        }
        if (data.referenceSubjectTypeToPlanning == REFFERENCE_RECEIPT_TYPE.CONTRACT) {
            return validateTionContract()
        }
        if (data.referenceSubjectTypeToPlanning == REFFERENCE_RECEIPT_TYPE.OTHER) {
            return validateTionOther()
        }
        return false
    }

    const handleCancelIncomPlan = async () => {

    }

    const onCreatePlanningIcomeBill = async () => {
        let pass = await validateTion()
        let pass2 = false
        if (pass) {
            pass2 = await vlaidateCorrectPlan()
        }
        if (pass2) {
            showLoading()
            let resApi = await onCreateInComePlan()
            if (resApi.status) {
                Toast(resApi.message || "", "success")
                onCloseBill()
            } else {
                Toast(resApi.message || "", "error")
            }
            hideLoading()
        }
    }

    const hanldeChangeReference = (refType) => {
        let newSubjectData = new CreateInComePlanDataModel()
        newSubjectData.referenceSubjectTypeToPlanning = refType
        setData(newSubjectData)
    }

    return (
        <div className="flex flex-col w-full min-h-full" >
            <div className="p-3 flex flex-col border-b border-gray-100">
                <span className="font-medium text-llg">{t("add_planning")}</span>
            </div>
            <div className="w-full  min-h-[600px] flex flex-col px-3 pt-3 space-y-2">
                <span className="font-medium text-llg">{t("income_plan")}</span>
                <div className="flex flex-row items-center space-x-3 text-md">
                    <span>{t("collect_content")}:</span>
                    <RadioGroup
                        primary
                        size="xs"
                        data={[
                            { label: t("order"), value: REFFERENCE_RECEIPT_TYPE.ORDER },
                            { label: t("contract"), value: REFFERENCE_RECEIPT_TYPE.CONTRACT },
                            { label: t("other"), value: REFFERENCE_RECEIPT_TYPE.OTHER },
                        ]}
                        value={data.referenceSubjectTypeToPlanning}
                        onChange={(value) => hanldeChangeReference(value)}
                    />
                </div>
                <div className="flex flex-col w-full">
                    {data.referenceSubjectTypeToPlanning == REFFERENCE_RECEIPT_TYPE.ORDER &&
                        <PlanReferenceByOrder />
                    }
                    {data.referenceSubjectTypeToPlanning == REFFERENCE_RECEIPT_TYPE.CONTRACT &&
                        <PlanReferenceByContract />
                    }
                    {data.referenceSubjectTypeToPlanning == REFFERENCE_RECEIPT_TYPE.OTHER &&
                        <PlanReferenceByOther />
                    }
                </div>
            </div>
            <div className="flex flex-row py-2.5 px-3 justify-end border-y border-gray-100 gap-2.5">
                <ButtonBase
                    label={t("close")!}
                    template="ActionBase"
                    size="small"
                    onClick={() => onCloseBill()}
                />
                <ButtonBase
                    iconLeft="add-outline"
                    label={t("add_new")!}
                    template="ActionBlue"
                    size="small"
                    onClick={() => onCreatePlanningIcomeBill()}
                />
            </div>
            <ModalNotiFyWarning
                icon="warning"
                onCloseModal={setOpenModal}
                isOpenModal={openModal}
                onCancel={() => { setOpenModal(false) }}
                onConfirm={() => handleCancelIncomPlan()}
                message={t("create_plan_message", { subject: "1" })}
            />
            <ModalWarning
                isOpenModal={openModalWarning}
                onCloseModal={setOpenModalWarning}
                message={t("warning_enought_plan", { order_name: returnCode() })}
                onConfirm={() => setOpenModalWarning(false)}
                onCancel={() => setOpenModalWarning(false)}
            />
        </div>
    )
})
