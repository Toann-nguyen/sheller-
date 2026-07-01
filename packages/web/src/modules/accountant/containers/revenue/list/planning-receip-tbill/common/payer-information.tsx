import { useCreateReceiptBillsContext } from "core-modules";
import { PayeerInformation } from "core-server";
import { observer } from "mobx-react";
import React from "react";
import { useTranslation } from "react-i18next";
import { IconBase, InputEditing } from "web-components";
import { SelectCityDistrictWard } from "web/src/based/containers";
interface IProps {
    item?: PayeerInformation;
    isClosable?: boolean;
    onClose?: () => void;
}

export const PayerInformation = observer(({ item, isClosable = false, onClose }: IProps) => {
    const [t, i18n, ready] = useTranslation("accountant", { keyPrefix: "receipt_bill" });
    const [_, forceUpdate] = React.useReducer(x => x + 1, 0)
    const { data } = useCreateReceiptBillsContext()

    return (
        <div>
            <div className="flex flex-col space-y-2 relative">
                <div className="flex flex-row justify-between">
                    <span className="text-llg font-medium">
                        {t("payer_information")}
                    </span>
                    {isClosable && <button
                        onClick={() => onClose && onClose()}
                    >
                        <IconBase icon="close-outline" size={16} />
                    </button>}
                </div>
                <div className="flex flex-col space-y-1 text-md">
                    <div className="flex flex-row items-center space-x-2">
                        <span className="flex-none">{t("payer")}:</span>
                        <InputEditing
                            placeholder={t("enter_payer") || ""}
                            onChange={(value) => { item!.name = value! }}
                            value={item?.name}
                        />
                    </div>
                    {data.errorPayername && <span className="text-red-500 text-md">{t(data.errorPayername)}</span>}
                    <div className="flex flex-row items-center space-x-2">
                        <span className="flex-none">{t("address_specific")}:</span>
                        <InputEditing
                            placeholder={t("enter_address_specific") || ""}
                            onChange={(e) => { item!.address!.address = e! }}
                            value={item?.address?.address}
                        />
                    </div>
                    {data.errorSpecialAddress && <span className="text-red-500 text-md">{t(data.errorSpecialAddress)}</span>}
                    <div className="flex flex-row space-x-2 items-center">
                        <span className="flex-none">{t("address")}:</span>
                        <SelectCityDistrictWard
                            placeholder={t("enter_address")!}
                            onSelect={(province, district, ward) => {
                                item!.address!.district = district.name
                                item!.address!.province = province.name
                                item!.address!.ward = ward.name
                                item!.address!.district_gso_id = district.gso_id
                                item!.address!.province_gso_id = province.gso_id
                                item!.address!.ward_gso_id = ward.gso_id
                                forceUpdate();
                            }}
                            provinceProps={item!.address?.province}
                            districtProps={item!.address?.district}
                            wardProps={item!.address?.ward}
                            displayValue={item?.address?.province ? `${item!.address?.province} - ${item!.address?.district} - ${item!.address?.ward}` : undefined}
                        />
                    </div>
                    {data.errorAdress && <span className="text-red-500 text-md">{t(data.errorAdress)}</span>}
                    <div className="flex flex-col space-y-1">
                        <span>{t("reason_for_payment")}:</span>
                        <textarea
                            placeholder={t("enter_reason") || ""}
                            onChange={(e) => { item!.reason_for_payment = e.target.value }}
                            value={item?.reason_for_payment}
                            rows={5}
                            className="outline-none border border-gray-100 w-full p-2"
                        />
                    </div>
                    {data.errorSelectReason && <span className="text-red-500 text-md">{t(data.errorSelectReason)}</span>}
                </div>
            </div>
        </div>
    )
})
