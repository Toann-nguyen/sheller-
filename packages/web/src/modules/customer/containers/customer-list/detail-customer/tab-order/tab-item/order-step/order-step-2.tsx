import { mdiRadioboxBlank, mdiRadioboxMarked } from "@mdi/js";
import { Icon } from "@mdi/react";
import classNames from "classnames";
import { CURRENCY_MONEY } from "core-assets";
import { currencyFormatRound, currencyFormatToInt } from "core-common";
import { useCustomerCretateOrderProductContext } from "core-modules";
import { SHIPPING_FEE_BUYER_PAY_FOR_TYPE, SHIPPING_FEE_PAY_TYPE, SHIPPING_TYPE, datFeeShippingFor, dataDelivery, dataPeoplePaymentShipping } from "core-server";
import { cacheService } from "core-service";
import { observer } from "mobx-react";
import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { CheckBox, IconBase, ImageView } from "web-components";
import { ModalSelectWareHouseWorking } from "web-container";
import { ModalSelectShippingAddress } from "./modal-shipping-address/modal-shipping-address";
import { ListShippingPolicies } from "./step-2/list-shipping-policies";

export const OrderStep2 = observer(() => {
    const [t, i18n, ready] = useTranslation("order", { keyPrefix: 'create_order' });
    const { data, shipping_policies } = useCustomerCretateOrderProductContext();
    const shippAddressRef = useRef<any>();
    const [isOpenModal, setIsOpenModal] = useState(false);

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

    const returnChangeActionAName = () => {
        return dataDelivery.find(el => el.id === data?.shipping_type)?.name
    }

    const hanldCheckShippingPolicy = () => {
        data!.require_shipping_policy = !data?.require_shipping_policy;
        if (data?.require_shipping_policy) {
            data!.shipping_policy_selected = undefined;
        }

        if (!data!.require_shipping_policy) {
            data!.ship_vendor_id = undefined;
            data!.require_shipping = false;
            data!.shippign_vendor = undefined;
            data!.shipping_fee_pay_type = undefined;
            data!.shipping_fee_buyer_pay_type = undefined;
            data!.shipping_fee_in_separate_bill = undefined;
            data!.people_payment_shipping = undefined
        }
    }

    return <div className="w-full flex flex-col  min-h-[300px] h-full border-t border-gray-100 p-3 px-4 gap-4">
        <div className="flex flex-col gap-2">
            <div className="flex flex-col gap-2">
                <div className="flex flex-row justify-between items-center">
                    <span className="font-medium text-lmd">{t("sales_warehouse_point")}</span>
                    <button
                        onClick={() => {
                            setIsOpenModal(true)
                        }}
                        className="flex flex-row gap-2 items-center text-lmd text-blue-400">
                        <span>{t("exchange")}</span>
                    </button>
                </div>
            </div>
            {data?.location_type == "WAREHOUSE" &&
                <div className="flex flex-row bg-gray-50 px-3 py-2 rounded justify-between items-center">
                    <div className="flex flex-col">
                        <span className="text-lmd text-gray-900 font-medium">{data?.seller_location?.name}</span>
                        <span className="text-lmd text-gray-700">{data?.seller_location?.address}, {data?.seller_location?.ward?.name}, {data?.seller_location?.province?.name}, {data?.seller_location?.district?.name}</span>
                    </div>
                </div>
            }
            {data?.location_type == "POS" &&
                <div className="flex flex-row bg-gray-50 px-3 py-2 rounded justify-between items-center">
                    <div className="flex flex-col">
                        <span className="text-lmd text-gray-900 font-medium">{data?.seller_location?.name}</span>
                        <span className="text-lmd text-gray-700">{data?.seller_location?.address}, {data?.seller_location?.ward}, {data?.seller_location?.province}, {data?.seller_location?.district}</span>
                    </div>
                </div>
            }

        </div>

        <div className="flex flex-col gap-2">
            <div className="flex flex-col gap-2">
                <div className="flex flex-row justify-between items-center">
                    <span className="font-medium text-lmd">{t("pickup_point")}</span>
                    <button
                        onClick={() => {
                            shippAddressRef.current?.open()
                        }}
                        className="flex flex-row gap-2 items-center text-lmd">
                        <span>{t(returnChangeActionAName() || "")}</span>
                        <IconBase
                            icon="refresh-outline"
                            size={14}
                        />
                    </button>
                </div>
            </div>

            {(data?.address_shipping || data?.warehouse || data?.pos) ?
                <>
                    {data?.shipping_type == SHIPPING_TYPE.AT_STORE &&
                        <div className="flex flex-row bg-gray-50 px-3 py-2 rounded justify-between items-center">
                            <div className="flex flex-col">
                                <span className="text-lmd text-gray-900 font-medium">{data.pos?.name}</span>
                                <span className="text-lmd text-gray-700">{data?.pos?.address}, {data.pos?.ward}, {data.pos?.province}, {data.pos?.district}</span>
                            </div>
                        </div>
                    }
                    {data?.shipping_type == SHIPPING_TYPE.AT_WAREHOUSE &&
                        <div className="flex flex-row bg-gray-50 px-3 py-2 rounded justify-between items-center">
                            <div className="flex flex-col">
                                <span className="text-lmd text-gray-900 font-medium">{data.warehouse?.name}</span>
                                <span className="text-lmd text-gray-700">{data.warehouse?.address}, {data.warehouse?.ward?.name}, {data.warehouse?.province?.name}, {data.warehouse?.district?.name}</span>
                            </div>
                        </div>
                    }
                    {data?.shipping_type == SHIPPING_TYPE.BY_VENDOR &&
                        <div className="flex flex-row bg-gray-50 px-3 py-2 rounded justify-between items-center">
                            <div className="flex flex-col">
                                <span className="text-lmd text-gray-900 font-medium"> {data.address_shipping?.name} {data.address_shipping?.phone_number}</span>
                                <span className="text-lmd text-gray-700">{data.address_shipping?.address}, {data.address_shipping?.ward}, {data.address_shipping?.province}, {data.address_shipping?.district}</span>
                            </div>
                        </div>
                    }
                </> :
                <div className="flex flex-row">
                    <button
                        onClick={() => {
                            shippAddressRef.current?.open()
                        }}
                        className="flex flex-row gap-2 items-center text-lmd text-blue-400">
                        <span>{t("add_new_address")}</span>
                    </button>
                </div>
            }
        </div>

        {data?.shipping_type === SHIPPING_TYPE.BY_VENDOR &&
            <div className="flex flex-col gap-2">
                <div className="flex flex-col gap-2">
                    <div className="flex flex-row justify-between items-center">
                        <span className="font-medium text-lmd">{t("applied_shipping_policy")}</span>
                        <CheckBox
                            size="xs"
                            label={t("shipping_policy_applied")!}
                            onChange={() => {
                                hanldCheckShippingPolicy()

                            }}
                            checked={data?.require_shipping_policy}
                        />
                    </div>
                </div>
                {!data!.require_shipping_policy && <ListShippingPolicies />}
            </div>
        }

        {data?.shipping_type === SHIPPING_TYPE.BY_VENDOR &&
            <div className="flex flex-col gap-4">
                <div className="flex flex-col gap-2">
                    <div className="flex flex-row justify-between items-center">
                        <span className="font-medium text-lmd">{t("shipping_partner")}</span>
                        <CheckBox
                            size="xs"
                            disabled={!data.require_shipping_policy}
                            label={t("specific_shipping_request")!}
                            onChange={() => {
                                data!.require_shipping = !data?.require_shipping;
                                if (!data!.require_shipping) {
                                    data!.ship_vendor_id = undefined;
                                    data!.shippign_vendor = undefined;
                                }
                            }}
                            checked={data.require_shipping}
                        />
                    </div>
                    <div className="flex flex-row gap-3">
                        {data.require_shipping && cacheService?.listShipVendors?.map((el, index) => (
                            <div
                                key={index}
                                onClick={() => {
                                    data!.ship_vendor_id = el.id
                                    data.shippign_vendor = el
                                }}
                                className={classNames("cursor-pointer hover:shadow-md py-1 h-[65px] w-[118px] px-3 flex flex-col justify-center ", {
                                    "bg-blue-50 border border-blue-600": data!.ship_vendor_id === el.id
                                },
                                    { "bg-gray-50 border": data!.ship_vendor_id !== el.id }
                                )}
                            >
                                {el?.image_ids && el?.image_ids.length > 0 ?
                                    <ImageView id={el?.image_ids[0]} className="w-full h-[35px] object-contain" />
                                    :
                                    <img src={'/images/app/logo.png'} className="w-full h-[35px] object-contain" />
                                }
                            </div>
                        ))}
                    </div>
                    <div className="flex flex-row">
                        <span className="font-medium">{t("shipping_fee")}</span>
                        <div className="w-44 flex flex-row space-x-1 px-3">
                            <input
                                disabled={!data.require_shipping_policy}
                                onChange={(e) => onChangeShippingFee(e.target.value)}
                                value={!isNaN(data?.shipping_fee) ?
                                    currencyFormatRound(data?.shipping_fee) : ""}
                                className={`focus:outline-none bg-transparent focus:ring-2 
                    focus:ring-transparent 
                    w-full hover:none border-b text-right`}
                            />
                            <span>{CURRENCY_MONEY.VND}</span>
                        </div>
                    </div>
                </div>
                <div className="flex flex-col gap-2">
                    <span className="font-medium">{t("people_pay_shipping")}</span>
                    <div className="flex flex-row gap-4">
                        {dataPeoplePaymentShipping.map((item) =>
                            <div key={item.id}>
                                <button
                                    disabled={!data.require_shipping_policy}
                                    className="flex flex-row items-center "
                                    onClick={() => {
                                        data.people_payment_shipping = item.id
                                        data.shipping_fee_in_separate_bill = undefined
                                        data.shipping_fee_buyer_pay_type = undefined
                                    }}>
                                    <Icon path={data?.people_payment_shipping === item.id ? mdiRadioboxMarked : mdiRadioboxBlank}
                                        size={"16px"}
                                        color={data?.people_payment_shipping === item.id ? Colors.blue[700] : Colors.gray[400]}
                                        style={{ marginRight: 8 }} />
                                    <span>{t(item.name)}</span>
                                </button>

                            </div>
                        )}
                    </div>
                    {(data.people_payment_shipping === SHIPPING_FEE_PAY_TYPE.BUYER) &&
                        <>
                            <div className="px-5">
                                {datFeeShippingFor.map((obj, j) =>
                                    <button
                                        key={j}
                                        disabled={!data.require_shipping_policy}
                                        className="flex flex-row items-center "
                                        onClick={() => {
                                            data.shipping_fee_buyer_pay_type = obj.id
                                        }}>
                                        <Icon path={data?.shipping_fee_buyer_pay_type === obj.id ? mdiRadioboxMarked : mdiRadioboxBlank}
                                            size={"16px"}
                                            color={data?.shipping_fee_buyer_pay_type === obj.id ? Colors.blue[700] : Colors.gray[400]}
                                            style={{ marginRight: 8 }} />
                                        <span>{t(obj.name)}</span>
                                    </button>
                                )}
                            </div>
                            <div className="px-3">
                                {data?.shipping_fee_buyer_pay_type == SHIPPING_FEE_BUYER_PAY_FOR_TYPE.SELLER && <CheckBox
                                    size="xs"
                                    label={t("export_bill_shipping")!} onChange={() => {
                                        data!.shipping_fee_in_separate_bill = !data.shipping_fee_in_separate_bill;
                                    }}
                                    checked={data.shipping_fee_in_separate_bill}
                                />}
                            </div>

                        </>
                    }
                    {data.people_payment_shipping === SHIPPING_FEE_PAY_TYPE.BOTH &&
                        <div className="flex flex-col">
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
                                                currencyFormatRound(data?.shipping_fee_for_seller) : ""}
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
                                                currencyFormatRound(data?.shipping_fee_for_buyer) : ""}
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
                                                size={"16px"}
                                                color={data?.shipping_fee_buyer_pay_type === obj.id ? Colors.blue[700] : Colors.gray[400]}
                                                style={{ marginRight: 8 }} />
                                            <span>{t(obj.name)}</span>
                                        </button>
                                    )}
                                </div>
                            </div>
                            <div className="px-3">
                                {data?.shipping_fee_buyer_pay_type == SHIPPING_FEE_BUYER_PAY_FOR_TYPE.SELLER && <CheckBox
                                    size="xs"
                                    label={t("export_bill_shipping")!} onChange={() => {
                                        data!.shipping_fee_in_separate_bill = !data.shipping_fee_in_separate_bill;
                                    }}
                                    checked={data.shipping_fee_in_separate_bill}
                                />}
                            </div>
                        </div>
                    }
                </div>
            </div>
        }
        <div className="flex flex-col">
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

            <div className="flex flex-row items-center justify-between text-lg font-medium border-t pt-2">
                <span>{t("total")}</span>
                <span>{currencyFormatRound(data?.total_payment_price)} {CURRENCY_MONEY.VND}</span>
            </div>
        </div>
        {/* <SelectAddressModal ref={addressRef} /> */}
        <ModalSelectShippingAddress ref={shippAddressRef} />
        <ModalSelectWareHouseWorking
            onConfirm={(value, type) => {
                data!.seller_location = value as any;
                data!.location_type = type === "POS" ? "POS" : "WAREHOUSE";
            }}
            onCancel={() => setIsOpenModal(false)}
            onCloseModal={() => setIsOpenModal(false)}
            itemSelected={data!.seller_location}
            isOpenModal={isOpenModal}
        />
    </div >
})