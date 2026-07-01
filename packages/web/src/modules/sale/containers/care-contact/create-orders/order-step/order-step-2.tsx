import { Dropdown } from "antd";
import { CURRENCY_MONEY } from "core-assets";
import { currencyFormatRound } from "core-common";
import { SHIPPING_TO_TYPE, TYPE_CONTACT_SELECT } from "core-model";
import { useContactDetailContext, useCretateOrderProductContext } from "core-modules";
import { SHIPPING_FEE_BUYER_PAY_FOR_TYPE } from "core-server";
import { observer } from "mobx-react";
import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { IconBase, RadioGroup } from "web-components";
import { ModalSelectWareHouseWorking } from "web-container";
import { DetailContactModal } from "../../../modal-detail-contact/modal-detail-contact";
import { InforShippingTo } from "./step-2/infor-shipping-to";
import { ShippingPartner } from "./step-2/shipping-partner";
import { ShippingPolicies } from "./step-2/shipping-policies";
import { ShippingSettingPrice } from "./step-2/shipping-setting-price";

export const OrderStep2 = observer(() => {
    const [t, i18n, ready] = useTranslation("order", { keyPrefix: 'create_order' });
    const { data } = useCretateOrderProductContext();
    const shippAddressRef = useRef<any>();
    const [selectWarehousePos, setSelectWarehousePos] = useState<"EXPORT" | "SHIPPING">();
    const { detail } = useContactDetailContext();
    const optionShippingTo = [
        { value: "SPECIFIC", label: t("specific_address") },
        { value: "ONLINE", label: "Online" },
    ]

    useEffect(() => {
        if (data?.shipping_to_type === SHIPPING_TO_TYPE.ADDRESS && !data.shipping_to_address) {
            data!.shipping_to_address = detail?.default_address;
        }
    }, [data?.shipping_to_type])

    const onClearPolicyWhenChangeLocation = () => {
        if (data?.require_shipping_policy) {
            data.shipping_policy_selected = undefined;
            data!.shipping_fee_buyer_pay_type = undefined;
            data!.shipping_fee_for_buyer = 0;
            data!.shipping_fee_for_seller = 0;
            data!.shipping_fee_in_separate_bill = false;
            data!.shipping_fee_pay_type = undefined;
            data!.shipping_fee = 0;
        }
    }

    return <div className="w-full flex flex-col  min-h-[300px] h-full border-t border-gray-100">
        <div className="flex flex-col">
            <div className="flex flex-row h-11 items-center justify-between px-3 border-b">
                <span className="font-medium text-llg">{t("sales_warehouse_point")}</span>
                <button
                    onClick={() => {
                        setSelectWarehousePos("EXPORT")
                    }}
                    className="flex flex-row gap-2 items-center text-lmd text-blue-400">
                    <span>{t("exchange")}</span>
                </button>
            </div>
            {data?.location_type == "WAREHOUSE" &&
                <div className="flex flex-col p-3">
                    <div className="flex flex-col bg-gray-50 p-3 py-2 rounded space-y-1">
                        <span className="text-lmd text-gray-900 font-medium">{data?.seller_location?.name}</span>
                        <span className="text-lmd text-gray-700">{data?.seller_location?.address}</span>
                        <span className="text-lmd text-gray-700">{data?.seller_location?.ward?.name}, {data?.seller_location?.district?.name}, {data?.seller_location?.province?.name}</span>
                    </div>
                </div>
            }
            {data?.location_type == "POS" &&
                <div className="flex flex-col p-3">
                    <div className="flex flex-col bg-gray-50 p-3 py-2 rounded space-y-1">
                        <span className="text-lmd text-gray-900 font-medium">{data?.seller_location?.name}</span>
                        <span className="text-lmd text-gray-700">{data?.seller_location?.address}</span>
                        <span className="text-lmd text-gray-700">{data?.seller_location?.ward}, {data?.seller_location?.district}, {data?.seller_location?.province}</span>
                    </div>
                </div>
            }
        </div>
        <div className="flex flex-row h-11 items-center justify-between px-3 border-b">
            <div className="flex flex-row space-x-2 items-center">
                <span className="font-medium text-llg">{t("pickup_point")}:</span>
                <RadioGroup data={optionShippingTo}
                    primary
                    onChange={(value) => {
                        data!.shipping_to_option = value;
                    }}
                    value={data?.shipping_to_option}
                />
            </div>
            {data?.shipping_to_option === "SPECIFIC" &&
                <Dropdown
                    trigger={["click"]}
                    menu={{
                        items: [
                            {
                                key: 0,
                                label: t("sales_warehouse_point"),
                                onClick: () => {
                                    setSelectWarehousePos("SHIPPING")
                                }
                            },
                            {
                                key: 1,
                                label: t("address_of_customer"),
                                onClick: () => {
                                    shippAddressRef.current.open()
                                }
                            }
                        ]
                    }}
                >
                    <button
                        className="flex flex-row gap-2 items-center text-lmd text-blue-400">
                        <span>{t("exchange")}</span>
                        <IconBase icon="arrowdown" size={16} color="currentColor" />
                    </button>
                </Dropdown>
            }
        </div>
        {data?.shipping_to_option === "ONLINE" &&
            <div className="flex flex-row justify-center items-center h-20 text-orange-400">
                <span>{t("option_shipping_online")}</span>
            </div>
        }
        {data?.shipping_to_option === "SPECIFIC" &&
            <>
                <InforShippingTo data={data} />
                <ShippingPolicies />
                <div className="flex flex-col gap-4">
                    <ShippingPartner />
                    <ShippingSettingPrice />
                </div>
            </>

        }
        <div className="flex flex-row items-center border-t">
            <div className="w-1/2" />
            <div className="w-1/2 flex flex-col p-3">
                <div className="flex flex-row items-center justify-between">
                    <span className="text-lg font-medium">{t("detail")}</span>
                </div>
                <div className="flex flex-row items-center justify-between">
                    <span>{t("total_amount_product")} </span>
                    <span>{currencyFormatRound(data?.total_price)} {CURRENCY_MONEY.VND}</span>
                </div>
                <div className="flex flex-row items-center justify-between">
                    <span>{t("tax_fee")}</span>
                    <span>{currencyFormatRound(data?.totalTax)} {CURRENCY_MONEY.VND}</span>
                </div>
                {data?.shipping_fee_buyer_pay_type === SHIPPING_FEE_BUYER_PAY_FOR_TYPE.SELLER &&
                    <div className="flex flex-row items-center justify-between">
                        <span>{t("shipping_fee_pay")}</span>
                        <span>{currencyFormatRound(data?.shipping_fee_for_buyer)} {CURRENCY_MONEY.VND}</span>
                    </div>
                }
                <div className="flex flex-row items-center justify-between pb-2">
                    <span>{t("discount")}</span>
                    <span>{currencyFormatRound(data?.total_discount)} {CURRENCY_MONEY.VND}</span>
                </div>

                <div className="flex flex-row items-center justify-between text-[20px] font-medium border-t pt-2">
                    <span>{t("total")}</span>
                    <span className="font-medium  text-red-300">{currencyFormatRound(data?.total_payment_price)} {CURRENCY_MONEY.VND}</span>
                </div>
            </div>
        </div>
        <DetailContactModal
            ref={shippAddressRef}
            type={[TYPE_CONTACT_SELECT.COMPANY, TYPE_CONTACT_SELECT.ADDRESS, TYPE_CONTACT_SELECT.RELATIONSHIP]}
            onSelected={(value, type) => {
                if (type === TYPE_CONTACT_SELECT.ADDRESS) {
                    data!.shipping_to_address = value as any;
                    data!.shipping_to_type = SHIPPING_TO_TYPE.ADDRESS;
                }
                if (type === TYPE_CONTACT_SELECT.RELATIONSHIP) {
                    data!.shipping_to_relationship = value as any;
                    data!.shipping_to_type = SHIPPING_TO_TYPE.RELATIONSHIP;
                }
                if (type === TYPE_CONTACT_SELECT.COMPANY) {
                    data!.shipping_to_company = value as any;
                    data!.shipping_to_type = SHIPPING_TO_TYPE.COMPANY;
                }
                shippAddressRef.current.close()
            }}
        />
        <ModalSelectWareHouseWorking
            onConfirm={(value, type) => {
                onClearPolicyWhenChangeLocation();
                if (selectWarehousePos === "EXPORT") {
                    data!.seller_location = value as any;
                    data!.location_type = type === "POS" ? "POS" : "WAREHOUSE";
                }
                if (selectWarehousePos === "SHIPPING") {
                    if (type === "POS") {
                        data!.shipping_to_pos = value as any;
                        data!.shipping_to_type = SHIPPING_TO_TYPE.POS;
                    }
                    if (type === "WAREHOUSE") {
                        data!.shipping_to_warehouse = value as any;
                        data!.shipping_to_type = SHIPPING_TO_TYPE.WAREHOUSE;
                    }
                }
            }
            }
            onCancel={() => setSelectWarehousePos(undefined)}
            onCloseModal={() => setSelectWarehousePos(undefined)}
            itemSelected={selectWarehousePos === "EXPORT" ? data!.seller_location : (data?.shipping_to_type === SHIPPING_TO_TYPE.POS ? data.shipping_to_pos : data?.shipping_to_warehouse)}
            isOpenModal={!!selectWarehousePos}
        />
    </div >
})