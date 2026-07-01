import { CURRENCY_MONEY } from "core-assets";
import { currencyFormat, currencyFormatToInt } from "core-common";
import { ProductOrderModel } from "core-model";
import { useCustomerCretateOrderProductContext } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { ImageView } from "web-components";

export const ProductInCreateOrder = observer(() => {
    const [t, i18n, ready] = useTranslation("order", { keyPrefix: 'create_order' });
    const { products } = useCustomerCretateOrderProductContext();

    return <div className="flex flex-col">
        {products.map((item, index) =>
            <ItemProduct key={index} item={item} />
        )}
    </div>
})

interface IItemProduct {
    item: ProductOrderModel;
}
const ItemProduct = observer(({ item }: IItemProduct) => {
    const [t, i18n, ready] = useTranslation("order", { keyPrefix: 'create_order' });
    const { caculatorDiscount } = useCustomerCretateOrderProductContext();
    let typeString = "";
    if (item.product?.children && item.product?.children.length > 0) {
        item.config?.configurable_attribute?.forEach((obj, index) => {
            typeString += item.product?.configurable_attributes![index].values![obj];
            if (index !== item.config!.configurable_attribute!.length - 1) {
                typeString += ", ";
            }
        });
    }

    let totalPrice = 0;
    let totalQuantity = 0;

    item.config?.quantity?.forEach((temp) => {
        totalPrice += temp.price! * temp.quantity!;
        totalQuantity += temp.quantity!;
    })
    let totalTax = item.product!.taxes!.map(x => x.rate! * totalPrice).reduce((partialSum, a) => partialSum + a, 0);


    const onChangeDiscount = (value) => {
        let newValue = value.length === 0 ? 0 : value;
        let lastPrice = totalPrice;
        if (currencyFormatToInt(newValue) > Number(lastPrice) + totalTax) {
            item.config!.discount = lastPrice + totalTax;
        } else
            item.config!.discount = currencyFormatToInt(newValue)
        caculatorDiscount()
    }

    let itemChild = item.product?.children?.find(x => x.sku === item.config?.sku)
    return <div className="px-3 pt-2">
        <div className="flex flex-row border-dashed border-b space-x-2.5 pb-2">
            {item.config?.image_ids && item.config?.image_ids?.length > 0 ?
                <ImageView id={item.config?.image_ids[0]} className="w-16 h-9 flex-none" />
                :
                <div className="w-16 h-9 flex justify-center items-center flex-none">
                    <img src={"/images/logo.png"} />
                </div>
            }
            <div className="flex flex-col w-full">
                <span className="text-gray-900">{itemChild?.name}</span>
                <div className="flex flex-row justify-between items-start">
                    <div className="flex flex-col">
                        <span className="text-xs text-gray-700">{item.config?.sku}</span>
                        <span className="text-xs">{typeString}</span>
                    </div>

                </div>
                <div className="flex flex-col items-end">
                    {item.config?.quantity?.map((obj, i) =>
                        <div key={i}>
                            <div className="flex flex-row items-center space-x-4">
                                <span className="text-lmd text-gray-700">{obj.quantity} {obj.counting_unit_name}</span>
                                <span className="text-lmd">x</span>
                                <span className="text-lmd text-right">{currencyFormat(obj.price)} {CURRENCY_MONEY.VND}</span>
                                <span className="text-lmd">=</span>
                                <span className="text-lmd text-right">{currencyFormat(obj.price! * obj.quantity!)} {CURRENCY_MONEY.VND}</span>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
        <div className="py-2">
            <div className="text-gray-700 flex flex-row items-center justify-between">
                <span>{t("product")} ({totalQuantity})</span>
                <span className="text-lmd">{currencyFormat(totalPrice)} {CURRENCY_MONEY.VND}</span>
            </div>
            {item.product?.taxes?.map((tax, index) =>
                <div key={index} className="text-gray-700 flex flex-row items-center justify-between">
                    <span>{tax.name}</span>
                    <span className="text-lmd">{currencyFormat(tax.rate! * totalPrice / 100)} {CURRENCY_MONEY.VND}</span>
                </div>
            )}
            <div className="text-gray-700 flex flex-row items-center justify-between">
                <span>{t("discount")}</span>
                <div className="flex flex-row space-x-1">
                    <input
                        placeholder={t('placeholder_enter_discount')!}
                        onChange={(e) => onChangeDiscount(e.target.value)}
                        value={item.config?.discount && !isNaN(item.config?.discount) && String(item.config?.discount) !== "0" ?
                            currencyFormat(item.config?.discount) : ""}
                        className={`focus:outline-none bg-transparent focus:ring-2 
                    focus:ring-transparent 
                    w-full hover:none border-b text-right`}
                    />
                    <span>{CURRENCY_MONEY.VND}</span>

                </div>
            </div>
        </div>
        <div className="border-t text-gray-900 py-2">
            <div className="flex flex-row items-center justify-between">
                <span className="">{t("total")} ({totalQuantity} {t('products')})</span>
                <span className="">{currencyFormat(totalPrice + totalTax - Number(item.config?.discount || 0))} {CURRENCY_MONEY.VND}</span>
            </div>
        </div>
    </div>
})