import { CURRENCY_MONEY } from "core-assets";
import { currencyFormat, currencyFormatToInt } from "core-common";
import { usePlanningReceiptBillDetailContext } from "core-modules";
import { observer } from 'mobx-react';
import { useTranslation } from "react-i18next";
import { onChangeToNumber } from "web-common";
import { CheckBox, InputEditing } from "web-components";
import { SelectCityDistrictWard } from "web-container";
import { UpdateAccount } from "./update-account";

export const UpdateReceiptBillitem = observer(() => {
    const { data } = usePlanningReceiptBillDetailContext();
    const [t] = useTranslation('accountant', { keyPrefix: "list" })
    return (
        <div className="flex flex-col gap-1 w-full py-2">
            <CheckBox
                primary
                size="md"
                checked={data.billDetail?.is_update_amount}
                onChange={value => data.billDetail!.is_update_amount = value}
                label={t('update_amount') || ""}
            />
            {data?.billDetail?.is_update_amount && <div>
                <div className="flex flex-col gap-1">
                    <span className="flex-none">{t("previously_collected")}: {currencyFormat(Number(data.billDetail.income_sheet_tmp?.sales_receipt))} {CURRENCY_MONEY.VND}</span>
                    <div className="flex flex-row  items-center gap-1">
                        <span className="flex-none">{t("update_collection_new")}:</span>
                        <input
                            value={currencyFormat(Number(data.billDetail.real_bill_amount))}
                            onChange={(e) => data.billDetail!.real_bill_amount = onChangeToNumber(currencyFormatToInt(e.target.value))}
                            className="w-full border-b border-gray-100 outline-none"
                        />
                    </div>
                    {data.billDetail?.errorInputAmout && <span className="text-lmd text-red-500">{t(data.billDetail?.errorInputAmout)}</span>}
                </div>
            </div>}

            <CheckBox
                primary
                size="md"
                checked={data.billDetail?.is_update_money_account}
                onChange={value => data.billDetail!.is_update_money_account = value}
                label={t('update_receiving_account') || ""}
            />
            {data?.billDetail?.is_update_money_account && <div>
                <UpdateAccount />
            </div>}

            <CheckBox
                primary
                size="md"
                checked={data.billDetail?.is_update_payer_info}
                onChange={value => data.billDetail!.is_update_payer_info = value}
                label={t('update_payer') || ""}
            />

            {data?.billDetail?.is_update_payer_info &&
                <div className="flex flex-col gap-5">
                    <div className="flex flex-col gap-2">
                        <span className="text-gray-500 ">{t("old_payer")}</span>
                        <div className="flex flex-col gap-2">
                            <span className="font-medium">{data.billDetail.income_sheet_tmp?.payer_name}</span>
                            <div className="flex flex-row  items-center gap-1">
                                <span className="flex-none">{t("phone_number")}:</span>
                                <span>{data.billDetail!.income_sheet_tmp?.payer_phone_number}</span>
                            </div>
                            <div className="flex flex-row  items-center gap-1">
                                <span className="flex-none">{t("address_specific")}:</span>
                                <span>{data.billDetail!.income_sheet_tmp?.payer_address}</span>
                            </div>
                            <div className="flex flex-row  items-start gap-1">
                                <span className="flex-none">{t("address")}:</span>
                                <span>{`${data.billDetail!.payerInformation!.address?.province} - ${data.billDetail!.payerInformation!.address?.district} - ${data.billDetail!.payerInformation!.address?.ward}`}</span>
                            </div>
                        </div>
                    </div>

                    <div className="flex flex-col gap-2">
                        <span className="text-gray-500">{t("new_payer")}</span>
                        <div className="flex flex-col gap-2">
                            <div className="flex flex-row items-center space-x-2">
                                <span className="flex-none">{t("fullname")}:</span>
                                <InputEditing
                                    placeholder={t("enter_payer") || ""}
                                    onChange={(value) => { data.billDetail!.payerInformation.name = value || "" }}
                                    value={data.billDetail?.payerInformation.name}
                                />
                            </div>
                            {data.billDetail?.errorPayername && <span className="text-lmd text-red-500">{t(data.billDetail.errorPayername)}</span>}
                            <div className="flex flex-row  items-center gap-1">
                                <span className="flex-none">{t("phone_number")}:</span>
                                <InputEditing
                                    placeholder={t("enter_phone_number") || ""}
                                    onChange={(e) => { data.billDetail!.payerInformation!.payer_phone_number = e! }}
                                    value={data.billDetail!.payerInformation!.payer_phone_number}
                                />
                            </div>
                            {data.billDetail?.errorPhone && <span className="text-lmd text-red-500">{t(data.billDetail.errorPhone)}</span>}
                            <div className="flex flex-row items-center space-x-2">
                                <span className="flex-none">{t("address_specific")}:</span>
                                <InputEditing
                                    placeholder={t("enter_address_specific") || ""}
                                    onChange={(e) => { data.billDetail!.payerInformation!.address!.address = e }}
                                    value={data.billDetail!.payerInformation!.address?.address}
                                />
                            </div>
                            {data.billDetail?.errorSelectSpecialAddress && <span className="text-lmd text-red-500">{t(data.billDetail.errorSelectSpecialAddress)}</span>}
                            <div className="flex flex-row space-x-2 items-center">
                                <span className="flex-none">{t("address")}:</span>
                                <SelectCityDistrictWard
                                    placeholder={t("enter_address")!}
                                    onSelect={(province, district, ward) => {
                                        data.billDetail!.payerInformation!.address!.district = district.name
                                        data.billDetail!.payerInformation!.address!.province = province.name
                                        data.billDetail!.payerInformation!.address!.ward = ward.name
                                        data.billDetail!.payerInformation!.address!.district_gso_id = district.gso_id
                                        data.billDetail!.payerInformation!.address!.province_gso_id = province.gso_id
                                        data.billDetail!.payerInformation!.address!.ward_gso_id = ward.gso_id
                                    }}
                                    provinceProps={data.billDetail!.payerInformation!.address?.province}
                                    districtProps={data.billDetail!.payerInformation!.address?.district}
                                    wardProps={data.billDetail!.payerInformation!.address?.ward}
                                    displayValue={data.billDetail!.payerInformation?.address?.province ? `${data.billDetail!.payerInformation!.address?.province} - ${data.billDetail!.payerInformation!.address?.district} - ${data.billDetail!.payerInformation!.address?.ward}` : undefined}
                                />
                            </div>
                            {data.billDetail?.errrorSelectAddress && <span className="text-lmd text-red-500">{t(data.billDetail.errrorSelectAddress)}</span>}
                        </div>
                    </div>
                </div>
            }
            {data.billDetail?.errorSelectPartToUpdate && <span className="text-lmd text-red-500">{t(data.billDetail?.errorSelectPartToUpdate)}</span>}
        </div>
    )
})
