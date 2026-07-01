import { useCreateExportWarehousesContext } from "core-modules";
import { ProductExportExtends } from "core-server";
import { observer } from "mobx-react";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { CheckBox, ImageView } from "web-components";
import { BaseClickRightMenuWarehouse1 } from "web-container";

interface IProps {
    index: number;
    item: ProductExportExtends;
}

export const ItemProductFixOtherExportChecking = observer(({ index, item }: IProps) => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });
    const { data } = useCreateExportWarehousesContext()
    const onChangeQuantity = (obj, value) => {
        if (!isNaN(value)) {
            obj.quantity = Number(value);
        } else {
            obj.quantity = 0;
        }
        return obj.quantity
    }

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
    
    let resultCheckExport = data.productsWithQuantity.find(x => x.product_id === item.product_id);
    let resultQuantityInWarehouse = data.quantityInWarehouse.find(x => x.product_id == item.product_id);
    return (
        <div className=" w-full flex flex-col">
            <div className="w-full flex flex-row items-start px-3 border-b border-gray-100"
                onContextMenu={(e) => {
                    onContextMenu(e)
                }}
            >
                <CheckBox checked={item.selected} onChange={() => item.selected = !item.selected} />
                <div className="w-4/12 h-full flex-none border-r py-2">
                    <div className="flex flex-row space-x-2">
                        {item.image_ids && item.image_ids?.length > 0 ?
                            <ImageView id={item.image_ids[0]} className="w-[72px] h-[42px]" />
                            :
                            <div className=" w-[72px] h-[42px] flex justify-center items-center">
                                <img className="w-full h-full object-cover" src={"/images/logo.png"} />
                            </div>
                        }
                        <div className="flex flex-col text-left">
                            <span className="text-lmd font-medium text-black mb-1">{item.name}</span>
                            <span className="text-lxs mb-[2px]">SKU: {item.sku}</span>
                            <span className="text-lxs mb-[2px]">{t('barcode')}: {item.barcode}</span>
                        </div>
                    </div>
                </div>
                <div className="w-[130px] py-2 flex-none px-3 flex flex-col">
                    <span className="text-gray-500">{t("need_export")}</span>
                    <div className="flex flex-col space-y-1">
                        {item.qty_export?.map((itemUnit, index) => (
                            <span key={index} className="font-medium">{itemUnit.quantity} {itemUnit.unit?.name}</span>
                        ))}
                    </div>
                </div>
                <div className="w-7/12 h-full py-2 px-3 flex flex-col border-l">
                    <span className="text-gray-500">{t("check_real")}</span>
                    <div className="flex flex-row items-start">
                        <div className="flex flex-col items-start flex-[0.8] space-y-1">
                            {item.real_qty_export?.map((itemUnit, index) => (
                                <div className="flex flex-row" key={index}>
                                    <input className="focus:outline-none border-b w-14 focus:ring-2 focus:ring-transparent hover:none text-center font-medium"
                                        value={itemUnit.quantity}
                                        onChange={(e) => {
                                            onChangeQuantity(itemUnit, e.target.value)
                                        }}
                                    />
                                    <span className="font-medium">{itemUnit.unit?.name}</span>
                                </div>
                            ))}
                            {item.errorNotMatchQuantity && data.isCheckValidate && <span className=' font-normal text-lsm text-red-300'>{t(item.errorNotMatchQuantity)}</span>}
                            {(!resultQuantityInWarehouse || resultQuantityInWarehouse.qty < resultCheckExport?.quantityChildUnit?.qty!) &&
                                <div className="text-red-400 flex flex-col">
                                    <span>{t("error_quantity_in_warehouse")}</span>
                                    <span>({t("in_warehose")} {resultQuantityInWarehouse?.qty || 0} {resultQuantityInWarehouse?.counting_unit_name})</span>
                                </div>
                            }
                        </div>

                        <div className="flex-1 px-2 pt-1 pb-2.5 min-h-[40px] flex flex-col justify-center items-start bg-blue-50">
                            <input className="focus:outline-none bg-transparent border-b w-full break-words hover:none"
                                placeholder={t("quality") || ""}
                                value={item.quality_export || ""}
                                onChange={(e) => { item.quality_export = e.target.value }}
                            />
                            {item.erorrQuality && data.isCheckValidate && <span className=' font-normal text-lsm text-red-300'>{t(item.erorrQuality)}</span>}
                        </div>
                        <div className="flex-1 px-3 pt-1 flex flex-col justify-center items-start ">
                            <input className="focus:outline-none text-lmd border-b bg-transparent focus:ring-2 focus:ring-transparent hover:none text-left"
                                value={item.note || ""}
                                placeholder={t("note")!}
                                onChange={(e) => { item.note = e.target.value }}
                            />
                        </div>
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
                    <BaseClickRightMenuWarehouse1 item={item} />
                </div>
            )}
        </div>

    );
})

