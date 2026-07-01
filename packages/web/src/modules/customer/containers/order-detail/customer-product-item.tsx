import { CURRENCY_MONEY } from "core-assets";
import { currencyFormat } from "core-common";
import { useCustomerOrderDetailContext } from "core-modules";
import { useTranslation } from "react-i18next";

interface IProps {
}

export const CustomerProductItem = ({ }: IProps) => {
    const [t] = useTranslation("sale-order-detail")
    const { detail } = useCustomerOrderDetailContext();

    return <div className="flex flex-col w-full p-3 space-y-2">
        <span className="font-medium">{t('products')} </span>
        <div className="flex flex-col">
            {detail?.sales_order_items?.map((item, index) =>
                <div key={index} className="flex flex-row  border-dashed border-b pb-2 justify-between items-center">
                    <div className="flex flex-row space-x-2">
                        <img src={item.cover} className="w-[54px] h-[54px] rounded" />
                        <div className="flex flex-col">
                            <span className="font-medium">{item.name}</span>
                            <span className="text-xs text-gray-700">SKU: {item.sku}</span>
                            <div className="flex flex-row space-x-4">
                                <span className="text-xs text-gray-700">{currencyFormat(item.price)} {CURRENCY_MONEY.VND}</span>
                                <span className="text-xs text-gray-700">{t("quantity")}: {item.qty_ordered}</span>
                            </div>
                        </div>
                    </div>
                    <div className="">
                        <span className="font-medium">{currencyFormat(Number(item.price) * Number(item.qty_ordered))} {CURRENCY_MONEY.VND}</span>
                    </div>
                </div>
            )}
        </div>
        <div className="flex flex-row justify-between">
            <div></div>
            <div className="w-80">
                <div className="flex flex-row items-center justify-between">
                    <span className="text-gray-700">{t("total_price_product")}:</span>
                    <span className="text-gray-700">{currencyFormat(detail?.grand_total)} {CURRENCY_MONEY.VND}</span>
                </div>
                <div className="flex flex-row items-center justify-between">
                    <span className="text-gray-700">{t("fee_tax")}:</span>
                    <span className="text-gray-700">{currencyFormat(detail?.tax_total)} {CURRENCY_MONEY.VND}</span>
                </div>
                <div className="flex flex-row items-center justify-between">
                    <span className="text-gray-700">{t("shipping_fee")}:</span>
                    <span className="text-gray-700">0 {CURRENCY_MONEY.VND}</span>
                </div>
                <div className="flex flex-row items-center justify-between">
                    <span className="text-gray-700">{t("discount")}:</span>
                    <span className="text-gray-700">{detail?.discount_amount && detail?.discount_amount > 0 ? `${currencyFormat(detail.discount_amount)}` : 0} {CURRENCY_MONEY.VND}</span>
                </div>
                <div className="flex flex-row items-center justify-between font-medium">
                    <span>{t("total_amount")}:</span>
                    <span>{currencyFormat(detail?.value_total)} {CURRENCY_MONEY.VND}</span>
                </div>
            </div>
        </div>
    </div>
}