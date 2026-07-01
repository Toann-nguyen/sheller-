import { Dropdown } from "antd";
import classNames from "classnames";
import { CURRENCY_MONEY } from "core-assets";
import { currencyFormatRound, currencyFormatToInt } from "core-common";
import { ProductOrderModel } from "core-model";
import { useCretateOrderProductContext } from "core-modules";
import { useCoreStores } from "core-store";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { IconBase, ImageView } from "web-components";

export const ProductInCreateOrder = observer(() => {
    const [t, i18n, ready] = useTranslation("order", { keyPrefix: 'create_order' });
    const { products } = useCretateOrderProductContext();
    return <div className="flex flex-col">
        <div className="py-2 px-3 border-b">
            <span className="font-medium text-llg">{t("product")}</span>
        </div>
        {products.map((item, index) =>
            <ItemProduct key={index} item={item} index={index} />
        )}
    </div>
})

interface IItemProduct {
    item: ProductOrderModel;
    index: number;
}
const ItemProduct = observer(({ item, index }: IItemProduct) => {
    const [t, i18n, ready] = useTranslation("order", { keyPrefix: 'create_order' });
    const { caculatorDiscount, products } = useCretateOrderProductContext();
    const { cacheStore } = useCoreStores();
    let typeString = "";
    if (item.product?.children && item.product?.children.length > 0) {
        item.config?.configurable_attribute?.forEach((obj, index) => {
            typeString += item.product?.configurable_attributes![index].values![obj];
            if (index !== item.config!.configurable_attribute!.length - 1) {
                typeString += ", ";
            }
        });
    } else {
    }

    let totalPrice = 0;
    let totalQuantity = 0;

    item.config?.quantity?.forEach((temp) => {
        totalPrice += temp.price! * temp.quantity!;
        totalQuantity += temp.quantity!;
    })
    let totalTax = item.product!.taxes!.map(x => Number(x.rate!) * Number(totalPrice) / 100).reduce((partialSum, a) => partialSum + a, 0);

    const onChangeDiscount = (value) => {
        let newValue = value.length === 0 ? 0 : value;
        let lastPrice = totalPrice;
        if (currencyFormatToInt(newValue) > Number(lastPrice) + totalTax) {
            item.config!.discount = lastPrice + totalTax;
        } else
            item.config!.discount = currencyFormatToInt(newValue)
        caculatorDiscount()
    }

    let itemChild = item.product?.children?.find(x => x.sku === item.config?.sku);

    let itemsTaxes = cacheStore.taxes.filter(item1 =>
        !item.product?.taxes?.some(item2 => item1.id === item2.id)
    );

    return <div className={classNames("", { "border-b": products.length - 1 != index })}>
        <div className="flex flex-row border-dashed border-b space-x-2.5 pl-3 py-3">
            {item.config?.image_ids && item.config?.image_ids?.length > 0 ?
                <ImageView id={item.config?.image_ids[0]} className="h-[60px] w-[60px] flex-none" />
                :
                <div className="h-[60px] w-[60px] flex justify-center items-center flex-none">
                    <img src={"/images/logo.png"} />
                </div>
            }
            <div className="flex flex-col w-full">
                <span className="text-gray-900 font-medium">{itemChild?.name || item.product?.name}</span>
                <div className="flex flex-row justify-between items-start">
                    <div className="flex flex-col">
                        <span className="text-lmd text-gray-500">SKU: {item.config?.sku}</span>
                        <span className="text-lmd text-gray-500">{typeString}</span>
                    </div>
                    <div className="flex flex-col items-end">
                        {item.config?.quantity?.map((obj, i) =>
                            <div key={i} className="flex flex-row">
                                <div className="flex flex-row items-center text-gray-700 space-x-4">
                                    <span className="text-lmd ">x {obj.quantity} {obj.counting_unit_name}</span>
                                    <span className="text-lmd w-36 text-right">{currencyFormatRound(obj.price)} {CURRENCY_MONEY.VND}</span>
                                    <span className="text-lmd w-36 text-right">{currencyFormatRound(obj.price! * obj.quantity!)} {CURRENCY_MONEY.VND}</span>
                                </div>
                                <div className="w-10 flex-none" />
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
        <div className=" flex flex-row justify-between">
            <div className="w-1/2 p-3">
                <Dropdown
                    menu={{
                        style: { maxHeight: 200, overflowY: 'auto' },
                        items: itemsTaxes.map((tax) => {
                            return {
                                key: tax.id!,
                                label: tax.name,
                                onClick: () => {
                                    item.product?.taxes?.push(tax);
                                    caculatorDiscount()
                                }
                            }
                        })
                    }}
                >
                    <button className="text-blue-400 items-center flex flex-row space-x-1">
                        <IconBase icon="add-outline" size={16} color="currentColor" />
                        <span>{t("add_tax")}</span>
                    </button>
                </Dropdown>
            </div>
            <div className="w-1/2 pt-2">
                <div className="text-gray-700 flex flex-row items-center justify-between">
                    <span>{t("product")}</span>
                    <div className="flex flex-row">
                        <span className="text-lmd">{currencyFormatRound(totalPrice)} {CURRENCY_MONEY.VND}</span>
                        <div className="w-10 flex-none" />
                    </div>
                </div>
                {item.product?.taxes?.map((tax, index) =>
                    <div key={index} className="group text-gray-700 flex flex-row items-center justify-between">
                        <span>{tax.name}</span>
                        <div className="flex flex-row items-center">
                            <span className="text-lmd">{currencyFormatRound(tax.rate! * totalPrice / 100)} {CURRENCY_MONEY.VND}</span>
                            <div
                                onClick={() => {
                                    item.product!.taxes = item.product?.taxes?.filter(x => x.id !== tax.id);
                                    caculatorDiscount()
                                }}
                                className="cursor-pointer w-10 flex flex-row items-center justify-center flex-none invisible group-hover:visible hover:text-red-300 text-gray-500">
                                <IconBase icon="delete-outline" size={16} color="currentColor" />
                            </div>
                        </div>
                    </div>
                )}
                <div className="text-gray-700 flex flex-row items-center justify-between">
                    <span>{t("discount")}</span>
                    <div className="flex flex-row space-x-1">
                        <input
                            placeholder={t('placeholder_enter_discount')!}
                            onChange={(e) => onChangeDiscount(e.target.value)}
                            value={item.config?.discount && !isNaN(item.config?.discount) && String(item.config?.discount) !== "0" ?
                                currencyFormatRound(item.config?.discount) : ""}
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
                <div className="text-gray-900 py-2">
                    <div className="flex flex-row text-llg items-center justify-between">
                        <span className="font-medium">{t("total")} ({totalQuantity} {t('products')})</span>
                        <div className="flex flex-row">
                            <span className="font-medium">{currencyFormatRound(totalPrice + totalTax - Number(item.config?.discount || 0))} {CURRENCY_MONEY.VND}</span>
                            <div className="w-10 flex-none" />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
})