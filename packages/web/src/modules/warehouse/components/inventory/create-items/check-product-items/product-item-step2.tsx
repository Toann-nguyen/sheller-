import { InventoryProductModel } from 'core-server';
import { observer } from 'mobx-react';
import { useEffect, useState } from 'react';
import { useTranslation } from "react-i18next";
import { CheckBox, ImageView } from "web-components";
import { ClickRightMenuCheckProduct } from '../click-right-menu-check-product';
import { InventoryResult } from "../common-items/inventory-result";

interface IProps {
    item: InventoryProductModel,
    index: number
}

export const ProductItemStep2 = observer(({ item, index }: IProps) => {
    const [t, i18n, ready] = useTranslation('inventory', { keyPrefix: 'create_inventory' });
    const [showAction, setShowAction] = useState<boolean>(false);
    const [menuPosition, setMenuPosition] = useState({ x: 0, y: 0 });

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
        <>
            <div
                onContextMenu={(e) => {
                    onContextMenu(e)
                }}
                className="w-full">
                <div className="w-full flex flex-row border-b-[1px] relative">
                    <div className="flex pl-3 py-2 flex-[1] items-start flex-col border-r-[1px]">
                        <div className="flex flex-row items-center justify-end w-full px-2">
                            <CheckBox size="md" checked={item?.selected} onChange={() => { item.selected = !item.selected }} />
                        </div>
                        <div className="flex flex-row space-x-2">
                            {item?.image_ids && item.image_ids?.length > 0 ?
                                <ImageView id={item.image_ids[0]} className="w-[72px] h-10" />
                                :
                                <div className="w-[72px] h-10 flex justify-center items-center">
                                    <img src={"/images/logo.png"} className="object-cover" />
                                </div>
                            }
                            <div className="flex flex-col flex-1 space-y-1">
                                <span className="text-lmd font-medium text-black line-clamp-1">{item?.name}</span>
                                <span className="text-lxs">SKU: {item?.sku}</span>
                                <span className="text-lxs">{t('barcode')}: {item?.barcode}</span>
                            </div>
                        </div>
                    </div>
                    <div className="flex-[2]">
                        <InventoryResult item={item} />
                    </div>
                </div>
            </div >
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
                    <ClickRightMenuCheckProduct item={item} />
                </div>
            )}
        </>
    )
})