import { currencyFormat } from "core-common";
import { IQuantityCompound, OrderWarehouseModelExtend, ProductImportExtends } from "core-server";
import { observer } from "mobx-react";
import { Colors } from "web-assets";
import { IconBase } from "web-components";

interface Iprop {
    itemUnit: IQuantityCompound
    parent: ProductImportExtends
    rootParent?: OrderWarehouseModelExtend
}


export const UnitPrice = observer(({ itemUnit, }: Iprop) => {
    return (
        <div className="flex flex-row pt-2 justify-end">
            <div className="flex flex-col w-[160px] space-y-1">
                <div className="flex flex-row items-center space-x-1.5">
                    <input className="focus:outline-none group2-hover:bg-transparent  focus w-10 border-b text-right"
                        value={(itemUnit.quantity)}
                        disabled
                    />

                    <span className="text-lmd line-clamp-1 text-gray-500">{itemUnit.unit?.name}</span>
                </div>
            </div>
            <div className="flex flex-col items-end space-y-1 w-[150px]">
                <input className="focus:outline-none group2-hover:bg-transparent border-b w-[100px] text-right"
                    value={currencyFormat(itemUnit.price)}
                    disabled
                />
            </div>
            <div className="w-[150px] flex justify-end">
                <input contentEditable={false} className="focus:outline-none group2-hover:bg-transparent hover:none text-right"
                    value={currencyFormat(itemUnit.totalAmount)}
                    disabled
                />
            </div>
            <button className="group2-hover:visible group2-hover:text-baseGray-60 group2-focus-within:visible invisible w-10">
                <IconBase icon="delete-outline" size={16} color={Colors.gray[500]} />
            </button>
        </div>
    );
})