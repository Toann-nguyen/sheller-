import classNames from "classnames";
import { CURRENCY_MONEY } from "core-assets";
import { currencyFormat } from "core-common";
import { INVENTORY_IMPORT_STATUS } from "core-model";
import { useDetailImportWarehousesContext } from "core-modules";
import { OrderWarehouseModelExtend, ProductImportExtends } from "core-server";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { CheckBox, IconBase, ImageView } from "web-components";
import { SelectTaxesContainer } from "web-container";
import { UnitPrice } from "./unit-price";


interface Iprops {
    parent: OrderWarehouseModelExtend
    item: ProductImportExtends;
}

export const PurchaseOrderDefault = observer(({ item, parent }: Iprops) => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });
    const { detail } = useDetailImportWarehousesContext()

    return (
        <div className={classNames("flex flex-col border-b py-1 pl-3 pr-9",
        )}>
            <div className="flex flex-row justify-between">
                <div className="flex-[0.5]">
                    <div className="flex flex-col">
                        <div className="flex flex-row space-x-[6px]">
                            {detail.step !== INVENTORY_IMPORT_STATUS.STATUS_FINISHED &&
                                <CheckBox checked={item.selected}
                                    disabled
                                />
                            }

                            {item.image_ids && item.image_ids?.length > 0 ?
                                <ImageView id={item.image_ids[0]} className="w-16 h-9" />
                                :
                                <div className="w-16 h-9 flex justify-center items-center">
                                    <img src={"/images/logo.png"} className="object-cover" />
                                </div>
                            }
                            <div className="flex flex-col w-full text-left">
                                <span className="text-lmd font-medium text-black mb-1">{item.name}</span>
                                <span className="text-lxs mb-[2px]">SKU: {item.sku}</span>
                                <span className="text-lxs mb-[2px]">{t('barcode')}: {item.barcode}</span>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="flex flex-col w-[150px]">
                    <span className="text-xs text-gray-500">{t("quantity")}</span>
                    {item?.expected_quantity?.map((qty, index) => (
                        <div key={index} className="flex flex-row  space-x-1 pt-2 items-center">
                            <span className="text-lmd ">{qty.quantity}</span>
                            <span className="text-lmd ">{qty.unit?.name}</span>
                        </div>
                    ))}

                </div>
                <div className="w-[250px] h-[78px]  bg-blue-50 p-2">
                    <input
                        disabled
                        value={item.quality || ""}
                        className="border-b focus:outline-none bg-transparent w-[205px]"
                    />


                </div>
                <div className="flex-1 flex-col">
                    <div className="flex flex-col">
                        <div className="flex flex-row flex-1 justify-end">
                            <div className="text-xs text-gray-500 w-[160px]">{t("quantity")}</div>
                            <div className="text-xs text-gray-500 w-[150px] text-right">{t("price")} ({CURRENCY_MONEY.VND})</div>
                            <div className="text-xs text-gray-500 w-[150px] text-right">{t("total_price")} ({CURRENCY_MONEY.VND})</div>
                            <div className="w-10"></div>
                        </div>
                        {item?.real_quanity?.map((itemUnit, i) => <UnitPrice key={i} itemUnit={itemUnit} parent={item} rootParent={parent} />)}
                        {item.real_quanity.length == 0 && <span className=' font-normal text-lsm text-red-300'>{t("error_unit_compound")}</span>}
                        <div className="flex flex-row justify-end">
                            <div className="group2-hover:visible group2-focus-within:visible invisible py-2">
                                <div className="w-[500px]" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="w-full flex flex-row">
                <div className="flex-1 flex flex-row space-x-1.5">
                    <div className="w-16" />

                </div>
                <div className="flex-1" />
                <div className="flex-1 space-y-1">
                    {item?.taxes?.map((itemTax, index) =>
                        <div key={index} className="w-full flex flex-row items-center justify-end">
                            <span>{t('gst')} {itemTax?.name} {itemTax.rate}% :</span>
                            <div className="w-[150px] flex justify-end">
                                {item?.real_quanity?.length > 0 && (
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
                        <div className="flex flex-row w-[150px]">
                            <SelectTaxesContainer
                                label={t('tax_label') || ''}
                                excludeIds={item?.taxes?.map(x => x.id!)}
                            />
                        </div>
                        <div className="w-[150px] flex justify-end items-end">
                        </div>
                        <div className="w-10" />
                    </div>
                </div>
            </div>
        </div>
    )
})