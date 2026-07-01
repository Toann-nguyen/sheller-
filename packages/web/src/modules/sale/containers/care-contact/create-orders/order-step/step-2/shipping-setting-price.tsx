import { mdiRadioboxBlank, mdiRadioboxMarked } from "@mdi/js";
import { Icon } from "@mdi/react";
import { CURRENCY_MONEY } from "core-assets";
import { currencyFormat, currencyFormatRound, currencyFormatToInt } from "core-common";
import { useCretateOrderProductContext } from "core-modules";
import { dataPeoplePaymentShipping, datFeeShippingFor, SHIPPING_FEE_BUYER_PAY_FOR_TYPE, SHIPPING_FEE_PAY_TYPE } from "core-server";
import { observer } from "mobx-react";
import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { CheckBox } from "web-components";

export const ShippingSettingPrice = observer(() => {
    const [t, i18n, ready] = useTranslation("order", { keyPrefix: 'create_order' });
    const { data } = useCretateOrderProductContext();

    const onChangeShippingFee = (value) => {
        let newValue = value.length === 0 ? 0 : value;
        data!.shipping_fee = Number(currencyFormatToInt(newValue));
    }

    useEffect(() => {
        data!.shipping_fee_for_buyer = 0;
        data!.shipping_fee_for_seller = 0;

        if (data?.shipping_fee_pay_type === SHIPPING_FEE_PAY_TYPE.BOTH) {
            let temp = data.shipping_fee / 100;
            data.shipping_fee_for_buyer = Math.round(temp / 2) * 100;
            data.shipping_fee_for_seller = data.shipping_fee - data.shipping_fee_for_buyer;
        }
        if (data?.shipping_fee_pay_type === SHIPPING_FEE_PAY_TYPE.SELLER) {
            data.shipping_fee_for_seller = data.shipping_fee;
        }
        if (data?.shipping_fee_pay_type === SHIPPING_FEE_PAY_TYPE.BUYER) {
            data.shipping_fee_for_buyer = data.shipping_fee;
        }

    }, [data?.shipping_fee_pay_type, data?.shipping_fee])

    useEffect(() => {
        if (data?.shipping_fee_pay_type === SHIPPING_FEE_PAY_TYPE.BUYER && data.shipping_fee_buyer_pay_type === SHIPPING_FEE_BUYER_PAY_FOR_TYPE.SELLER) {
            data.shipping_fee_for_buyer = data.shipping_fee;
        }
    }, [data?.shipping_fee_buyer_pay_type])

    useEffect(() => {
        if (!data?.shipping_fee) return;
        // if (data?.shipping_fee_for_seller == data.shipping_fee) return
        if (data?.shipping_fee_for_seller > data.shipping_fee) {
            data!.shipping_fee_for_seller = data.shipping_fee;
        }
        if (data?.shipping_fee_for_seller) {
            data!.shipping_fee_for_buyer = data.shipping_fee - data?.shipping_fee_for_seller;
        } else {
            data!.shipping_fee_for_buyer = data.shipping_fee;
        }
    }, [data?.shipping_fee_for_seller])

    useEffect(() => {
        if (!data?.shipping_fee) return;
        // if (data?.shipping_fee_for_buyer == data.shipping_fee) return
        if (data?.shipping_fee_for_buyer > data.shipping_fee) {
            data!.shipping_fee_for_buyer = data.shipping_fee;
        }
        if (data?.shipping_fee_for_buyer) {
            data!.shipping_fee_for_seller = data.shipping_fee - data?.shipping_fee_for_buyer;
        } else {
            data!.shipping_fee_for_seller = data.shipping_fee;
        }
    }, [data?.shipping_fee_for_buyer])

    const validateDisableInput = () => {
        let disable = false;
        if (!data?.shipping_fee || data?.shipping_fee === 0) {
            disable = true;
        }
        return disable;
    }

    return <div className="flex flex-col gap-y-2">
        <div className="flex flex-row px-3">
            <span className="font-medium">{t("shipping_fee")}</span>
            <div className="w-44 flex flex-row space-x-1 px-3">
                <input
                    disabled={data?.require_shipping_policy}
                    onChange={(e) => onChangeShippingFee(e.target.value)}
                    value={!isNaN(data?.shipping_fee || 0) ?
                        currencyFormatRound(data?.shipping_fee) : ""}
                    className={`focus:outline-none bg-transparent focus:ring-2 focus:ring-transparent w-full hover:none border-b text-right`}
                />
                <span>{CURRENCY_MONEY.VND}</span>
            </div>
        </div>
        <div className="flex flex-col gap-2 p-3">
            <span className="font-medium">{t("people_pay_shipping")}</span>
            <div className="flex flex-row gap-4">
                {dataPeoplePaymentShipping.map((item) =>
                    <div key={item.id}>
                        <button
                            disabled={data?.require_shipping_policy}
                            className="flex flex-row items-center "
                            onClick={() => {
                                data!.shipping_fee_pay_type = item.id
                                data!.shipping_fee_in_separate_bill = undefined
                                data!.shipping_fee_buyer_pay_type = undefined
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
            {(data?.shipping_fee_pay_type === SHIPPING_FEE_PAY_TYPE.BUYER) &&
                <>
                    <div className="px-5">
                        {datFeeShippingFor.map((obj, j) =>
                            <button
                                key={j}
                                disabled={data?.require_shipping_policy}
                                className="flex flex-row items-center"
                                onClick={() => {
                                    data.shipping_fee_buyer_pay_type = obj.id
                                }}>
                                <div>
                                    <Icon
                                        path={data?.shipping_fee_buyer_pay_type === obj.id ? mdiRadioboxMarked : mdiRadioboxBlank}
                                        size={"16px"}
                                        color={data?.shipping_fee_buyer_pay_type === obj.id ? Colors.blue[700] : Colors.gray[400]}
                                        style={{ marginRight: 8 }} />
                                </div>
                                <span className="text-left">{t(obj.name)}</span>
                            </button>
                        )}
                    </div>
                    <div className="px-3">
                        {data?.shipping_fee_buyer_pay_type == SHIPPING_FEE_BUYER_PAY_FOR_TYPE.SELLER &&
                            <CheckBox
                                disabled={data?.require_shipping_policy}
                                size="xs"
                                label={t("export_bill_shipping")!} onChange={() => {
                                    data!.shipping_fee_in_separate_bill = !data.shipping_fee_in_separate_bill;
                                }}
                                checked={data.shipping_fee_in_separate_bill}
                            />}
                    </div>

                </>
            }
            {data?.shipping_fee_pay_type === SHIPPING_FEE_PAY_TYPE.BOTH &&
                <div className="flex flex-col">
                    <div className="px-5 space-y-1">
                        <div className="flex flex-row">
                            <span>{t("seller")}</span>
                            <div className="w-44 flex flex-row space-x-1 px-3">
                                <input
                                    disabled={validateDisableInput()}
                                    onChange={(e) => {
                                        let value = e.target.value;
                                        // preventInput(value)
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
                                    disabled={validateDisableInput()}
                                    onChange={(e) => {
                                        let value = e.target.value;
                                        // preventInput(value)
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
                                    <div>
                                        <Icon path={data?.shipping_fee_buyer_pay_type === obj.id ? mdiRadioboxMarked : mdiRadioboxBlank}
                                            size={"16px"}
                                            color={data?.shipping_fee_buyer_pay_type === obj.id ? Colors.blue[700] : Colors.gray[400]}
                                            style={{ marginRight: 8 }} />
                                    </div>
                                    <span className="text-left">{t(obj.name)}</span>
                                </button>
                            )}
                        </div>
                    </div>
                    <div className="px-3">
                        {data?.shipping_fee_buyer_pay_type == SHIPPING_FEE_BUYER_PAY_FOR_TYPE.SELLER &&
                            <CheckBox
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
});