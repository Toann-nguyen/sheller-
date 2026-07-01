import { mdiRadioboxBlank, mdiRadioboxMarked } from "@mdi/js";
import { Icon } from "@mdi/react";
import classNames from "classnames";
import { CURRENCY_MONEY } from "core-assets";
import { currencyFormat, currencyFormatToInt } from "core-common";
import { useCustomerCretateOrderProductContext } from "core-modules";
import { SHIPPING_FEE_BUYER_PAY_FOR_TYPE, SHIPPING_FEE_PAY_TYPE, SHIPPING_TYPE, datFeeShippingFor, dataDelivery, dataPeoplePaymentShipping } from "core-server";
import { cacheService } from "core-service";
import { useCoreStores } from "core-store";
import { observer } from "mobx-react";
import { useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { CheckBox } from "web-components";
import { SelectAddressModal } from "./select-address-modal/select-address-modal";

export const OrderStep2 = observer(() => {
    const [t, i18n, ready] = useTranslation("order", { keyPrefix: 'create_order' });
    const { data, shipping_address } = useCustomerCretateOrderProductContext();
    const addressRef = useRef<any>();
    const { cacheStore } = useCoreStores()

    const onChangeShippingFee = (value) => {
        let newValue = value.length === 0 ? 0 : value;
        data!.shipping_fee = Number(currencyFormatToInt(newValue));
    }

    useEffect(() => {
        data!.shipping_fee_for_buyer = 0;
        data!.shipping_fee_for_seller = 0;
        if (data?.people_payment_shipping === SHIPPING_FEE_PAY_TYPE.BOTH) {
            let temp = data.shipping_fee / 100;
            data.shipping_fee_for_buyer = Math.round(temp / 2) * 100;
            data.shipping_fee_for_seller = data.shipping_fee - data.shipping_fee_for_buyer;
        }

    }, [data?.people_payment_shipping, data?.shipping_fee,])

    useEffect(() => {
        if (data?.people_payment_shipping === SHIPPING_FEE_PAY_TYPE.BUYER && data.shipping_fee_buyer_pay_type === SHIPPING_FEE_BUYER_PAY_FOR_TYPE.SELLER) {
            data.shipping_fee_for_buyer = data.shipping_fee;
        }
    }, [data?.shipping_fee_buyer_pay_type])

    useEffect(() => {
        if (!data?.shipping_fee) return;
        if (data?.shipping_fee_for_seller) {
            data!.shipping_fee_for_buyer = data.shipping_fee - data?.shipping_fee_for_seller;
        } else {
            data!.shipping_fee_for_buyer = data.shipping_fee;
        }
    }, [data?.shipping_fee_for_seller])

    useEffect(() => {
        if (!data?.shipping_fee) return;
        if (data?.shipping_fee_for_buyer) {
            data!.shipping_fee_for_seller = data.shipping_fee - data?.shipping_fee_for_buyer;
        } else {
            data!.shipping_fee_for_seller = data.shipping_fee;
        }
    }, [data?.shipping_fee_for_buyer])

    const onSelectShippingType = (id) => {
        data!.shipping_type = id
        data!.receive_at_pos_id = undefined;
        data!.ship_vendor_id = undefined;
        data!.address_shipping = undefined;
        if (!data?.address_shipping)
            data!.address_shipping = shipping_address?.find(x => String(x.is_default) === "1" as any);
    }

    return <div className="w-full min-h-[300px] h-full border-t">
        <div className="p-3">
            <span className="font-medium">{t("shipping_infomation")}</span>

            {dataDelivery.map((item) =>
                <div key={item.id}>
                    <button
                        className="flex flex-row items-center"
                        onClick={() => {
                            onSelectShippingType(item.id)
                        }}>
                        <Icon path={data?.shipping_type === item.id ? mdiRadioboxMarked : mdiRadioboxBlank}
                            size={"14px"}
                            color={data?.shipping_type === item.id ? Colors.blue[700] : Colors.gray[400]}
                            style={{ marginRight: 8 }} />
                        <span>{t(item.name)}</span>
                    </button>
                    <div className="flex flex-col">
                        {data?.shipping_type === item.id && data?.shipping_type === SHIPPING_TYPE.AT_STORE && cacheStore.listPOSAddress.length > 0 &&
                            <div className="flex flex-col w-full items-start max-h-[100px] overflow-y-auto">
                                {cacheStore.listPOSAddress.map((obj, index) =>
                                    <button key={index}
                                        className={classNames("py-1  px-3 flex flex-col w-full", { "bg-gray-100": data!.receive_at_pos_id === obj.id })}
                                        onClick={() => data!.receive_at_pos_id = obj.id}
                                    >
                                        <span>{obj.name}</span>
                                        <span className="text-sm">{t("address")}: {obj.address}, {obj.ward}, {obj.district}, {obj.province}</span>
                                    </button>
                                )}
                            </div>
                        }
                    </div>
                    {data?.shipping_type === item.id && data?.shipping_type === SHIPPING_TYPE.BY_VENDOR && cacheService.listShipVendors.length > 0 &&
                        <div className="flex flex-col w-full items-start max-h-[100px] overflow-y-auto">
                            {cacheService.listShipVendors.map((obj) =>
                                <button key={obj.id}
                                    className={classNames("py-1 px-3 flex flex-col w-full", { "bg-gray-100": data!.ship_vendor_id === obj.id })}
                                    onClick={() => data!.ship_vendor_id = obj.id}
                                >
                                    <span>{obj.name}</span>
                                </button>
                            )}
                        </div>
                    }
                    {data?.shipping_type === item.id && data?.shipping_type === SHIPPING_TYPE.AT_WAREHOUSE && cacheStore.warehouses.length > 0 &&
                        <div className="flex flex-col w-full items-start max-h-[100px] overflow-y-auto">
                            {cacheStore.warehouses.map((obj) =>
                                <button key={obj.id}
                                    className={classNames("py-1 px-3 flex flex-col w-full", { "bg-gray-100": data!.warehouse?.id === obj.id })}
                                    onClick={() => data!.warehouse = obj}
                                >
                                    <span>{obj.name}</span>
                                    <span className="text-sm">{t("address")}: {obj.address}, {obj.ward?.name}, {obj.district?.name}, {obj.province?.name}</span>
                                </button>
                            )}
                        </div>
                    }
                </div>
            )}
        </div>
        {data?.shipping_type === SHIPPING_TYPE.BY_VENDOR &&
            <div className="p-3">
                <span className="font-medium">{t("shipping_fee")}</span>
                <div className="w-44 flex flex-row space-x-1 px-3">
                    <input
                        placeholder={t('placeholder_enter_shipping_fee')!}
                        onChange={(e) => onChangeShippingFee(e.target.value)}
                        value={data?.shipping_fee && !isNaN(data?.shipping_fee) && String(data?.shipping_fee) !== "0" ?
                            currencyFormat(data?.shipping_fee) : ""}
                        className={`focus:outline-none bg-transparent focus:ring-2 
                    focus:ring-transparent 
                    w-full hover:none border-b text-right`}
                    />
                    <span>{CURRENCY_MONEY.VND}</span>
                </div>
            </div>
        }
        {data?.shipping_type === SHIPPING_TYPE.BY_VENDOR && data?.shipping_fee > 0 &&
            <div className="flex flex-col px-3">
                <span className="font-medium">{t("people_pay_shipping")}</span>
                {dataPeoplePaymentShipping.map((item) =>
                    <div key={item.id}>
                        <button
                            className="flex flex-row items-center "
                            onClick={() => {
                                data.people_payment_shipping = item.id
                            }}>
                            <Icon path={data?.people_payment_shipping === item.id ? mdiRadioboxMarked : mdiRadioboxBlank}
                                size={"14px"}
                                color={data?.people_payment_shipping === item.id ? Colors.blue[700] : Colors.gray[400]}
                                style={{ marginRight: 8 }} />
                            <span>{t(item.name)}</span>
                        </button>
                        {(data.people_payment_shipping === SHIPPING_FEE_PAY_TYPE.BUYER) && data.people_payment_shipping === item.id &&
                            <div className="px-5">
                                {datFeeShippingFor.map((obj, j) =>
                                    <button
                                        key={j}
                                        className="flex flex-row items-center "
                                        onClick={() => {
                                            data.shipping_fee_buyer_pay_type = obj.id
                                        }}>
                                        <Icon path={data?.shipping_fee_buyer_pay_type === obj.id ? mdiRadioboxMarked : mdiRadioboxBlank}
                                            size={"14px"}
                                            color={data?.shipping_fee_buyer_pay_type === obj.id ? Colors.blue[700] : Colors.gray[400]}
                                            style={{ marginRight: 8 }} />
                                        <span>{t(obj.name)}</span>
                                    </button>
                                )}
                            </div>
                        }
                        {data.people_payment_shipping === SHIPPING_FEE_PAY_TYPE.BOTH && data.people_payment_shipping === item.id &&
                            <div className="px-5 space-y-1">
                                <div className="flex flex-row">
                                    <span>{t("seller")}</span>
                                    <div className="w-44 flex flex-row space-x-1 px-3">
                                        <input
                                            disabled={!data.shipping_fee || data.shipping_fee === 0}
                                            onChange={(e) => {
                                                let value = e.target.value;
                                                let newValue = value.length === 0 ? 0 : value;
                                                data!.shipping_fee_for_seller = Number(currencyFormatToInt(newValue));
                                            }}
                                            value={data?.shipping_fee_for_seller && !isNaN(data?.shipping_fee_for_seller) && String(data?.shipping_fee_for_seller) !== "0" ?
                                                currencyFormat(data?.shipping_fee_for_seller) : ""}
                                            className={`focus:outline-none bg-transparent focus:ring-2  focus:ring-transparent w-full hover:none border-b text-right`}
                                        />
                                        <span>{CURRENCY_MONEY.VND}</span>
                                    </div>
                                </div>
                                <div className="flex flex-row">
                                    <span>{t("buyer")}</span>
                                    <div className="w-44 flex flex-row space-x-1 px-3">
                                        <input
                                            disabled={!data.shipping_fee || data.shipping_fee === 0}
                                            onChange={(e) => {
                                                let value = e.target.value;
                                                let newValue = value.length === 0 ? 0 : value;
                                                data!.shipping_fee_for_buyer = Number(currencyFormatToInt(newValue));
                                            }}
                                            value={data?.shipping_fee_for_buyer && !isNaN(data?.shipping_fee_for_buyer) && String(data?.shipping_fee_for_buyer) !== "0" ?
                                                currencyFormat(data?.shipping_fee_for_buyer) : ""}
                                            className={`focus:outline-none bg-transparent focus:ring-2  focus:ring-transparent w-full hover:none border-b text-right`}
                                        />
                                        <span>{CURRENCY_MONEY.VND}</span>
                                    </div>
                                </div>
                                <div className="pt-2">
                                    <span>{t('buyer_pay_fee_to')}</span>
                                    {datFeeShippingFor.map((obj, j) =>
                                        <button
                                            key={j}
                                            className="flex flex-row items-center "
                                            onClick={() => {
                                                data.shipping_fee_buyer_pay_type = obj.id
                                            }}>
                                            <Icon path={data?.shipping_fee_buyer_pay_type === obj.id ? mdiRadioboxMarked : mdiRadioboxBlank}
                                                size={"14px"}
                                                color={data?.shipping_fee_buyer_pay_type === obj.id ? Colors.blue[700] : Colors.gray[400]}
                                                style={{ marginRight: 8 }} />
                                            <span>{t(obj.name)}</span>
                                        </button>
                                    )}
                                </div>
                            </div>
                        }
                    </div>
                )}
            </div>
        }
        {data!.shipping_type === SHIPPING_TYPE.BY_VENDOR &&
            <div className="p-3 flex flex-col">
                <span className="font-medium">{t('shipping_address')}</span>
                {!data?.address_shipping &&
                    < button className="flex"
                        onClick={() => addressRef.current.open()}
                    >
                        <span className="text-blue-600">{t("select_shipping_address")}</span>
                    </button>
                }
                {data?.address_shipping &&
                    <div className="flex flex-row bg-gray-50 p-3 rounded justify-between items-center">
                        <div className="flex flex-col">
                            <span className="text-lmd text-gray-900">{data.address_shipping.name} {data.address_shipping.phone_number}</span>
                            <span className="text-xs text-gray-700">{t("address")}: {data.address_shipping.address}, {data.address_shipping.ward}, {data.address_shipping.province}, {data.address_shipping.district}</span>
                        </div>
                        <button onClick={() => addressRef.current.open()}>
                            <span className="text-blue-500">{t("change")}</span>
                        </button>
                    </div>
                }
            </div>
        }
        {data?.shipping_fee_buyer_pay_type === SHIPPING_FEE_BUYER_PAY_FOR_TYPE.SELLER &&
            <div className="px-3">
                <CheckBox label={t("export_bill_shipping")!} onChange={() => {
                    data!.shipping_fee_in_separate_bill = !data.shipping_fee_in_separate_bill;
                }}
                    checked={data.shipping_fee_in_separate_bill}
                />
            </div>
        }
        <div className="pt-6 px-3 pb-3">
            <div className="flex flex-row items-center justify-between">
                <span className="text-lg font-medium">{t("detail")}</span>
            </div>
            <div className="flex flex-row items-center justify-between">
                <span>{t("total_amount_product")} </span>
                <span>{currencyFormat(data?.total_price)} {CURRENCY_MONEY.VND}</span>
            </div>
            <div className="flex flex-row items-center justify-between">
                <span>{t("tax_fee")}</span>
                <span>{currencyFormat(data?.totalTax)} {CURRENCY_MONEY.VND}</span>
            </div>
            {data?.shipping_fee_buyer_pay_type === SHIPPING_FEE_BUYER_PAY_FOR_TYPE.SELLER &&
                <div className="flex flex-row items-center justify-between">
                    <span>{t("shipping_fee_pay")}</span>
                    <span>{currencyFormat(data?.shipping_fee_for_buyer)} {CURRENCY_MONEY.VND}</span>
                </div>
            }
            <div className="flex flex-row items-center justify-between pb-2">
                <span>{t("discount")}</span>
                <span>{currencyFormat(data?.total_discount)} {CURRENCY_MONEY.VND}</span>
            </div>

            <div className="flex flex-row items-center justify-between text-lg font-medium border-t pt-2">
                <span>{t("total")}</span>
                <span>{currencyFormat(data?.total_payment_price)} {CURRENCY_MONEY.VND}</span>
            </div>
        </div>
        <SelectAddressModal ref={addressRef} />
    </div >
})