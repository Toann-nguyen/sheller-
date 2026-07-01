import { CountingUnitQuantityModel, IngredientProductModel } from "core-model";
import { WarehouseComboProductsContextType } from "core-modules";
import { ICountingUnit } from "core-server";
import { observer } from "mobx-react";
import { useContext, useReducer } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { ButtonIcon, DropdownAddUnit, IconBase, ImageView } from "web-components";

interface IItemProduct {
    item: IngredientProductModel;
    context: any;
}
export const ItemProductInCombo = observer(({ item, context }: IItemProduct) => {
    const [t, i18n, ready] = useTranslation('product', { keyPrefix: "create_combo_modal" });
    const { deleteItem } = useContext(context) as WarehouseComboProductsContextType;
    const [, forceUpdate] = useReducer(x => x + 1, 0);
    const handleInputChange = (obj, e) => {
        const newQuantity = Number(e.target.value);
        if (!isNaN(newQuantity)) {
            obj.qty = newQuantity;
        } else {
            obj.qty = 1;
        }
        if (obj.qty === 0) {
            obj.qty = 1;
        }
    };

    const onAddUnit = (value) => {
        let temp = new CountingUnitQuantityModel()
        temp.counting_unit_id = value.counting_unit.id;
        temp.counting_unit_name = value.counting_unit.name;
        temp.qty = value.quantity;
        item.quantity = [...item.quantity, temp]
    }

    const onRemoveUnit = (obj) => {
        item.quantity = item.quantity.filter(x => x.counting_unit_id !== obj.counting_unit_id)
    }

    let dataUnit: ICountingUnit[] = [];
    item.counting_units.forEach((temp) => {
        if (!item?.quantity.find(x => x.counting_unit_id === temp.id)) {
            dataUnit.push(temp)
        }
    })

    return <div className="flex flex-row border-b px-3 py-2 w-full">
        <div className="flex flex-row space-x-2 w-2/3 items-center py-2 flex-none" >
            {item.product_image_ids && item.product_image_ids?.length > 0 ?
                <ImageView id={item.product_image_ids[0]} className="w-16 h-9 flex-none" />
                :
                <div className="w-16 h-9 flex justify-center items-center flex-none">
                    <img src={"/images/logo.png"} />
                </div>
            }
            <div className="flex flex-col">
                <span className="font-medium line-clamp-1">{item.product_name}</span>
                <span className="text-xs text-gray-700">SKU: {item.product_sku}</span>
            </div>
        </div>
        <div className="flex items-center flex-none flex-row justify-between w-1/3">
            <div className="flex flex-col items-start">
                {item?.quantity?.map((obj, i) =>
                    <div key={Math.random()} className="flex flex-col items-center">
                        <div className="flex space-x-1">
                            <input
                                className="focus:outline-none border-b w-10 text-center bg-transparent"
                                value={obj.qty || 0}
                                onChange={(e) => {
                                    handleInputChange(obj, e)
                                }}
                            />
                            <span>{obj.counting_unit_name}</span>
                            <button onClick={() => onRemoveUnit(obj)}>
                                <IconBase icon="close-outline" size={16} color={Colors.gray[500]} />
                            </button>
                        </div>
                    </div>
                )}
                {dataUnit.length > 0 &&
                    <DropdownAddUnit data={dataUnit}
                        onSelect={onAddUnit}
                    />
                }
            </div>

            <ButtonIcon
                onClick={() => deleteItem(item)}
                icon="delete-outline"
                size="xs"
            />
        </div>
    </div>
})