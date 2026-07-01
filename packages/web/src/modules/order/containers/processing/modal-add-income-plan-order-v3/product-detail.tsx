import { CURRENCY_MONEY } from "core-assets";
import { currencyFormat } from "core-common";
import { useOrderPlanDetailContext } from "core-modules";
import { SHIPPING_FEE_BUYER_PAY_FOR_TYPE, SHIPPING_FEE_PAY_TYPE } from "core-server";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { ImageView } from "web-components";

interface Iprops {
}

export const ProductDetail = observer(({ }: Iprops) => {
    const [t, i18n, ready] = useTranslation("sale-order-detail");
    const { data } = useOrderPlanDetailContext()
    let totalTax = data?.OrderReferenceInComePlan!.sales_order_items?.map(x => x.tax_amount).reduce((a, b) => Number(a) + Number(b), 0);
    let totalDiscount = data?.OrderReferenceInComePlan!.sales_order_items?.map(x => x.discount).reduce((a, b) => Number(a) + Number(b), 0);

    const returnShippingFee = () => {
        if (data.OrderReferenceInComePlan?.shipping_fee_pay_type == SHIPPING_FEE_PAY_TYPE.BOTH || data.OrderReferenceInComePlan?.shipping_fee_pay_type == SHIPPING_FEE_PAY_TYPE.BUYER) {
            if (data.OrderReferenceInComePlan.shipping_fee_buyer_pay_type == SHIPPING_FEE_BUYER_PAY_FOR_TYPE.SELLER) {
                return currencyFormat(Number(data.OrderReferenceInComePlan.shipping_fee?.buyer_fee))
            } else {
                return currencyFormat(0)
            }
        } else {
            return currencyFormat(0)
        }
    }

    return (
        <div className='flex flex-col '>
            <div className="w-full h-[44px] flex flex-row flex-none items-center bg-gray-50 px-3 py-[6px]">
                <div className="w-4/12">
                    <span className="font-medium text-lmd text-black capitalize">{t("product")}</span>
                </div>
                <div className="w-8/12 flex ">
                    <div className="w-4/12 flex justify-center">
                        <span className="font-medium text-lmd text-black">{t("unit")}</span>
                    </div>
                    <div className="w-4/12 flex justify-center">
                        <span className="font-medium text-lmd text-black">{t("quantity")}</span>
                    </div>
                    <div className="w-4/12 flex justify-center">
                        <span className="font-medium text-lmd text-black">{t("price")}</span>
                    </div>
                    <div className="w-4/12 flex justify-end">
                        <span className="font-medium text-lmd text-black">{t("total")}</span>
                    </div>
                </div>
            </div>
            <div className="flex flex-col">
                {data?.OrderReferenceInComePlan!.sales_order_items && data?.OrderReferenceInComePlan!.sales_order_items?.map((item, index) =>
                    <div key={index} className=" items-center border-b flex flex-row mt-3 w-full  p-3 ">
                        <div className=" w-1/3 flex flex-row gap-x-2">
                            {item.image_ids && item.image_ids?.length > 0 ?
                                <ImageView id={item.image_ids[0]} className="object-contain w-[126px] h-[70px]" />
                                :
                                <div className="w-[126px] h-[70px] flex justify-center items-center flex-none">
                                    <img src={"/images/logo.png"} />
                                </div>
                            }
                            <div className=" flex flex-col gap-y-1">
                                <span className=" font-medium">{item.name}</span>
                                <span className=" text-lxs">{t("SKU")}: {item.sku}</span>
                                <span className=" text-lxs">{t("Barcode")}: {item.barcode}</span>
                            </div>
                        </div>
                        <div className=" w-1/6 text-center flex flex-col">
                            {item!.quantity!.map(unit => <span key={Math.random()}>{unit.counting_unit_name}</span>)}
                        </div>
                        <div className=" w-1/6 text-center flex flex-col">
                            {item!.quantity!.map(unit => <span key={Math.random()}>{unit.qty_ordered}</span>)}
                        </div>
                        <div className=" w-1/6 text-center flex flex-col">
                            {item!.quantity!.map(qty => <span key={Math.random()}>{currencyFormat(qty.price)}</span>)}
                        </div>
                        <div className=" w-1/6 text-end flex flex-col">
                            {item!.quantity!.map(qty =>
                                <span key={Math.random()}>
                                    {currencyFormat(Number(qty.price) * Number(qty.qty_ordered))} {CURRENCY_MONEY.VND}
                                </span>)}
                        </div>
                    </div>
                )}

                <div className="flex flex-col w-full p-3 space-y-2">
                    <div className="flex flex-row justify-between">
                        <div></div>
                        <div className="w-96">
                            <div className="flex flex-row items-center justify-between">
                                <span className="text-gray-700">{t("total_price_product")} ({data?.OrderReferenceInComePlan!.sales_order_items && data?.OrderReferenceInComePlan!.sales_order_items!.length} {t("product")})</span>
                                <span className="text-gray-700">{currencyFormat(data?.OrderReferenceInComePlan!.grand_total)} {CURRENCY_MONEY.VND}</span>
                            </div>
                            <div className="flex flex-row items-center justify-between">
                                <span className="text-gray-700">{t("vat")}:</span>
                                <span className="text-gray-700">{currencyFormat(totalTax)} {CURRENCY_MONEY.VND}</span>
                            </div>
                            <div className="flex flex-row items-center justify-between">
                                <span className="text-gray-700">{t("fee_delivery")}:</span>
                                <span className="text-gray-700">{returnShippingFee()} {CURRENCY_MONEY.VND}</span>
                            </div>
                            <div className="flex flex-row items-center justify-between">
                                <span className="text-gray-700">{t("discount_product")}:</span>
                                <span className="text-gray-700">{currencyFormat(totalDiscount || 0)} {CURRENCY_MONEY.VND}</span>
                            </div>
                            <div className="flex flex-row items-center justify-between">
                                <span className="text-gray-700">{t("discount_order")}:</span>
                                <span className="text-gray-700">{data?.OrderReferenceInComePlan!.discount_amount && data?.OrderReferenceInComePlan!.discount_amount > 0 ? `${currencyFormat(data?.OrderReferenceInComePlan!.discount_amount)}` : 0} {CURRENCY_MONEY.VND}</span>
                            </div>
                            <div className="flex flex-row items-center justify-between font-medium">
                                <span>{t("total_amount")}:</span>
                                <span>{currencyFormat(Number(data?.OrderReferenceInComePlan!.value_total!)
                                )} {CURRENCY_MONEY.VND}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
})
