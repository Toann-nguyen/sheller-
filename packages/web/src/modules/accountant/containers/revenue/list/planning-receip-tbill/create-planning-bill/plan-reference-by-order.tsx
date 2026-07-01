import { currencyFormat, currencyFormatToInt } from "core-common"
import { useCreatePlanningReceiptBillsContext } from "core-modules"
import { observer } from "mobx-react"
import moment from "moment"
import { useTranslation } from "react-i18next"
import { hideLoading, onChangeToNumber, showLoading } from "web-common"
import { DatePickerAnt } from "web-components"
import { DropdownSelectOrderMissingPlan, SelectCityDistrictWard } from "web-container"
import { TabOrderFeatureCategories } from "./tab-order-feature-categories"

export const PlanReferenceByOrder = observer(() => {
    const [t, i18n, ready] = useTranslation("accountant", { keyPrefix: "receipt_bill" });
    const { data, onSelectRefenecSubjectV2, getOrderDetail } = useCreatePlanningReceiptBillsContext()

    const getDetailOrder = async (id: number) => {
        showLoading()
        let res = await getOrderDetail(id)
        if (res.status) {
            onSelectRefenecSubjectV2(res.data)
        }
        hideLoading()
    }

    return (
        <div className="flex flex-col w-full space-y-2">
            <div className="flex flex-row space-x-2 items-center w-full">
                <span className="text-md flex-none">{t("order")}:</span>
                <div className="w-full flex flex-col ">
                    <div className="w-1/4">
                        <DropdownSelectOrderMissingPlan
                            value={data.orderSelect?.id ? data.orderSelect : undefined}
                            onSelect={(value) => { getDetailOrder(value.id!) }}
                        />
                    </div>
                </div>
            </div>
            {data.errorSelectRef && <span className="text-red-500 text-md">{t(data.errorSelectRef)}</span>}
            <TabOrderFeatureCategories />
            <div className="flex flex-col space-y-2 relative">
                <div className="flex flex-col space-y-1 text-md">
                    <div className="flex flex-row items-center space-x-2">
                        <span className="flex-none">{t("payment_due_date")}:</span>
                        <div className="">
                            <DatePickerAnt
                                format="DD/MM/YYYY"
                                inputClassName="text-left"
                                value={data.payement_due_date ? moment(data.payement_due_date, "YYYY-MM-DD HH:mm:ss") : undefined}
                                onChange={(values) => data.payement_due_date = values}
                                // clearIcon={true}
                                minimumDate={moment().startOf('date')}
                                className="p-0"
                            />
                        </div>
                    </div>
                    {data.errorPayementDueDate && <span className="text-red-500 text-md">{t(data.errorPayementDueDate)}</span>}
                    <div className="flex flex-row items-center space-x-2">
                        <span className="flex-none">{t("category")}:</span>
                        <div className="w-1/2 text-gray-400">
                            <span>{t("collect_monney")} / {t("order")}</span>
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
                            <input
                                className="w-full outline-none border-b border-gray-100"
                                placeholder={t("enter_payer") || ""}
                                onChange={(e) => { data!.payerInformation!.name = e.target.value! }}
                                value={data?.payerInformation?.name}
                            />
                        </div>
                    </div>
                    {data.errorPayername && <span className="text-red-500 text-md">{t(data.errorPayername)}</span>}
                    <div className="flex flex-row items-center space-x-2">
                        <span className="flex-none">{t("address_specific")}:</span>
                        <div className="w-1/2">
                            <input
                                className="w-full outline-none border-b border-gray-100"
                                placeholder={t("enter_address_specific") || ""}
                                onChange={(e) => { data!.payerInformation!.address!.address = e.target.value }}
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
                                provinceProps={data!!.payerInformation?.address?.province}
                                districtProps={data!!.payerInformation?.address?.district}
                                wardProps={data!!.payerInformation?.address?.ward}
                                displayValue={data!!.payerInformation?.address?.province ? `${data!!.payerInformation?.address?.province} - ${data!!.payerInformation?.address?.district} - ${data!!.payerInformation?.address?.ward}` : undefined}
                            />
                        </div>
                    </div>
                    {data.errrorSelectAddress && <span className="text-red-500 text-md">{t(data.errrorSelectAddress)}</span>}
                    <div className="flex flex-row items-center space-x-2">
                        <span className="flex-none">{t("reason_for_payment")}:</span>
                        <div className="w-1/2">
                            <input
                                className="w-full outline-none border-b border-gray-100"
                                placeholder={t("enter_reason") || ""}
                                value={data!.payerInformation!.reason_for_payment || ""} // {{"reason_for_payment"
                                onChange={(e) => { data!!.payerInformation!.reason_for_payment = e.target.value! }}
                            />
                        </div>
                    </div>
                    {data.errorSelectReason && <span className="text-red-500 text-md">{t(data.errorSelectReason)}</span>}
                </div>
            </div>
        </div>

    )
})
