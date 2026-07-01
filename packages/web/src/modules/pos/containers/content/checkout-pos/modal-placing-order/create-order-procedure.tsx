import { AddressModel, CustomerModel } from "core-model";
import { useCretateOrderProductInPosContext } from "core-modules";
import { CustomerAPI } from "core-server";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { onChangeToNumber } from "web-common";
import { CheckBox, InputEditing } from "web-components";
import { SelectCityDistrictWard, SelectCustomerPOSContainerV2 } from "web-container";
import { OrderStepSequence } from "./order-step-sequence";

export const CreateOrderProcedure = observer(() => {
    const [t, i18n, ready] = useTranslation("pos", { keyPrefix: 'modal_order' });
    const { step, data } = useCretateOrderProductInPosContext();

    const handleChangeReceiver = (isBuyer: boolean) => {
        if (isBuyer) {
            data!.receiver_address!.name = data?.buyer_infor?.name
            data!.receiver_address!.phone_number = data?.buyer_infor?.phone_number
            data!.receiver_address!.address = data?.buyer_infor?.default_address?.address
            data!.receiver_address!.ward = data?.buyer_infor?.default_address?.ward
            data!.receiver_address!.district = data?.buyer_infor?.default_address?.district
            data!.receiver_address!.province = data?.buyer_infor?.default_address?.province
            data!.receiver_address!.ward_gso_id = data?.buyer_infor?.default_address?.ward_gso_id
            data!.receiver_address!.district_gso_id = data?.buyer_infor?.default_address?.district_gso_id
            data!.receiver_address!.province_gso_id = data?.buyer_infor?.default_address?.province_gso_id
        } else {
            data!.receiver_address = new AddressModel()
        }
    }

    const mappingCustomerMOdal = async (item) => {
        data!.customer_id = item ? item.id : undefined
        if (!item) {
            data!.buyer_infor = new CustomerModel()
            return
        }
        let newPayer = Object.assign(new CustomerModel(), item)
        await CustomerAPI.listAddress({ customer_id: item.id }).then((res) => {
            if (res.Status) {
                newPayer.default_address = new AddressModel()
                if (res.Data.data && res.Data.data.length > 0) {
                    let defaultAddress = res.Data.data.find(el => Boolean(el.is_default) == true)
                    newPayer.default_address = defaultAddress
                }
            }
        })
        data!.buyer_infor = newPayer
        data!.is_buyer = true
        data!.receiver_address = data?.buyer_infor?.default_address ? data?.buyer_infor?.default_address : new AddressModel()
        data!.receiver_address!.name = data?.buyer_infor?.name ? data?.buyer_infor?.name : ""
        data!.receiver_address!.phone_number = data?.buyer_infor?.phone_number ? data?.buyer_infor?.phone_number : ""

    }

    return (
        <div className="w-2/3 flex flex-col border-l border-gray-100">
            <div className="w-full flex flex-col py-2 px-4 border-b border-gray-100 gap-1">
                <span className="text-llg font-medium">{t("buyer")}</span>
                <div className="flex flex-row gap-2 text-md">
                    <div className="flex-[2] flex flex-row items-center gap-1">
                        <span>{t("name")}</span>
                        <SelectCustomerPOSContainerV2
                            disabled={data?.step == "order" ? false : true}
                            placeholder={t('enter_buyer_name')!}
                            onSelect={(value) => mappingCustomerMOdal(value)}
                            id={data?.customer_id}
                        />
                    </div>
                    <div className="flex-1 flex flex-row items-center gap-1">
                        <span className="flex-none">{t("phone")}:</span>
                        {data?.buyer_infor?.phone_number
                            ? <span>{data?.buyer_infor?.phone_number}</span>
                            : <span className="text-gray-400">{t("phone")}</span>
                        }
                    </div>
                </div>
                <div className="flex flex-row items-center text-md gap-1">
                    <span className="flex-none">{t("address")}:</span>
                    {data?.buyer_infor?.default_address?.address
                        ? <span>{data?.buyer_infor?.default_address.address} {data.buyer_infor.default_address.ward} {data.buyer_infor.default_address.district} {data.buyer_infor.default_address.province}</span>
                        : <span className="text-gray-400">{t("address")}</span>
                    }
                </div>
            </div>
            {(step == "order") && <div className="w-full flex flex-col py-2 px-4 border-b border-gray-100 gap-1">
                <div className="flex flex-row justify-between items-center">
                    <span className="text-llg font-medium">{t("recipient")}</span>
                    <CheckBox
                        size="xs"
                        primary
                        label={t("is_buyer") || ""}
                        checked={data?.is_buyer}
                        onChange={(value) => {
                            data!.is_buyer = value
                            handleChangeReceiver(value)
                        }}
                    />
                </div>
                <div className="flex flex-row gap-2 text-md">
                    <div className="flex-[2] flex flex-row items-center gap-1">
                        <span>{t("name")}</span>
                        <InputEditing
                            value={data?.receiver_address?.name}
                            onChange={(value) => { data!.receiver_address!.name = (value) }}
                            placeholder={t("enter_recipient_name") || ""}
                        />
                    </div>
                    <div className="flex-1 flex flex-row items-center gap-1">
                        <span className="flex-none">{t("phone")}:</span>
                        <InputEditing
                            value={data?.receiver_address?.phone_number}
                            onChange={(value) => { data!.receiver_address!.phone_number = onChangeToNumber(value) }}
                            placeholder={t("enter_phone") || ""}
                        />
                    </div>
                </div>
                <div className="flex flex-row text-md gap-1 flex-1 items-center">
                    <span className="flex-none">{t("address")}:</span>
                    <div className="flex flex-col gap-1 w-full">
                        <InputEditing
                            value={data?.receiver_address?.address}
                            onChange={(value) => { data!.receiver_address!.address = value }}
                            placeholder={t("special_address") || ""}
                        />
                    </div>
                </div>
                <div className="w-full">
                    <SelectCityDistrictWard
                        placeholder={t("gso_unit")!}
                        onSelect={(province, district, ward) => {
                            data!.receiver_address!.district = district.name
                            data!.receiver_address!.province = province.name
                            data!.receiver_address!.ward = ward.name
                            data!.receiver_address!.district_gso_id = district.gso_id
                            data!.receiver_address!.province_gso_id = province.gso_id
                            data!.receiver_address!.ward_gso_id = ward.gso_id

                        }}
                        provinceProps={data!.receiver_address?.province}
                        districtProps={data!.receiver_address?.district}
                        wardProps={data!.receiver_address?.ward}
                        displayValue={data!.receiver_address?.province ? `${data!!.receiver_address?.province} - ${data!!.receiver_address?.district} - ${data!!.receiver_address?.ward}` : undefined}
                    />
                </div>
            </div>}
            <div className="flex flex-col w-full h-full">
                <OrderStepSequence />
            </div>
        </div>
    )
})
