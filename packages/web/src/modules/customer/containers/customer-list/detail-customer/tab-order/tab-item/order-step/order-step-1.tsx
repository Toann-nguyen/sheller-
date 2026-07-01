import { CURRENCY_MONEY } from "core-assets";
import { currencyFormat, currencyFormatRound, currencyFormatToInt } from "core-common";
import { useCustomerCretateOrderProductContext } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { ProductInCreateOrder } from "../../create-order/products-in-create-order";

export const OrderStep1 = observer(() => {
    const [t, i18n, ready] = useTranslation("order", { keyPrefix: 'create_order' });
    const { data } = useCustomerCretateOrderProductContext();
    const onChangeDiscount = (value) => {
        let newValue = value.length === 0 ? 0 : value;
        if (currencyFormatToInt(newValue) > Number(data!.total_amount) + Number(data!.totalTax)) {
            data!.discount = data!.total_amount + data!.totalTax;
        } else {
            data!.discount = currencyFormatToInt(newValue)
        }
    }

    return <div className="w-full min-h-[300px] h-full border-t">
        <ProductInCreateOrder />
        <div className="border-t border-b px-3 py-2 text-gray-700 flex flex-row items-center justify-between">
            <span>{t("discount_order")}</span>
            <div className="flex flex-row space-x-1">
                <input
                    placeholder={t('placeholder_enter_discount')!}
                    onChange={(e) => onChangeDiscount(e.target.value)}
                    value={data?.discount && !isNaN(data?.discount) && String(data?.discount) !== "0" ?
                        currencyFormat(data?.discount) : ""}
                    className={`focus:outline-none bg-transparent focus:ring-2 
                    focus:ring-transparent 
                    w-full hover:none border-b text-right`}
                />
                <span>{CURRENCY_MONEY.VND}</span>
            </div>
        </div>
        <div className="pt-6 px-3 pb-3">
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
            <div className="flex flex-row items-center justify-between pb-2">
                <span>{t("discount")}</span>
                <span>{currencyFormatRound(data?.total_discount)} {CURRENCY_MONEY.VND}</span>
            </div>
            <div className="flex flex-row items-center justify-between text-lg font-medium border-t pt-2">
                <span>{t("total")}</span>
                <span>{currencyFormatRound(data?.total_payment_price)} {CURRENCY_MONEY.VND}</span>
            </div>
        </div>
    </div>
})