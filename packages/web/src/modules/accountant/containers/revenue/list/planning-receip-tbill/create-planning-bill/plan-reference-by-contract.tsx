import { currencyFormat, currencyFormatToInt } from "core-common"
import { useCreatePlanningReceiptBillsContext } from "core-modules"
import { observer } from "mobx-react"
import moment from "moment"
import { useTranslation } from "react-i18next"
import { onChangeToNumber } from "web-common"
import { DatePickerAnt, InputEditing } from "web-components"
import { DropdownSelectContract, SelectCityDistrictWard } from "web-container"
import { DropdownSelectDateTimePeriodic } from "../common/dropdown-select-time-periodic"
import { TabContractFeatureCategories } from "./tab-contract-feature-categories"

export const PlanReferenceByContract = observer(() => {
    const [t, i18n, ready] = useTranslation("accountant", { keyPrefix: "receipt_bill" });
    const { data, onSelectRefenecSubjectV2 } = useCreatePlanningReceiptBillsContext()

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
            <div className="flex flex-row pt-2 pb-4">
                <div className="w-2/3 flex flex-col gap-2">
                    <DropdownSelectDateTimePeriodic />
                    <div className="flex flex-col space-y-2 text-md">
                        {!data.periodic && <div className="flex flex-row items-center space-x-2">
                            <span className="flex-none">{t("payment_due_date")}:</span>
                            <div className="w-1/2">
                                <DatePickerAnt
                                    format="DD/MM/YYYY"
                                    inputClassName="text-left"
                                    value={data.payement_due_date ? moment(data.payement_due_date, "YYYY-MM-DD HH:mm:ss") : undefined}
                                    onChange={(values) => data.payement_due_date = values}
                                    clearIcon={false}
                                    minimumDate={moment().startOf('date')}
                                    className="p-0"
                                />
                            </div>
                        </div>}
                        {data.errorPayementDueDate && <span className="text-red-500 text-md">{t(data.errorPayementDueDate)}</span>}
                        <div className="flex flex-row items-center space-x-2">
                            <span className="flex-none">{t("category")}:</span>
                            <div className="w-1/2 text-gray-400">
                                <span>{t("collect_monney")} / {t("contract")}</span>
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
                            <span className="flex-none">{t("payer")}:</span>
                            <div className="w-1/2">
                                <InputEditing
                                    placeholder={t("enter_payer") || ""}
                                    onChange={(value) => { data!.payerInformation!.name = value! }}
                                    value={data.payerInformation?.name}
                                />
                            </div>
                        </div>
                        {data.errorPayername && <span className="text-red-500 text-md">{t(data.errorPayername)}</span>}
                        <div className="flex flex-row items-center space-x-2">
                            <span className="flex-none">{t("address_specific")}:</span>
                            <div className="w-1/2">
                                <InputEditing
                                    placeholder={t("enter_address_specific") || ""}
                                    onChange={(e) => { data.payerInformation!.address!.address = e }}
                                    value={data?.payerInformation?.address?.address}
                                />
                            </div>
                        </div>
                        {data.errorSelectSpecialAddress && <span className="text-red-500 text-md">{t(data.errorSelectSpecialAddress)}</span>}
                        <div className="flex flex-row space-x-2 items-center">
                            <span className="flex-none">{t("address")}:</span>
                            <div className="w-1/2">
                                <SelectCityDistrictWard
                                    placeholder={t("enter_address")!}
                                    onSelect={(province, district, ward) => {
                                        data!.payerInformation!.address!.district = district.name
                                        data!.payerInformation!.address!.province = province.name
                                        data!.payerInformation!.address!.ward = ward.name
                                        data!.payerInformation!.address!.district_gso_id = district.gso_id
                                        data!.payerInformation!.address!.province_gso_id = province.gso_id
                                        data!.payerInformation!.address!.ward_gso_id = ward.gso_id

                                    }}
                                    provinceProps={data?.payerInformation?.address?.province}
                                    districtProps={data?.payerInformation?.address?.district}
                                    wardProps={data?.payerInformation?.address?.ward}
                                    displayValue={data?.payerInformation?.address?.province ? `${data?.payerInformation?.address?.province} - ${data?.payerInformation?.address?.district} - ${data?.payerInformation?.address?.ward}` : undefined}
                                />
                            </div>
                        </div>
                        {data.errrorSelectAddress && <span className="text-red-500 text-md">{t(data.errrorSelectAddress)}</span>}
                        <div className="flex flex-row items-center space-x-2">
                            <span className="flex-none">{t("reason_for_payment")}:</span>
                            <div className="w-1/2">
                                <InputEditing
                                    placeholder={t("enter_reason") || ""}
                                    value={data.payerInformation?.reason_for_payment}
                                    onChange={(value) => { data!.payerInformation!.reason_for_payment = value! }}
                                />
                            </div>
                        </div>
                        {data.errorSelectReason && <span className="text-red-500 text-md">{t(data.errorSelectReason)}</span>}
                    </div>
                </div>
                <div className="flex flex-col w-1/3 gap-2">
                    {data.periodic && <div className="w-full h-full flex flex-col bg-gray-50 p-2.5 gap-3">
                        <div className="flex flex-row gap-10 font-medium text-lmd">
                            <div className="w-10">STT</div>
                            <div className="flex-1">{t("collection_at")}</div>
                            <div className="flex-1">{t("monney_count")}</div>
                        </div>
                        <div className="flex flex-col">
                            {data.income_plans?.map((el, index) => (
                                <div key={index} className="flex flex-row gap-10">
                                    <div className="w-10">{index + 1}</div>
                                    <div className="flex-1">{moment(el.date).format("DD/MM/YYYY")}</div>
                                    <div className="flex-1">{currencyFormat(el.amount)}</div>
                                </div>
                            ))}
                        </div>
                    </div>}
                    {data.errorSelectIncomPlan && <span className="text-red-500 text-md">{t(data.errorSelectIncomPlan)}</span>}
                </div>
            </div>
        </div>

    )
})
