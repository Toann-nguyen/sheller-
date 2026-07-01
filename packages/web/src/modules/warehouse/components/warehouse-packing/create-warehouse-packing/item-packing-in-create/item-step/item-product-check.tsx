import { useCreatePackingWarehousesContext } from "core-modules";
import { SaleOrderItemExtend } from "core-server";
import { observer } from "mobx-react";
import { useEffect, useReducer, useState } from "react";
import { useTranslation } from "react-i18next";
import { CheckBox, ImageView } from "web-components";
import { ClickRightMenuOrder } from "./click-right-menu-order";

interface IItemProduct {
    obj: SaleOrderItemExtend;
}
export const ItemProductCheck = observer(({ obj }: IItemProduct) => {
    const [t, i18n, ready] = useTranslation('warehouse-packing', { keyPrefix: 'create_packing' });
    const [, forceUpdate] = useReducer(x => x + 1, 0);
    const { data } = useCreatePackingWarehousesContext();
    const [showAction, setShowAction] = useState<boolean>(false);
    const [menuPosition, setMenuPosition] = useState({ x: 0, y: 0 });

    const checkQuantitiesMatch = (product) => {
        if (!product.real_qty || !product.qty_in_pack) {
            return false;
        }
        const quantitiesMatch = product.qty_in_pack.every((item, index) => {
            const realQty = product.real_qty[index];
            return realQty && realQty.qty === item.qty && realQty.counting_unit_name === item.counting_unit_name;
        });
        return quantitiesMatch;
    };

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

    const handleChangeQuantity = (item, index) => {
        const qtyInPack = obj.qty_in_pack[index];
        if (qtyInPack.qty! > 0 && qtyInPack.counting_unit_id === item.counting_unit_id) {
            return true
        } else {
            return false
        }
    }

    return <>
        <div
            onContextMenu={(e) => {
                onContextMenu(e)
            }}
            className="flex flex-row border-b">
            <div className="w-14 flex flex-none justify-center">
                <CheckBox checked={obj.selected} onChange={() => {
                    obj.selected = !obj.selected;
                    forceUpdate()
                }} />
            </div>
            <div className="flex flex-row space-x-2 w-4/12 items-center border-r py-2 flex-none" >
                {obj.image_ids && obj.image_ids?.length > 0 ?
                    <ImageView id={obj.image_ids[0]} className="w-16 h-9" />
                    :
                    <div className="w-16 h-9 flex justify-center items-center">
                        <img src={"/images/logo.png"} />
                    </div>
                }
                <div className="flex flex-col">
                    <span className="font-medium line-clamp-1">{obj.name}</span>
                    <span className="text-xs text-gray-700">SKU: {obj.sku}</span>
                </div>
            </div>
            <div className="border-r px-3 py-2 flex flex-col flex-none w-1/12 text-center">
                <span className="text-gray-500">{t("need_pack")}</span>
                {obj.qty_in_pack!.map(temp => {
                    if (temp.qty! > 0) {
                        return <div>
                            <span> {temp.qty}</span>
                            <span> {temp.counting_unit_name}</span>
                        </div>
                    }
                    return null
                }

                )}
            </div>
            <div className="flex flex-row px-3 py-2 space-x-4 w-full">
                <div className="flex flex-col flex-none">
                    <span className="text-gray-500 ">{t("check_packing")}</span>
                    <div className="flex flex-col items-start w-36" onClick={(e) => {
                        e.stopPropagation()
                    }}>
                        {obj.real_qty!.map((item, index) => (
                            handleChangeQuantity(item, index)
                                ? <div key={index} >
                                    <input
                                        className="focus:outline-none border-b w-14 focus:ring-2 focus:ring-transparent hover:none bg-transparent text-center"
                                        value={item.qty || 0}
                                        onChange={(e) => {
                                            item.qty = Number(e.target.value);
                                        }}
                                    />
                                    <span> {item.counting_unit_name}</span>
                                </div>
                                : null
                        ))}
                    </div>
                    {!obj.isValidated && data.isValidation && !checkQuantitiesMatch(obj) &&
                        <span className="text-sm text-red-300"> {t("error_product_quantity")}</span>
                    }
                </div>
                <div className="bg-blue-50 w-full px-3 py-1 flex flex-col items-start justify-center">
                    <input className="focus:outline-none border-b w-full focus:ring-2 focus:ring-transparent hover:none bg-transparent"
                        placeholder={t("quality")!}
                        value={obj.quality}
                        onChange={(e) => {
                            obj.quality = e.target.value
                            forceUpdate()
                        }}
                    />
                    {data.isValidation && (!obj.quality) &&
                        <span className="text-sm text-red-300"> {t("error_quality")}</span>
                    }
                </div>
            </div>
        </div>
        {showAction && (
            <div
                // className={` absolute top-[${menuPosition.y}px] left-[${menuPosition.x}px] z-[9999]`}
                style={{
                    position: "fixed",
                    top: `${menuPosition.y - 100}px`,
                    left: `${menuPosition.x}px`,
                    zIndex: 2000
                }}
            >

                <ClickRightMenuOrder item={obj} />
            </div>
        )}
    </>
})