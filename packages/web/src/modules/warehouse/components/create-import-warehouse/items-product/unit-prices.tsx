import { currencyFormat, currencyFormatToInt } from "core-common";
import { INVENTORY_IMPORT_STATUS } from "core-model";
import { useCreateImportWarehousesContext } from "core-modules";
import { IQuantityCompound, OrderWarehouseModelExtend, ProductImportExtends } from "core-server";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { isNumeric } from "web-common";
import { IconBase } from "web-components";

interface Iprop {
    itemUnit: IQuantityCompound
    parent: ProductImportExtends
    rootParent?: OrderWarehouseModelExtend
}

export const UnitPriceItem = observer(({ itemUnit, parent }: Iprop) => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });
    const { data } = useCreateImportWarehousesContext();

    const deleteUnitComboFromProduct = (object: ProductImportExtends, element: IQuantityCompound) => {
        if (data.step == INVENTORY_IMPORT_STATUS.STATUS_NEW) {
            object.expected_quantity = object.expected_quantity.filter(el => el != element)
        }
        if (data.step != INVENTORY_IMPORT_STATUS.STATUS_NEW) {
            object.real_quanity = object.real_quanity.filter(el => el != element)
        }
    }

    const onChangePrices = (value) => {
        let intreger = currencyFormatToInt(value)
        if (isNumeric(intreger)) {
            itemUnit.price = intreger
        } else {
            itemUnit.price = 0
        }
        return itemUnit.price
    }


    const onChangeQty = (value) => {
        if (isNumeric(value)) {
            itemUnit.quantity = Number(value)
        } else {
            itemUnit.quantity = 0
        }
        return itemUnit.quantity
    }


    return (
        <div className="flex flex-row pt-2 flex-1 justify-end items-start">
            <div className="flex flex-col w-[160px] space-y-1">
                <div className="flex flex-row items-center space-x-1.5">
                    <input className="focus:outline-none group2-hover:bg-transparent bg-transparent focus w-10 border-b text-right"
                        value={itemUnit.quantity}
                        onChange={(e) => {
                            onChangeQty(e.target.value)
                        }}
                        disabled={data.step === INVENTORY_IMPORT_STATUS.STATUS_FINISHED ? true : false}
                    />
                    <span className="text-lmd line-clamp-1 text-gray-500">{itemUnit.unit?.name}</span>
                </div>
                {data.isCheckValidate && itemUnit.error_qty_min && <span className=' font-normal text-lsm text-red-300'>{t(itemUnit.error_qty_min)}</span>}
            </div>
            <div className="flex flex-col items-end space-y-1 w-[160px]">
                <input className="focus:outline outline-none bg-transparent border-b w-[100px] text-right translate-x-0"
                    value={currencyFormat(itemUnit.price)}
                    onChange={(e) => {
                        onChangePrices(e.target.value)
                    }}
                    disabled={data.step === INVENTORY_IMPORT_STATUS.STATUS_FINISHED ? true : false}
                />
                {data.isCheckValidate && itemUnit.error_price_min && <span className=' font-normal text-lsm text-red-300 translate-x-0'>{t(itemUnit.error_price_min)}</span>}

            </div>
            <div className="w-[150px] flex-col flex  ">
                <input contentEditable={false} className="focus:outline-none group2-hover:bg-transparent bg-transparent hover:none text-right"
                    value={currencyFormat(itemUnit.totalAmount)}
                    onChange={() => { }}
                    disabled={data.step === INVENTORY_IMPORT_STATUS.STATUS_FINISHED ? true : false}
                />
            </div>
            <button className="group2-hover:visible group2-hover:text-baseGray-60 group2-focus-within:visible invisible w-10"
                onClick={() => deleteUnitComboFromProduct(parent, itemUnit)}>
                <IconBase icon="delete-outline" size={16} color={Colors.gray[500]} />
            </button>
        </div>
    );
})