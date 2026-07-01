import classNames from "classnames";
import { CURRENCY_MONEY } from "core-assets";
import { currencyFormat } from "core-common";
import { ExportOrderExtends } from "core-server";
import { observer } from "mobx-react";
import moment from "moment";
import Barcode from "react-barcode";
import { useTranslation } from "react-i18next";
import { ImageView } from "web-components";

interface IProps {
    index: number;
    item: ExportOrderExtends;
}

export const ItemOrderExportDone = observer(({ index, item }: IProps) => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });
    return (
        <div className={classNames('w-full flex flex-col border-b', { "mt-1": index == 0 })}>
            <div className="flex-none flex flex-col px-3 py-2 w-full border-b bg-gray-50">
                <span className="font-medium">#{item.code}</span>
                <span className="text-gray-700 text-xs">{t("created_at_order")}: {moment(item.created_at).format('HH:mm DD/MM/YYYY')}</span>
            </div>
            <div className="flex flex-col">
                <div className="w-full">
                    {item.sales_order_items?.map((obj, i) =>
                        <div key={i} className={classNames("flex flex-row w-full px-3 py-2 space-x-2", { "border-b": i != item.sales_order_items!.length - 1 })}>
                            <div className="flex flex-row flex-[2] space-x-2">
                                <div className="flex-1 flex flex-row space-x-2">
                                    {obj.image_ids && obj.image_ids?.length > 0 ?
                                        <ImageView id={obj.image_ids[0]} className="w-16 h-9" />
                                        :
                                        <div className="w-16 h-9 flex justify-center items-center">
                                            <img src={"/images/logo.png"} />
                                        </div>
                                    }
                                    <div className="flex flex-col flex-1">
                                        <span className="font-medium">{obj.name}</span>
                                        <span className="text-xs text-gray-700">SKU: {obj.sku}</span>
                                    </div>
                                </div>
                                <Barcode value={obj?.barcode || ""} width={0.8} height={28} fontSize={10} displayValue={true} margin={0} />

                            </div>
                            <div className="flex-[3] flex flex-col border-l border-dashed">
                                <div className="w-full flex flex-row border-b border-dashed">
                                    <div className="flex flex-col w-32 px-3 border-r border-dashed pb-1">
                                        <span className="text-gray-500">{t("need_export")}</span>
                                        {obj.quantity?.map((el, index) => (
                                            <span key={index} className="font-medium">{el.qty_ordered} {el.counting_unit_name}</span>
                                        ))}
                                    </div>
                                    <div className="flex flex-row w-full">
                                        <div className="flex flex-col px-3 flex-1">
                                            <span className="text-gray-500">{t("check_real")}</span>
                                            {obj.real_qty_export?.map((el, index) => (
                                                <span key={index} className="font-medium">{el.quantity} {el.unit?.name}</span>
                                            ))}
                                        </div>
                                        <div className="flex flex-col flex-[2] justify-center">
                                            <span>{obj.quality_export}</span>
                                        </div>
                                    </div>
                                </div>
                                <div>
                                    <div className="flex flex-row justify-end pt-1">
                                        <div className="w-[300px] flex flex-col">
                                            <div className="flex flex-row w-[300px] justify-between">
                                                <span>{t("total_price")} ({CURRENCY_MONEY.VND})</span>
                                                <span> {currencyFormat(obj.totalRealAmount)}</span>
                                            </div>
                                            {obj.taxes?.map((tax, j) =>
                                                <div key={j} className="flex flex-row w-[300px] justify-between">
                                                    <span>{tax.name} ({tax.rate}%)</span>
                                                    <span>{currencyFormat(obj.totalRealAmount && obj.totalRealAmount * tax.rate! / 100)}</span>
                                                </div>
                                            )}
                                            <div className="flex flex-row w-[300px] justify-between">
                                                <span>{t("discount_amount")} ({CURRENCY_MONEY.VND})</span>
                                                <span>{obj.discount && obj.discount > 0 ? -currencyFormat(obj.discount || 0) : currencyFormat(obj.discount || 0)}</span>
                                            </div>
                                            <div className="flex flex-row w-[300px] justify-between mt-1">
                                                <span className="font-medium">{t("sum")} ({CURRENCY_MONEY.VND})</span>
                                                <span className="font-medium">{currencyFormat(obj.totalRealProductPayment)}</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
                <div className="border-t flex flex-col items-end p-3">
                    <div className="flex flex-row w-[300px] justify-between">
                        <span className="w-[150px]">{t('Total_product_price')} ({CURRENCY_MONEY.VND})</span>
                        <span>{currencyFormat(item.totaReallSaleItemPrice)}</span>
                    </div>
                    <div className="flex flex-row w-[300px] justify-between">
                        <span className="w-[150px]">{t('order_discount_amount')} ({CURRENCY_MONEY.VND})</span>
                        <span>{currencyFormat(item.discount_amount)}</span>
                    </div>
                    <div className="flex flex-row w-[300px] justify-between font-medium">
                        <span className="w-[150px] font-medium">{t('total_payment')} ({CURRENCY_MONEY.VND})</span>
                        <span>{currencyFormat(item.realMoneyAfterDeduction)}</span>
                    </div>
                </div>
            </div>

        </div>
    );
})
