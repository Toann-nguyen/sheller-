import { Dropdown } from "antd";
import classNames from "classnames";
import { currencyFormat } from "core-common";
import { CountingUnitQuantityModel, POSProductExtend } from "core-model";
import { usePOSOrderContext } from "core-modules";
import { IQuantityProduct } from "core-server";
import { useCoreStores } from "core-store";
import { observer } from "mobx-react";
import { useMemo, useReducer, useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { IconBase, ImageView } from "web-components";
interface IProps {
    item: POSProductExtend;
    index: number
}
export const ItemProductPos = observer(({ item, index }: IProps) => {
    const [openNote, setOpenNote] = useState(false)
    const { sessionStore } = useCoreStores();

    const { t } = useTranslation("pos");
    const { data } = usePOSOrderContext();
    const [, forceUpdate] = useReducer(x => x + 1, 0);
    const onDelete = () => {
        data.products = data.products.filter(x => x != item);
    }

    const onChangeUnit = (key) => {
        if (!item.counting_units) return;
        let temp = item.counting_units?.find(x => x.id === Number(key));
        let qty = new CountingUnitQuantityModel();
        qty.counting_unit_id = temp?.id;
        qty.counting_unit_name = temp?.name;
        qty.qty = item?.posQuantity[0].qty;
        let priceSettings = item.price_settings?.filter(x => x.counting_unit_id === qty.counting_unit_id);
        let checkPriceGroup = priceSettings?.find(x => x.customer_group_id === data.customer_group_id);
        if (checkPriceGroup) {
            qty.price = checkPriceGroup?.price || 0;
        } else {
            qty.price = priceSettings?.find(x => x.customer_group_id === 0)?.price || 0;
        }
        item.posQuantity = [qty];
        forceUpdate();
    }

    const onChangeQty = (value, unit: CountingUnitQuantityModel) => {
        if (isNaN(value)) {
            unit.qty = 1;
        } else {
            unit.qty = value;
        }
    }

    const returnQuantyAvalable = useMemo(() => {
        let availableSale: IQuantityProduct[] = []
        let listWarehouseAtPos = sessionStore.posAddress?.warehouse
        if (listWarehouseAtPos) {
            for (let i = 0; i < listWarehouseAtPos.length; i++) {
                let warehouse = listWarehouseAtPos[i]
                let qunatityData = item.qty?.find(x => x.warehouse_id == String(warehouse?.id))
                if (qunatityData) {
                    for (let i = 0; i < qunatityData.qty_detail.available.length; i++) {
                        let available = qunatityData.qty_detail.available[i]
                        if (availableSale.find(el => el.counting_unit_id == available.counting_unit_id)) {
                            let index = availableSale.findIndex(el => el.counting_unit_id == available.counting_unit_id)
                            availableSale[index].qty! += available.qty ? available.qty : 0
                        } else {
                            availableSale.push(available)
                        }
                    }
                }
            }
        }
        return availableSale;
    }, [item, sessionStore.posAddress?.warehouse]);

    const isCheckItemQtyValidate = useMemo(() => {
        let isValidate = true;
        item.posQuantity?.forEach((unit) => {
            let available = returnQuantyAvalable.find(el => el.counting_unit_id == unit.counting_unit_id)
            if (available) {
                if (Number(unit.qty ?? 0) > available.qty! || Number(unit.qty ?? 0) <= 0) {
                    isValidate = false;
                }
            } else {
                isValidate = false;
            }
        })
        return isValidate
    }, [JSON.stringify(item.posQuantity), returnQuantyAvalable])

    console.log("isCheckItemQtyValidate", isCheckItemQtyValidate)

    return <div className={classNames("flex w-full px-3 py-3  items-center space-x-2 border-b hover:bg-blue-50 group group2",
        { "bg-red-50 border-b border-red-400": !isCheckItemQtyValidate }
    )}>
        <span className="w-8 text-center flex-none">{index + 1}</span>
        <div className="w-full flex flex-row space-x-2">
            {item.image_ids && item.image_ids.length > 0 ?
                <ImageView id={item.image_ids[0]} className='object-contain aspect-[16/9] h-[60px] border' />
                :
                <img src={'/images/app/product-image-default.png'} className='aspect-[16/9] h-[60px] object-cover border' />
            }
            <div className=" flex flex-col space-y-1 ">
                <div className="space-x-1">
                    <span className="font-medium">{item.name}</span>
                    <IconBase icon="infor-outline" size={"14px"} color={Colors.blue[300]} />
                </div>
                <span className="text-xs">SKU: {item.sku}</span>
                <div className="flex flex-row gap-2">
                    <IconBase icon="storehouse-outline" size={16} />
                    <span className="text-md">{t("saleable")}</span>
                    <div className="flex flex-row gap-1 flex-wrap">
                        {
                            returnQuantyAvalable.length > 0 ? returnQuantyAvalable.map((el, index) => {
                                return (
                                    <span key={index} className="text-md">{el.qty} {el.counting_unit_name}</span>
                                )
                            })
                                : <span className="text-md">{0}</span>
                        }
                    </div>
                </div>
                {/* <button onClick={() => { setOpenNote(true) }} className="text-blue-400 group2-hover:visible group2-focus-within:visible invisible">{t("create_note")} </button> */}
            </div>
        </div>
        <div className="flex-none flex flex-row">
            {item?.posQuantity?.map((unit, j) =>
                <div key={j} className="w-full flex flex-row space-x-4">
                    <div className="w-20 flex flex-row space-x-1 ">
                        <button className="w-6 h-6 border flex-none rounded border-gray-500"
                            onClick={() => {
                                unit.qty = unit.qty! - 1
                            }}
                            disabled={unit.qty === 1}
                        >
                            <IconBase icon="minas-outline" size={12} color={Colors.gray[500]} />
                        </button>
                        <input
                            className="border-b w-8 text-center bg-transparent focus:outline-none focus:ring-2 focus:ring-transparent text-md hover:none "
                            value={String(unit.qty)}
                            onChange={(e) => { onChangeQty(e.target.value, unit) }}
                        />
                        <button className="w-6 h-6 border flex-none rounded border-gray-500"
                            onClick={() => {
                                unit.qty = Number(unit.qty)! + 1
                            }}
                        >
                            <IconBase icon="add-outline" size={12} color={Colors.gray[500]} />
                        </button>
                    </div>
                    <Dropdown
                        overlayStyle={{ padding: 0, borderRadius: 0 }}
                        menu={{
                            style: { padding: 0, borderRadius: 0 },
                            items: item.counting_units?.map((obj) => {
                                return {
                                    key: String(obj.id),
                                    label: obj.name
                                }
                            }
                            ),
                            onClick: (info) => onChangeUnit(info.key),
                        }}>
                        <button className="w-32 flex items-center">
                            <span>{unit.counting_unit_name}</span>
                            <IconBase icon="arrowdown" size={16} />
                        </button>
                    </Dropdown>
                    <div className="w-32 flex justify-end">
                        <span className="" >{currencyFormat(unit.price)}</span>
                    </div>
                    <div className="w-32 flex justify-end">
                        <span>{currencyFormat(unit.price! * unit.qty!)}</span>
                    </div>
                </div>
            )}
            <button onClick={onDelete} className="w-14 flex justify-end">
                <IconBase className="text-end" icon="delete-outline" color={Colors.gray[400]} size={16} />
            </button>
        </div>
    </div>

})