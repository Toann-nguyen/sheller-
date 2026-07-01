import { isNullOrEmpty } from "core-common";
import { REFFERENCE_EXPENDITURE_TYPE } from "core-model";
import { useCreatePlanningExpenditureBillsContext, useManagementExpenditureBillsContext, } from "core-modules";
import { CreateSpendingPlanDataModel } from "core-server";
import { observer } from "mobx-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { hideLoading, showLoading } from "web-common";
import { ButtonBase, RadioGroup, Toast } from "web-components";
import { ModalNotiFyWarning } from "web-container";
import { PlanReferenceByContract } from "./create-planning-bill/plan-reference-by-contract";
import { PlanReferenceByOrder } from "./create-planning-bill/plan-reference-by-order";
import { PlanReferenceByOther } from "./create-planning-bill/plan-reference-by-other";

export const CreatePlanningExpenditureBill = observer(() => {
    const { data, setData, clearData, onCreateSpendingPlan } = useCreatePlanningExpenditureBillsContext()
    const { onRefresh } = useManagementExpenditureBillsContext();
    const [t, i18n, ready] = useTranslation("accountant", { keyPrefix: "expenditure_bill" });
    const [openModal, setOpenModal] = useState(false)
    const onCloseBill = () => {
        onRefresh()
        clearData()
    }

    const validateTionOrder = async () => {
        const fields = [
            { value: data.orderSelect?.id, errorField: 'errorSelectRef', errorMessage: 'error_select_ref' },
            { value: data.payement_due_date, errorField: 'errorPayementDueDate', errorMessage: 'error_payement_due_date' },
            { value: data.receiverInformation?.receiver_id, errorField: 'errorReciver', errorMessage: 'errorReciver' },
            { value: data.receiverInformation?.reason_for_payment, errorField: 'errorContent', errorMessage: 'errorContent' },
            { value: data.expect_bill_amount, errorField: 'errorInputAmout', errorMessage: 'error_input_amout' },
        ];
        fields.forEach(field => data[field.errorField] = undefined);
        const invalidFields = fields.filter(field => isNullOrEmpty(field.value));
        invalidFields.forEach(field => data[field.errorField] = field.errorMessage);
        return invalidFields.length === 0;
    }
    const validateTionContract = async () => {
        const fields = [
            { value: data.receiverInformation?.receiver_id, errorField: 'errorReciver', errorMessage: 'errorReciver' },
            { value: data.receiverInformation?.reason_for_payment, errorField: 'errorContent', errorMessage: 'errorContent' },
            { value: data.expect_bill_amount, errorField: 'errorInputAmout', errorMessage: 'error_input_amout' },
            { value: data.contractSelect?.id, errorField: 'errorSelectRef', errorMessage: 'error_select_ref' },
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
                value: data.spending_plan,
                errorField: 'errorSpendingPlan',
                errorMessage: 'error_spending_plan',
                validate: (value) => {
                    let error = false
                    if (data.periodic) {
                        error = data.spending_plan.length == 0
                    }
                    if (!data.periodic) {
                        error = false
                    }
                    return error
                }
            }
        ];

        fields.forEach(field => data[field.errorField] = undefined);
        const invalidFields = fields.filter(field => {
            if (field.validate) {
                return field.validate(field.value);
            }
            return isNullOrEmpty(field.value);
        });
        invalidFields.forEach(field => data[field.errorField] = field.errorMessage);
        console.log("runhhhehr", invalidFields)

        return invalidFields.length === 0;
    }

    const validateTionOther = async () => {
        const fields = [
            { value: data.receiverInformation?.receiver_id, errorField: 'errorReciver', errorMessage: 'errorReciver' },
            { value: data.receiverInformation?.reason_for_payment, errorField: 'errorContent', errorMessage: 'errorContent' },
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
                value: data.spending_plan,
                errorField: 'errorSpendingPlan',
                errorMessage: 'error_spending_plan',
                validate: (value) => {
                    let error = false
                    if (data.periodic) {
                        error = data.spending_plan.length == 0
                    }
                    if (!data.periodic) {
                        error = false
                    }
                    return error
                }
            }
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

    const validateTion = async () => {
        if (data.referenceSubjectTypeToPlanning == REFFERENCE_EXPENDITURE_TYPE.ORDER) {
            return validateTionOrder()
        }
        if (data.referenceSubjectTypeToPlanning == REFFERENCE_EXPENDITURE_TYPE.CONTRACT) {
            return validateTionContract()
        }
        if (data.referenceSubjectTypeToPlanning == REFFERENCE_EXPENDITURE_TYPE.OTHER) {
            return validateTionOther()
        }
        return false
    }

    const handleCancelIncomPlan = async () => {

    }

    const onCreatePlanningIcomeBill = async () => {
        let pass = await validateTion()
        if (pass) {
            showLoading()
            let resApi = await onCreateSpendingPlan()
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
        let newSubjectData = new CreateSpendingPlanDataModel()
        newSubjectData.referenceSubjectTypeToPlanning = refType
        newSubjectData.code = data.code
        setData(newSubjectData)
    }
    return (
        <div className="flex flex-col w-full min-h-full" >
            <div className="p-3 flex flex-row border-b border-gray-100 justify-between">
                <span className="font-medium text-llg">{t("add_planning")}</span>
            </div>
            <div className="w-full  min-h-[600px] flex flex-col px-3 py-3 space-y-2">
                <div className="flex flex-row justify-between">
                    <span className="font-medium text-llg">{t("expense_plan")}</span>
                    <span className="font-medium text-llg">{data.code}</span>
                </div>
                <div className="flex flex-row items-center space-x-3 text-md">
                    <span>{t("expense_purpose")}:</span>
                    <RadioGroup
                        primary
                        size="xs"
                        data={[
                            { label: t("order"), value: REFFERENCE_EXPENDITURE_TYPE.ORDER },
                            { label: t("contract"), value: REFFERENCE_EXPENDITURE_TYPE.CONTRACT },
                            { label: t("other"), value: REFFERENCE_EXPENDITURE_TYPE.OTHER },
                        ]}
                        value={data.referenceSubjectTypeToPlanning}
                        onChange={(value) => hanldeChangeReference(value)}
                    />
                </div>
                <div className="flex flex-col w-full">
                    {data.referenceSubjectTypeToPlanning == REFFERENCE_EXPENDITURE_TYPE.ORDER &&
                        <PlanReferenceByOrder />
                    }
                    {data.referenceSubjectTypeToPlanning == REFFERENCE_EXPENDITURE_TYPE.CONTRACT &&
                        <PlanReferenceByContract />
                    }
                    {data.referenceSubjectTypeToPlanning == REFFERENCE_EXPENDITURE_TYPE.OTHER &&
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
        </div>
    )
})
