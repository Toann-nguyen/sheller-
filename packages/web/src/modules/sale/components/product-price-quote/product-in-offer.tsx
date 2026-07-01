import { currencyFormat } from "core-common";
import { useCreateProductPriceQuotesContext } from "core-modules";
import { ICountingUnit, IQuantityCompound, ProductInQuotationSheet } from "core-server";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { DropdownAddUnit, IValueCountingUnit, IconBase, ImageView } from "web-components";
import { SelectTaxesContainer } from "web-container";
import { UnitPriceItem } from "./unit-prices";

interface Iprops {
    item: ProductInQuotationSheet;
}

export const ProductInQuotingBill = observer(({ item }: Iprops) => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });
    const { data } = useCreateProductPriceQuotesContext()

    const addUnitComboToProduct = (object: ProductInQuotationSheet, value: IValueCountingUnit) => {
        let newExpectedQty = new IQuantityCompound();
        newExpectedQty.quantity = Number(value.quantity)
        newExpectedQty.price = Number(value.price)
        newExpectedQty.unit = value.counting_unit;
        object.expected_quantity = [...object.expected_quantity, newExpectedQty]
    }

    let dataUnit: ICountingUnit[] = [];
    item.counting_units?.forEach((temp) => {
        if (!item?.expected_quantity?.find(x => x.unit?.id === temp.id)) {
            dataUnit.push(temp)
        }
    })

    const onDeleteProductInBill = (item) => {
        data.product_list = data.product_list?.filter(x => x != item)
    }

    return (
        <div className="flex flex-col w-full border-b group2 px-3 py-1.5">
            <div className="flex flex-row ">
                <div className="flex flex-row w-4/12 space-x-2">
                    <div className="flex flex-col space-y-1">
                        {item.image_ids && item.image_ids?.length > 0 ?
                            <ImageView id={item.image_ids[0]} className="h-[64px] aspect-[16/9]" />
                            :
                            <div className=" flex justify-center items-center">
                                <img src={"/images/logo.png"} className="object-contain h-[64px] aspect-[16/9]" />
                            </div>
                        }
                    </div>
                    <div className="flex flex-col w-full text-left">
                        <span className="text-lmd font-medium text-black mb-1">{item.name}</span>
                        <span className="text-lxs mb-[2px]">SKU: {item.sku}</span>
                        <span className="text-lxs mb-[2px]">{t('barcode')}: {item.barcode}</span>
                    </div>
                </div>
                <div className=" flex flex-col w-8/12">
                    {item?.expected_quantity?.map((itemUnit, i) =>
                        <UnitPriceItem key={i} itemUnit={itemUnit} parent={item} />
                    )}
                    {item.errorMinLength && data.isCheckValidate && <span className=' font-normal text-lsm text-red-300'>{t(item.errorMinLength)}</span>}
                    {/* {dataUnit.length > 0 && */}
                    <div className="w-full flex flex-row">
                        <div className="group2-hover:visible group2-focus-within:visible invisible w-4/12 flex justify-end">
                            {item?.expected_quantity?.length != item.counting_units?.length && <DropdownAddUnit
                                priceSetting={item.price_settings?.filter(el => el.customer_group_id == data.customer_group_id)}
                                data={dataUnit}
                                onSelect={(value) => addUnitComboToProduct(item, value)}
                                showPrice
                            />}
                        </div>
                        <div className="w-4/12" />
                        <div className="w-4/12" />
                        <div className="w-4/12" />
                        <div className="w-10"></div>
                    </div>
                    {/* } */}
                </div>
            </div>
            <div className="w-full flex flex-row">
                <div className="w-4/12 flex flex-row space-x-1.5">
                    <div className="w-16" />
                    <div className="flex-1">
                        <button className="" onClick={() => onDeleteProductInBill(item)}>
                            <span className="text-red-400">{t("delete")}</span>
                        </button>
                    </div>
                </div>
                <div className="w-8/12 space-y-1">
                    {item?.taxes?.map((itemTax, index) =>
                        <div key={index} className="w-full flex flex-row ">
                            <div className="w-4/12"></div>
                            <div className="w-4/12"></div>
                            <div className="flex flex-row w-4/12 items-center justify-end">
                                <span>{t('gst')} {itemTax?.name} {itemTax.rate}%</span>
                            </div>
                            <div className="w-4/12 flex justify-end">
                                {item?.expected_quantity?.length > 0 && (
                                    <span className="line-clamp-1 truncate">
                                        {currencyFormat(Math.round(itemTax?.rate! * (item.totalAmountExpected ?? 0) / 100))}
                                    </span>
                                )}
                            </div>
                            <button className="w-10 group2-hover:visible group2-hover:text-baseGray-60 group2-focus-within:visible invisible "
                                onClick={() => item.taxes = item.taxes.filter(el => el != itemTax)}>
                                <IconBase icon="delete-outline" size={16} color={Colors.gray[500]} />
                            </button>
                        </div>
                    )}
                    <div className="flex flex-row w-full group2-hover:visible group2-focus-within:visible invisible">
                        <div className="w-4/12"></div>
                        <div className="w-4/12"></div>
                        <div className="w-4/12">
                            <SelectTaxesContainer
                                placeholder={t('enter_search_tax') || ''}
                                label={t('tax_label') || ''}
                                onSelect={(value) => item.taxes = [...item.taxes || [], value]}
                                excludeIds={item?.taxes?.map(x => x.id!)}
                            />
                        </div>
                        <div className="w-4/12"></div>
                        <div className="w-10" />
                    </div>
                </div>
            </div>
        </div>
    )
})