import { CURRENCY_MONEY } from "core-assets";
import { currencyFormatRound, currencyFormatToInt } from "core-common";
import { useCretateOrderProductContext } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { ProductInCreateOrder } from "src/modules/sale/components/create-order/products-in-create-order";
import { InformationOrder } from "./step-1/information-order";

export const OrderStep1 = observer(() => {
    const [t, i18n, ready] = useTranslation("order", { keyPrefix: 'create_order' });
    const { data } = useCretateOrderProductContext();
    const onChangeDiscount = (value) => {
        let newValue = value.length === 0 ? 0 : value;
        if (currencyFormatToInt(newValue) > Number(data!.total_amount) + Number(data!.totalTax)) {
            data!.discount = data!.total_amount + data!.totalTax;
        } else {
            data!.discount = currencyFormatToInt(newValue)
        }
    }

    return <div className="w-full min-h-[300px] h-full border-t">
        <InformationOrder />
        <ProductInCreateOrder />
        <div className="border-t border-b py-2 text-gray-700 flex flex-row items-center justify-between">
            <div className="w-1/2" />
            <div className="w-1/2 flex flex-row justify-between items-center">
                <span>{t("discount_order")}</span>
                <div className="flex flex-row space-x-1">
                    <input
                        placeholder={t('placeholder_enter_discount')!}
                        onChange={(e) => onChangeDiscount(e.target.value)}
                        value={data?.discount && !isNaN(data?.discount) && String(data?.discount) !== "0" ?
                            currencyFormatRound(data?.discount) : ""}
                        className={`focus:outline-none bg-transparent focus:ring-2 
                    focus:ring-transparent 
                    w-full hover:none border-b text-right`}
                    />
                    <div className="flex flex-row">
                        <span>{CURRENCY_MONEY.VND}</span>
                        <div className="w-10 flex-none" />
                    </div>
                </div>
            </div>
        </div>
        <div className="py-3 flex flex-row">
            <div className="w-1/2">
            </div>
            <div className="w-1/2">
                <div className="flex flex-row items-center justify-between">
                    <span className="text-lg font-medium">{t("detail")}</span>
                </div>
                <div className="flex flex-row items-center justify-between">
                    <span>{t("total_amount_product")} </span>
                    <div className="flex flex-row">
                        <span>{currencyFormatRound(data?.total_price)} {CURRENCY_MONEY.VND}</span>
                        <div className="w-10 flex-none" />
                    </div>
                </div>
                <div className="flex flex-row items-center justify-between">
                    <span>{t("tax_fee")}</span>
                    <div className="flex flex-row">
                        <span>{currencyFormatRound(data?.totalTax)} {CURRENCY_MONEY.VND}</span>
                        <div className="w-10 flex-none" />
                    </div>
                </div>
                <div className="flex flex-row items-center justify-between pb-2">
                    <span>{t("discount")}</span>
                    <div className="flex flex-row">
                        <span>{currencyFormatRound(data?.total_discount)} {CURRENCY_MONEY.VND}</span>
                        <div className="w-10 flex-none" />
                    </div>
                </div>
                <div className="flex flex-row items-center justify-between text-[20px] font-medium border-t pt-2">
                    <span>{t("total")}</span>
                    <div className="flex flex-row">
                        <span className="font-medium  text-red-300">{currencyFormatRound(data?.total_payment_price)} {CURRENCY_MONEY.VND}</span>
                        <div className="w-10 flex-none" />
                    </div>
                </div>
            </div>
        </div>
    </div>
})