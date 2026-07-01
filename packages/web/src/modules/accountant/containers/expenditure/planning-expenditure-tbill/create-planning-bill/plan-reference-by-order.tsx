import { currencyFormat, currencyFormatToInt } from "core-common"
import { useCreatePlanningExpenditureBillsContext } from "core-modules"
import { observer } from "mobx-react"
import moment from "moment"
import { useTranslation } from "react-i18next"
import { onChangeToNumber } from "web-common"
import { DatePickerAnt } from "web-components"
import { DropdownSelectOrder } from "web-container"
import { BeneficiaryGroups } from "../common/beneficiary-group"
import { TabOrderFeatureCategories } from "./tab-order-feature-categories"

export const PlanReferenceByOrder = observer(() => {
    const [t, i18n, ready] = useTranslation("accountant", { keyPrefix: "expenditure_bill" });
    const { data, onSelectRefenecSubjectV2 } = useCreatePlanningExpenditureBillsContext()

    return (
        <div className="flex flex-col w-full space-y-2">
            <div className="flex flex-row space-x-2 items-center w-full">
                <span className="text-md flex-none">{t("order")}:</span>
                <div className="w-full flex flex-col ">
                    <div className="w-1/4">
                        <DropdownSelectOrder
                            value={data.orderSelect?.id ? data.orderSelect : undefined}
                            onSelect={(value) => { onSelectRefenecSubjectV2(value) }}
                        />
                    </div>
                </div>
            </div>
            {data.errorSelectRef && <span className="text-red-500 text-md">{t(data.errorSelectRef)}</span>}
            <TabOrderFeatureCategories />
            <div className="flex flex-col space-y-2 relative">
                <div className="flex flex-col space-y-2 text-md">
                    <div className="flex flex-row items-center space-x-2">
                        <span className="flex-none">{t("expense_deadline")}:</span>
                        <div className="">
                            <DatePickerAnt
                                format="DD/MM/YYYY"
                                inputClassName="text-left"
                                value={data.payement_due_date ? moment(data.payement_due_date, "YYYY-MM-DD HH:mm:ss") : undefined}
                                onChange={(values) => data.payement_due_date = values}
                                // clearIcon={true}
                                minimumDate={moment().startOf('date')}
                                placeholder={t("chose_date") || ""}
                                className="p-0"
                            />
                        </div>
                    </div>
                    {data.errorPayementDueDate && <span className="text-red-500 text-md">{t(data.errorPayementDueDate)}</span>}
                    <div className="flex flex-row items-center space-x-2">
                        <span className="flex-none">{t("category")}:</span>
                        <div className="w-1/2 text-gray-400">
                            <span>{t("expenditure") + " / " + t("order")}</span>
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
        </div>

    )
})
