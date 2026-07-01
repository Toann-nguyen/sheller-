import { currencyFormat, currencyFormatToInt } from "core-common"
import { useCreatePlanningExpenditureBillsContext } from "core-modules"
import { observer } from "mobx-react"
import moment from "moment"
import { useTranslation } from "react-i18next"
import { onChangeToNumber } from "web-common"
import { DatePickerAnt } from "web-components"
import { DropdownSelectContract } from "web-container"
import { BeneficiaryGroups } from "../common/beneficiary-group"
import { DropdownSelectDateTimePeriodic } from "../common/dropdown-select-time-periodic"
import { TabContractFeatureCategories } from "./tab-contract-feature-categories"

export const PlanReferenceByContract = observer(() => {
    const [t, i18n, ready] = useTranslation("accountant", { keyPrefix: "expenditure_bill" });
    const { data, onSelectRefenecSubjectV2 } = useCreatePlanningExpenditureBillsContext()

    return (
        <div className="flex flex-col w-full space-y-2">
            <div className="flex flex-row space-x-2 items-center w-full">
                <span className="text-md flex-none">{t("contract_code")}:</span>
                <div className="w-full flex flex-row">
                    <div className="w-1/4">
                        <DropdownSelectContract
                            value={data.contractSelect?.id ? data.contractSelect : undefined}
                            onSelect={(value) => { onSelectRefenecSubjectV2(value) }}
                        />
                    </div>
                </div>
            </div>
            {data.errorSelectRef && <span className="text-red-500 text-md">{t(data.errorSelectRef)}</span>}
            <TabContractFeatureCategories />
            <div className="flex flex-row pt-2">
                <div className="w-2/3 flex flex-col gap-2">
                    <DropdownSelectDateTimePeriodic />
                    <div className="flex flex-col space-y-2 text-md">
                        {!data.periodic && <div className="flex flex-row items-center space-x-2">
                            <span className="flex-none">{t("expense_deadline")}:</span>
                            <div className="w-1/2">
                                <DatePickerAnt
                                    format="DD/MM/YYYY"
                                    inputClassName="text-left"
                                    value={data.payement_due_date ? moment(data.payement_due_date, "YYYY-MM-DD HH:mm:ss") : undefined}
                                    onChange={(values) => data.payement_due_date = values}
                                    clearIcon={false}
                                    placeholder={t("chose_date") || ""}
                                    minimumDate={moment().startOf('date')}
                                    className="p-0"
                                />
                            </div>
                        </div>}
                        {data.errorPayementDueDate && <span className="text-red-500 text-md">{t(data.errorPayementDueDate)}</span>}
                        <div className="flex flex-row items-center space-x-2">
                            <span className="flex-none">{t("category")}:</span>
                            <div className="w-1/2 text-gray-400">
                                <span>{t("expenditure") + " / " + t("contract")}</span>
                            </div>
                        </div>
                        <div className="flex flex-row items-center space-x-2">
                            <span className="flex-none">{t("monney_count")}:</span>
                            <div className="w-1/2">
                                <input
                                    className="w-full outline-none border-b border-gray-100"
                                    placeholder={t("enter_real_amount") || ""}
                                    onChange={(e) => {
                                        return data.expect_bill_amount = onChangeToNumber(currencyFormatToInt(e.target.value))!
                                    }}
                                    value={currencyFormat(data.expect_bill_amount)}
                                />
                            </div>
                        </div>
                        {data.errorInputAmout && <span className="text-red-500 text-md">{t(data.errorInputAmout)}</span>}
                        <div className="flex flex-row items-center space-x-2">
                            <span className="flex-none">{t("expense_details")}:</span>
                            <div className="w-1/2">
                                <input
                                    className="w-full outline-none border-b border-gray-100"
                                    placeholder={t("enter_expense_details") || ""}
                                    onChange={(e) => { data!.receiverInformation!.reason_for_payment = e.target.value! }}
                                    value={data?.receiverInformation?.reason_for_payment}
                                />
                            </div>
                        </div>
                        {data.errorContent && <span className="text-red-500 text-md">{t(data.errorContent)}</span>}
                        <BeneficiaryGroups />
                        {data.errorReciver && <span className="text-red-500 text-md">{t(data.errorReciver)}</span>}
                    </div>
                </div>
                {data.periodic &&
                    <div className="flex flex-col w-1/3 gap-2">
                        <div className="w-full flex flex-col bg-gray-50 p-2.5 gap-3">
                            <div className="flex flex-row gap-10 font-medium text-lmd">
                                <div className="w-10">STT</div>
                                <div className="flex-1">{t("collection_at")}</div>
                                <div className="flex-1">{t("monney_count")}</div>
                            </div>
                            <div className="flex flex-col">
                                {data.spending_plan?.map((el, index) => (
                                    <div key={index} className="flex flex-row gap-10">
                                        <div className="w-10">{index + 1}</div>
                                        <div className="flex-1">{moment(el.date).format("DD/MM/YYYY")}</div>
                                        <div className="flex-1">{currencyFormat(el.amount)}</div>
                                    </div>
                                ))}
                            </div>
                        </div>
                        {data.errorSpendingPlan && <span className="text-red-500 text-md">{t(data.errorSpendingPlan)}</span>}
                    </div>
                }
            </div>
        </div>

    )
})
