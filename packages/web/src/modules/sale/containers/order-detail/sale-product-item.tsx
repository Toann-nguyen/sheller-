import { CURRENCY_MONEY } from "core-assets";
import { currencyFormat } from "core-common";
import { useSaleOrderDetailContext } from "core-modules";
import { useTranslation } from "react-i18next";
import { ImageView } from "web-components";

interface IProps {
}

export const SaleProductItem = ({ }: IProps) => {
    const [t] = useTranslation("sale-order-detail")
    const { detail } = useSaleOrderDetailContext();
    let totalTax = detail?.sales_order_items?.map(x => x.tax_amount).reduce((a, b) => Number(a) + Number(b), 0);
    return <div className="flex flex-col w-full p-3 space-y-2">
        <span className="font-medium">{t('products')} </span>
        <div className="flex flex-col">
            {detail?.sales_order_items?.map((item, index) =>
                <div key={index} className="flex flex-row  border-dashed border-b pb-2 justify-between items-center">
                    <div className="flex flex-row space-x-2 w-1/2">
                        {item.image_ids && item.image_ids?.length > 0 ?
                            <ImageView id={item.image_ids[0]} className="w-16 h-9 flex-none" />
                            :
                            <div className="w-16 h-9 flex justify-center items-center flex-none">
                                <img src={"/images/logo.png"} />
                            </div>
                        }
                        <div className="flex flex-col">
                            <span className="font-medium">{item.name}</span>
                            <span className="text-xs text-gray-700">SKU: {item.sku}</span>
                        </div>
                    </div>
                    <div className="flex flex-col items-end w-1/2">
                        <div className="flex flex-col items-end">
                            {item.quantity?.map((qty, i) =>
                                <div key={i} className="flex flex-row">
                                    <span className=" text-gray-700 w-[200px] text-left">{currencyFormat(qty.price)} {CURRENCY_MONEY.VND}</span>
                                    <span className=" text-gray-700 w-[200px]">{t("quantity")}: {qty.qty_ordered} {qty.counting_unit_name}</span>
                                    <span className="font-medium w-[200px] text-end">{currencyFormat(Number(qty.price) * Number(qty.qty_ordered))} {CURRENCY_MONEY.VND}</span>
                                </div>
                            )}
                        </div>
                        {item.tax_amount && item.tax_amount > 0 &&
                            <div className="flex flex-row">
                                <span className="text-gray-700 w-[200px]">{t("fee_tax")}:</span>
                                <span className=" text-gray-700 w-[200px] text-end">{currencyFormat(item.tax_amount)} {CURRENCY_MONEY.VND}</span>
                            </div>
                        }
                        {item.discount && item.discount > 0 &&
                            <div className="flex flex-row">
                                <span className="text-gray-700 w-[200px]">{t("discount")}:</span>
                                <span className=" text-gray-700 w-[200px] text-end">{currencyFormat(item.discount)} {CURRENCY_MONEY.VND}</span>
                            </div>
                        }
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
                    <span className="text-gray-700">{currencyFormat(totalTax)} {CURRENCY_MONEY.VND}</span>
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