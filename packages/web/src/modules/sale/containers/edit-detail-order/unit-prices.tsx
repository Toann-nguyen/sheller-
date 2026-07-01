import { currencyFormat, currencyFormatToInt } from "core-common";
import { useEditDetailOrderContext } from "core-modules";
import { IQuantityCompound, ProductInContractModel } from "core-server";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { isNumeric } from "web-common";
import { IconBase } from "web-components";

interface Iprop {
    itemUnit: IQuantityCompound
    parent: ProductInContractModel;

}

export const UnitPriceItem = observer(({ itemUnit, parent }: Iprop) => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });
    const { data } = useEditDetailOrderContext();

    const deleteUnitComboFromProduct = (object: ProductInContractModel, element: IQuantityCompound) => {
        object.expected_quantity = object.expected_quantity.filter(el => el != element)
    }


    const onChangeQty = (value) => {
        if (isNumeric(value)) {
            itemUnit.quantity = Number(value)
        } else {
            itemUnit.quantity = 0
        }
        return itemUnit.quantity
    };
    const onChangePrices = (value) => {
        let intreger = currencyFormatToInt(value)
        if (isNumeric(intreger)) {
            itemUnit.price = intreger
        } else {
            itemUnit.price = 0
        }
        return itemUnit.price
    }

    // const price = parent.price_settings && parent.price_settings!.find(p => p.counting_unit_id == itemUnit.unit!.id);
    // if (price) itemUnit.price = price.price;

    return (
        <div className="flex flex-row w-full">
            <div className="flex flex-row w-4/12 justify-end items-end">
                <span className="text-lmd line-clamp-1 text-gray-500">{itemUnit.unit?.name}</span>
                <IconBase icon="arrowdown" size={16} />
            </div>
            <div className="flex flex-col w-4/12 items-end">
                <input className="  focus:outline-none group2-hover:bg-transparent bg-transparent w-[50%] border-b text-right"
                    value={itemUnit.quantity}
                    onChange={(e) => {
                        onChangeQty(e.target.value)
                    }}
                />
                {itemUnit.error_qty_min && <span className=' font-normal text-lsm text-red-300'>{t(itemUnit.error_qty_min)}</span>}
            </div>
            <div className="flex flex-col w-4/12 items-end">
                <input className=" border-b focus:outline outline-none bg-transparent  w-[50%] text-right translate-x-0"
                    value={currencyFormat(itemUnit?.price)}
                    onChange={(e) => {
                        onChangePrices(e.target.value)
                    }}
                />
                {itemUnit.error_price_min && <span className=' font-normal text-lsm text-red-300 translate-x-0'>{t(itemUnit.error_price_min)}</span>}
            </div>
            <div className="w-4/12 flex justify-end">
                <input contentEditable={false}
                    className="focus:outline-none group2-hover:bg-transparent bg-transparent hover:none text-right"
                    value={currencyFormat(itemUnit.totalAmount)}
                    onChange={() => { }}
                />
            </div>
            <div className=" pl-2 w-10">
                {parent.expected_quantity.length >= 2 && <button className="group2-hover:visible group2-hover:text-baseGray-60 group2-focus-within:visible invisible"
                    onClick={() => deleteUnitComboFromProduct(parent, itemUnit)}>
                    <IconBase icon="delete-outline" size={16} color={Colors.gray[500]} />
                </button>}
            </div>


        </div>
    );
})