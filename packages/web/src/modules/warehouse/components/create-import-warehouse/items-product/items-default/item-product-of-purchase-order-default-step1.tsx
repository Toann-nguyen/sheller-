import { CURRENCY_MONEY } from "core-assets";
import { currencyFormat } from "core-common";
import { useCreateImportWarehousesContext, useProductImportWarehoueContext } from "core-modules";
import { ICountingUnit, IQuantityCompound, OrderWarehouseModelExtend, ProductImportExtends } from "core-server";
import { observer } from "mobx-react";
import Barcode from "react-barcode";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { DropdownAddUnit, IValueCountingUnit, IconBase, ImageView } from "web-components";
import { SelectTaxesContainer } from "web-container";
import { DropDownViewOrderQuantityComplete } from "../dropdown-view-order-quantity-completted";
import { UnitPriceItem } from "../unit-prices";


interface Iprops {
    parent: OrderWarehouseModelExtend
    item: ProductImportExtends;
}

export const ItemProductOfPurchaseOrderDefaultStep1 = observer(({ item, parent }: Iprops) => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });
    const { onDeleteItem, } = useProductImportWarehoueContext()
    const { data } = useCreateImportWarehousesContext()

    const onDelete = () => {
        onDeleteItem(parent)
    }

    const onDeleteProductInBill = (obj) => {
        parent.products = [...parent.products?.filter(x => x != obj) || []];
    }
    const addUnitComboToProduct = (object: ProductImportExtends, value: IValueCountingUnit) => {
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

    console.log(data.isCheckValidate, "dataCHeck")

    return (
        <div className="flex flex-col border-b py-1 pl-3 hover:bg-blue-50 group2">
            <div className="w-full flex flex-row">
                <div className="flex-1">
                    <div className="flex flex-col">
                        <div className="flex flex-row space-x-1.5">
                            <div className="flex flex-col space-y-1">
                                {item.image_ids && item.image_ids?.length > 0 ?
                                    <ImageView id={item.image_ids[0]} className="w-[144px] aspect-[16/9]" />
                                    :
                                    <div className="w-[144px] aspect-[16/9] flex justify-center items-center">
                                        <img src={"/images/logo.png"} className="object-cover" />
                                    </div>
                                }
                                {parent.type_temp != "other" && <DropDownViewOrderQuantityComplete
                                    data={parent}
                                    product={item}
                                />}
                            </div>
                            <div className="flex flex-col w-full text-left">
                                <span className="text-lmd font-medium text-black mb-1">{item.name}</span>
                                <span className="text-lxs mb-[2px]">SKU: {item.sku}</span>
                                <span className="text-lxs mb-[2px]">{t('barcode')}: {item.barcode}</span>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="flex-1 flex  justify-center">
                    <Barcode value={item.barcode || ''} height={28} width={1} marginLeft={0} fontSize={12} background="transparent" />
                </div>

                <div className="flex-1 flex-col">
                    <div className="flex flex-col">
                        <div className="flex flex-row flex-1 justify-end">
                            <div className="text-xs text-gray-500 w-[160px]">{t("quantity")}</div>
                            <div className="text-xs text-gray-500 w-[150px] text-right">{t("price")} ({CURRENCY_MONEY.VND})</div>
                            <div className="text-xs text-gray-500 w-[150px] text-right">{t("total_price")} ({CURRENCY_MONEY.VND})</div>
                            <div className="w-10"></div>
                        </div>
                        {item?.expected_quantity?.map((itemUnit, i) => <UnitPriceItem key={i} itemUnit={itemUnit} parent={item} rootParent={parent} />)}
                        {item.errorMinLength && data.isCheckValidate && <span className=' font-normal text-lsm text-red-300'>{t(item.errorMinLength)}</span>}
                        {dataUnit.length > 0 &&
                            <div className="flex flex-row justify-end">
                                <div className="group2-hover:visible group2-focus-within:visible invisible py-2">
                                    <DropdownAddUnit data={dataUnit}
                                        onSelect={(value) => addUnitComboToProduct(item, value)}
                                        showPrice
                                    />
                                    <div className="w-[500px]" />
                                </div>
                            </div>
                        }
                    </div>
                </div>
            </div>
            <div className="w-full flex flex-row">
                <div className="flex-1 flex flex-row space-x-1.5">
                    <div className="w-16" />
                    <button className="flex items-start flex-1" onClick={() => parent.products?.length == 1 ? onDelete() : onDeleteProductInBill(item)}>
                        <span className="text-red-400">{t("delete")}</span>
                    </button>
                </div>
                <div className="flex-1" />
                <div className="flex-1 space-y-1">
                    {item?.taxes?.map((itemTax, index) =>
                        <div key={index} className="w-full flex flex-row items-center justify-end">
                            <span>{t('gst')} {itemTax?.name} {itemTax.rate}%</span>
                            <div className="w-[150px] flex justify-end">
                                {item?.expected_quantity?.length > 0 && (
                                    <span className="line-clamp-1 truncate">
                                        {currencyFormat(Math.round(itemTax?.rate! * (item.totalUnitExpected ?? 0) / 100))}
                                    </span>
                                )}
                            </div>
                            <button className="w-10 group2-hover:visible group2-hover:text-baseGray-60 group2-focus-within:visible invisible "
                                onClick={() => item.taxes = item.taxes.filter(el => el != itemTax)}>
                                <IconBase icon="delete-outline" size={16} color={Colors.gray[500]} />
                            </button>
                        </div>
                    )}
                    <div className="flex flex-row items-center justify-end group2-hover:visible group2-focus-within:visible invisible">
                        <div className="flex flex-row w-[150px] flex-none">
                            <SelectTaxesContainer
                                placeholder={t('enter_search_tax') || ''}
                                label={t('tax_label') || ''}
                                onSelect={(value) => item.taxes = [...item.taxes || [], value]}
                                excludeIds={item?.taxes?.map(x => x.id!)}
                            />

                        </div>
                        <div className="w-[150px] flex justify-end items-end">
                            {/* <div className="w-[40px] border-b border-gray-500"></div> */}
                        </div>
                        <div className="w-10" />
                    </div>
                </div>
            </div>
        </div>
    )
})