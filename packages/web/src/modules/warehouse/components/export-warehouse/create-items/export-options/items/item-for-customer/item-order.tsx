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

export const ItemOrderExport = observer(({ index, item }: IProps) => {

    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });
    return (
        <div className={classNames('w-full flex flex-col border-b', { "mt-1": index == 0 })}>
            <div className="flex-none flex flex-col py-2 w-full border-b bg-gray-50 px-3">
                <span className="font-medium">#{item.code}</span>
                <span className="text-gray-700 text-xs">{t("created_at_order")}: {moment(item.created_at).format('HH:mm DD/MM/YYYY')}</span>
            </div>
            <div className="flex flex-row">
                <div className="w-full flex flex-col space-y-1">
                    {item.sales_order_items?.map((obj, i) =>
                        <div key={i} className={classNames("flex flex-col w-full py-2 px-3 space-y-1",
                            { "border-b": i != item.sales_order_items!.length - 1 }
                        )}>
                            <div className="w-full flex  flex-row items-start">
                                <div className="flex flex-1 flex-row space-x-2 w-full items-center" >
                                    {obj.image_ids && obj.image_ids?.length > 0 ?
                                        <ImageView id={obj.image_ids[0]} className="w-16 h-9" />
                                        :
                                        <div className="w-16 h-9 flex justify-center items-center">
                                            <img src={"/images/logo.png"} />
                                        </div>
                                    }
                                    <div className="flex flex-col w-5/12">
                                        <span className="font-medium">{obj.name}</span>
                                        <span className="text-xs text-gray-700">SKU: {obj.sku}</span>
                                    </div>
                                </div>
                                <div className="flex-[0.5]">
                                    <Barcode value={obj?.barcode || ""} width={0.8} height={28} fontSize={10} displayValue={true} margin={0} />
                                </div>
                                <div className="flex flex-col flex-1">
                                    {obj.quantity?.map((el, index) => (
                                        <div key={index} className="w-full flex flex-row justify-between">
                                            <div className=" flex-1 flex flex-row space-x-1">
                                                <span>{el.qty_ordered}</span>
                                                <span>{el.counting_unit_name}</span>
                                            </div>
                                            <div className=" flex-1 text-right">
                                                <span>{currencyFormat(el.real_price)}</span>
                                            </div>
                                            <div className=" flex-1  text-right">
                                                <span>{currencyFormat(el.real_price! * el.qty_ordered!)}</span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                            <div className="flex flex-row justify-end">
                                <div className="w-[300px] flex flex-col">
                                    {obj.taxes?.map((tax, j) =>
                                        <div key={j} className="flex flex-row w-[300px] justify-between">
                                            <span>{tax.name} ({tax.rate}%)</span>
                                            <span>{currencyFormat(obj.totalExpectAmount && obj.totalExpectAmount * tax.rate / 100)}</span>
                                        </div>
                                    )}
                                    <div className="flex flex-row w-[300px] justify-between">
                                        <span>{t("discount_amount")} ({CURRENCY_MONEY.VND})</span>
                                        <span>{obj.discount && obj.discount > 0 ? -currencyFormat(obj.discount || 0) : currencyFormat(obj.discount || 0)}</span>
                                    </div>
                                    <div className="flex flex-row w-[300px] justify-between mt-1">
                                        <span className="font-medium">{t("sum")} ({CURRENCY_MONEY.VND})</span>
                                        <span className="font-medium">{currencyFormat(obj.totalExpectProductPayment)}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
            <div className="border-t border-dashed flex flex-col items-end p-3">
                <div className="flex flex-row w-[300px] justify-between">
                    <span className="w-[150px]">{t('Total_product_price')} ({CURRENCY_MONEY.VND})</span>
                    <span>{currencyFormat(item.totalExpectSaleItemPrice)}</span>
                </div>
                <div className="flex flex-row w-[300px] justify-between">
                    <span className="w-[150px]">{t('order_discount_amount')} ({CURRENCY_MONEY.VND})</span>
                    <span>{currencyFormat(item.discount_amount)}</span>
                </div>
                <div className="flex flex-row w-[300px] justify-between font-medium">
                    <span className="w-[150px] font-medium">{t('total_payment')} ({CURRENCY_MONEY.VND})</span>
                    <span>{currencyFormat(item.expectMoneyAfterDeduction)}</span>
                </div>
            </div>
        </div>
    );
})
