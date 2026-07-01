import { useCreatePackingWarehousesContext } from "core-modules";
import { ProductComBoExtends, ProductInCombo } from "core-server";
import { observer } from "mobx-react";
import { useEffect, useReducer, useState } from "react";
import { useTranslation } from "react-i18next";
import { CheckBox, ImageView } from "web-components";
import { ClickRightMenuPacking } from "./click-right-menu-packing";
interface IProps {
    obj: ProductComBoExtends
}
export const ItemProductStep3 = observer(({ obj }: IProps) => {

    return <div>
        {obj.ingredient_products.map((product, index) => {
            return <ItemIngredientProducts key={Math.random()} product={product} />
        })}
    </div>
})


interface Props {
    product: ProductInCombo
}
const ItemIngredientProducts = observer(({ product, }: Props) => {
    const [t, i18n, ready] = useTranslation('warehouse-packing', { keyPrefix: 'create_packing' });
    const [, forceUpdate] = useReducer(x => x + 1, 0);
    const { data } = useCreatePackingWarehousesContext()
    const [showAction, setShowAction] = useState<boolean>(false);
    const [menuPosition, setMenuPosition] = useState({ x: 0, y: 0 });

    const checkQuantitiesMatch = (product) => {
        if (!product.real_qty || !product.expected_qty) {
            return false;
        }
        const quantitiesMatch = product.expected_qty.every((item, index) => {
            const realQty = product.real_qty[index];
            return realQty && realQty.qty === item.qty && realQty.counting_unit_name === item.counting_unit_name;
        });

        return quantitiesMatch;
    };
    if (!product.real_qty) {
        product.real_qty = [];
    }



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

    return <>
        <div
            onContextMenu={(e) => {
                onContextMenu(e)
            }}
            className="flex flex-row border-b">
            <div className="w-14 flex flex-none justify-center">
                <CheckBox
                    checked={product.selected} onChange={() => {
                        product.selected = !product.selected;
                        forceUpdate()
                    }}
                />
            </div>
            <div className="flex flex-row space-x-2 w-4/12 items-center border-r py-2 flex-none" >
                {product.image_ids && product.image_ids?.length > 0 ?
                    <ImageView id={product.image_ids[0]} className="w-16 h-9" />
                    :
                    <div className="w-16 h-9 flex justify-center items-center">
                        <img src={"/images/logo.png"} />
                    </div>
                }
                <div className="flex flex-col">
                    <span className="font-medium line-clamp-1">{product.product_name}</span>
                    <span className="text-xs text-gray-700">SKU: {product.product_sku}</span>
                </div>
            </div>
            <div className="border-r px-3 py-2 flex flex-col flex-none text-center items-center ">
                <span className="text-gray-500">{t("qty_need")}</span>
                {product.expected_qty.map((item, index) =>
                    <div key={Math.random()} className="space-x-1">
                        <span>{item.qty} </span>
                        <span>{item.counting_unit_name} </span>
                    </div>
                )}
            </div>
            <div className="flex flex-row px-3 py-2 space-x-4 w-full ">
                <div className="flex flex-col flex-none">
                    <span className="text-gray-500">{t("inspect_and_packing")}</span>
                    <div className="flex flex-col items-start" onClick={(e) => {
                        e.stopPropagation()
                    }}>
                        {product.real_qty.map((item, index) => {
                            return <div>
                                <input className="focus:outline-none border-b w-14 focus:ring-2 focus:ring-transparent hover:none bg-transparent text-center"
                                    value={item.qty || 0}
                                    onChange={(e) => {
                                        item.qty = Number(e.target.value)
                                        forceUpdate()
                                    }}

                                />
                                <span> {item.counting_unit_name}</span>
                            </div>
                        })}
                    </div>
                    {!product.isValidated && data.isValidation && !checkQuantitiesMatch(product) &&
                        <span className="text-sm text-red-300"> {t("error_product_quantity")}</span>
                    }
                </div>
                <div className="bg-blue-50 w-full px-3 py-1 flex flex-col justify-center">
                    <input className="focus:outline-none border-b w-full focus:ring-2 focus:ring-transparent hover:none bg-transparent"
                        placeholder={t("quality")!}
                        value={product.quality}
                        onChange={(e) => {
                            product.quality = e.target.value
                            forceUpdate()
                        }}
                    />
                    {!product.isValidated && data.isValidation && !product.quality &&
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

                <ClickRightMenuPacking item={product} />
            </div>
        )}
    </>

})