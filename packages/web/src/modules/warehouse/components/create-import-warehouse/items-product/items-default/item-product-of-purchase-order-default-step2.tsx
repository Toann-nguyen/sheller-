import classNames from "classnames";
import { CURRENCY_MONEY } from "core-assets";
import { currencyFormat } from "core-common";
import { INVENTORY_IMPORT_STATUS } from "core-model";
import { useCreateImportWarehousesContext } from "core-modules";
import { ICountingUnit, IQuantityCompound, OrderWarehouseModelExtend, ProductImportExtends } from "core-server";
import { observer } from "mobx-react";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { CheckBox, DropdownAddUnit, IValueCountingUnit, IconBase, ImageView } from "web-components";
import { SelectTaxesContainer } from "web-container";
import { BaseClickRightMenu } from "../click-right-menu";
import { UnitPriceItem } from "../unit-prices";


interface Iprops {
    parent: OrderWarehouseModelExtend
    item: ProductImportExtends;
}

export const ItemProductOfPurchaseOrderDefaultStep2 = observer(({ item, parent }: Iprops) => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });
    const { data } = useCreateImportWarehousesContext()

    const [showAction, setShowAction] = useState<boolean>(false);
    const [menuPosition, setMenuPosition] = useState({ x: 0, y: 0 });

    const addUnitComboToProduct = (object: ProductImportExtends, value: IValueCountingUnit) => {
        let newExpectedQty = new IQuantityCompound();
        newExpectedQty.quantity = Number(value.quantity)
        newExpectedQty.price = Number(value.price)
        newExpectedQty.unit = value.counting_unit;
        object.real_quanity = [...object.expected_quantity, newExpectedQty]
    }

    let dataUnit: ICountingUnit[] = [];
    item.counting_units?.forEach((temp) => {
        if (!item?.real_quanity?.find(x => x.unit?.id === temp.id)) {
            dataUnit.push(temp)
        }
    })


    const hideMenu = () => {
        setShowAction(false)
    }

    useEffect(() => {
        window.eventEmiter.on('hide_menu', hideMenu)
        return () => {
            window.eventEmiter.off('hide_menu', hideMenu)
        }
    }, []);

    const handleContextMenu = (e) => {
        e.preventDefault();
        const posX = e.pageX;
        const posY = e.pageY;

        setMenuPosition({ x: posX, y: posY });
    };

    const onContextMenu = (e) => {
        e.preventDefault()
        window.eventEmiter.emit('hide_menu')
        setShowAction(true)
        handleContextMenu(e)
        e.stopPropagation()
    }

    return (
        <div className=" w-full flex flex-col">
            <div onContextMenu={(e) => {
                onContextMenu(e)
            }}
                className={classNames("flex flex-col border-b py-1 pl-3",
                    { "group2 hover:bg-blue-50": data.step !== INVENTORY_IMPORT_STATUS.STATUS_FINISHED }
                )}>
                <div className="flex flex-row justify-between">
                    <div className="flex-[0.5]">
                        <div className="flex flex-col">
                            <div className="flex flex-row space-x-[6px] items-start ">
                                {data.step !== INVENTORY_IMPORT_STATUS.STATUS_FINISHED &&
                                    <CheckBox
                                        checked={item.selected}
                                        onChange={() => { item.selected = !item.selected }} />
                                }

                                {item.image_ids && item.image_ids?.length > 0 ?
                                    <ImageView id={item.image_ids[0]} className="w-16 h-9" />
                                    :
                                    <div className="w-16 h-9 ">
                                        <img src={"/images/logo.png"} className="object-cover" />
                                    </div>
                                }
                                <div className="flex flex-col flex-1 text-left">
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
                    <div className="w-[250px] min-h-[78px]  flex flex-col bg-blue-50 p-2">
                        <textarea
                            disabled={data.step === INVENTORY_IMPORT_STATUS.STATUS_FINISHED ? true : false}
                            value={item.quality || ""}
                            onChange={(e) => {
                                item.quality = e.target.value
                            }}
                            placeholder={t("quality") || ""}
                            className="border-b focus:outline-none bg-transparent w-full h-full"
                        />
                        {item.erorrQuality && data.isCheckValidate && <span className=' font-normal text-lsm text-red-300'>{t(item.erorrQuality)}</span>}
                    </div>
                    <div className="flex-1 flex-col">
                        <div className="flex flex-col">
                            <div className="flex flex-row flex-1 justify-end">
                                <div className="text-xs text-gray-500 w-[160px]">{t("real_quantity_importted")}</div>
                                <div className="text-xs text-gray-500 w-[150px] text-right">{t("price")} ({CURRENCY_MONEY.VND})</div>
                                <div className="text-xs text-gray-500 w-[150px] text-right">{t("total_price")} ({CURRENCY_MONEY.VND})</div>
                                <div className="w-10"></div>
                            </div>
                            {item?.real_quanity?.map((itemUnit, i) => <UnitPriceItem key={i} itemUnit={itemUnit} parent={item} rootParent={parent} />)}
                            {data.isCheckValidate && item.errorMinLength && <span className=' font-normal text-lsm text-red-300'>{t(item.errorMinLength)}</span>}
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
            {showAction && data.step === INVENTORY_IMPORT_STATUS.STATUS_IN_PROGRESS && (
                <div
                    // className={` absolute top-[${menuPosition.y}px] left-[${menuPosition.x}px] z-[9999]`}
                    style={{
                        position: "fixed",
                        top: `${menuPosition.y - 100}px`,
                        left: `${menuPosition.x}px`,
                        zIndex: 2000
                    }}
                >
                    <BaseClickRightMenu item={item} />
                </div>
            )}
        </div>

    )
})