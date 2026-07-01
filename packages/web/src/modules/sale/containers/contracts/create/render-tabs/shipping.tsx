import { mdiRadioboxBlank, mdiRadioboxMarked } from "@mdi/js";
import Icon from "@mdi/react";
import { CURRENCY_MONEY } from "core-assets";
import { currencyFormat, currencyFormatToInt } from "core-common";
import { IS_SELLER_TRANSFER, TypeAddress } from "core-model";
import { useCreateContractssContext } from "core-modules";
import { dataPeoplePaymentShipping, datFeeShippingFor, SHIPPING_FEE_BUYER_PAY_FOR_TYPE, SHIPPING_FEE_PAY_TYPE } from "core-server";
import { observer } from "mobx-react";
import { useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { CheckBox, IconBase, RadioGroup } from "web-components";
import { ListShippingPartner } from "./shipping-container/list-shipping-partner.";
import { SelectAddressModal } from "./shipping-container/select-address-modal/select-address-modal";

export const ShippingTab = observer(() => {
    const { data } = useCreateContractssContext()
    const shippingAddressRef = useRef<any>()
    const [tContract, i18n, ready] = useTranslation('contracts');
    const [t] = useTranslation("order", { keyPrefix: 'create_order' });

    const dataOption = [
        {
            value: IS_SELLER_TRANSFER.YES,
            label: t("yes")
        },
        {
            value: IS_SELLER_TRANSFER.NO,
            label: t("no")
        },
    ]

    useEffect(() => {
        data!.shipping_fee_for_buyer = 0;
        data!.shipping_fee_for_seller = 0;
        if (data?.shipping_fee_pay_type === SHIPPING_FEE_PAY_TYPE.BOTH) {
            let temp = data.shipping_fee / 100;
            data.shipping_fee_for_buyer = Math.round(temp / 2) * 100;
            data.shipping_fee_for_seller = data.shipping_fee - data.shipping_fee_for_buyer;
        }

    }, [data?.shipping_fee_pay_type, data?.shipping_fee,])

    useEffect(() => {
        if (data?.shipping_fee_pay_type === SHIPPING_FEE_PAY_TYPE.BUYER && data.shipping_fee_buyer_pay_type === SHIPPING_FEE_BUYER_PAY_FOR_TYPE.SELLER) {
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

    return (
        <div className="w-full flex flex-col py-4 px-3 space-y-4">
            <div className="flex items-center flex-row space-x-2">
                <span className="font-medium">{tContract('is_seller_trnasfer')}:</span>
                <RadioGroup
                    primary
                    value={data.is_seller_transfer}
                    onChange={(values) => data.is_seller_transfer = values}
                    data={dataOption}
                />
            </div>
            {data.is_seller_transfer == IS_SELLER_TRANSFER.YES && <ListShippingPartner />}
            {data.is_seller_transfer == IS_SELLER_TRANSFER.YES &&
                <div className="flex flex-col gap-2">
                    <span className="font-medium">{t("people_pay_shipping")}</span>
                    <div className="flex flex-row gap-4">
                        {dataPeoplePaymentShipping.map((item) =>
                            <div key={item.id}>
                                <button
                                    className="flex flex-row items-center "
                                    onClick={() => {
                                        data.shipping_fee_pay_type = item.id
                                        data.shipping_fee_in_separate_bill = undefined
                                        data.shipping_fee_buyer_pay_type = undefined
                                    }}>
                                    <Icon path={data?.shipping_fee_pay_type === item.id ? mdiRadioboxMarked : mdiRadioboxBlank}
                                        size={"16px"}
                                        color={data?.shipping_fee_pay_type === item.id ? Colors.blue[700] : Colors.gray[400]}
                                        style={{ marginRight: 8 }} />
                                    <span>{t(item.name)}</span>
                                </button>
                            </div>
                        )}
                    </div>
                    {(data.shipping_fee_pay_type === SHIPPING_FEE_PAY_TYPE.BUYER) &&
                        <>
                            <div className="px-5">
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
                    {data.shipping_fee_pay_type === SHIPPING_FEE_PAY_TYPE.BOTH &&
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
            }

            {data.is_seller_transfer == IS_SELLER_TRANSFER.YES &&
                <div className="flex flex-col space-y-2">
                    <span className="font-medium">{t('shipping_address')}:</span>
                    <div className="flex flex-col space-y-1">
                        {data.shipping_address ?
                            <div className="flex flex-row bg-gray-50 p-3">
                                <div
                                    className="w-full flex flex-col  ">
                                    <span className="font-medium mb-1">{data.shipping_address.phone_number} - {data.shipping_address.name}</span>
                                    <span>{data.shipping_address.address}</span>
                                    <span>{data.shipping_address.ward}, {data.shipping_address.district}, {data.shipping_address.province}</span>
                                    <div className="mt-1">
                                        <button className="flex flex-row space-x-2 border py-1 px-2 rounded-lg bg-white items-center">
                                            <IconBase icon="company-outline" size={14} color={Colors.gray[500]} />
                                            <span className="text-gray-500">{data.shipping_address.type == TypeAddress.HOME ? t("home") : t("office")}</span>
                                        </button>
                                    </div>
                                </div>
                                <div className="flex-none items-center flex">
                                    <button
                                        className="text-blue-300"
                                        onClick={() => shippingAddressRef.current.open()}
                                    >{t("change")}</button>
                                </div>
                            </div>
                            :
                            <div
                                onClick={() => shippingAddressRef.current.open()}
                                className="w-full h-[62px] border-2 border-blue-600 border-dashed flex items-center justify-center cursor-pointer">
                                <span className="text-blue-600">{t("select_shipping_address")}</span>
                            </div>
                        }
                    </div>
                </div>
            }
            <SelectAddressModal ref={shippingAddressRef} />
        </div>
    )
})