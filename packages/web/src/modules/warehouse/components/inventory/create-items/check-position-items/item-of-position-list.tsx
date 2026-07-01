import classNames from "classnames";
import { WarehouseLocationModel } from "core-model";
import { useCreateInventorysContext } from "core-modules";
import { INVENTORY_STATUS, InventoryPositionModel } from "core-server";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { CheckBox } from "web-components";

interface Iprop {
    item: WarehouseLocationModel
}


export const ItemOfPositionList = observer(({ item }: Iprop) => {
    const [t, i18n, ready] = useTranslation('inventory', { keyPrefix: 'create_inventory' });
    const { data } = useCreateInventorysContext()
    const handleChange = (object: WarehouseLocationModel) => {
        if (!!data.positions.find((position) => position.id == object.id)!) {
            data.positions = data.positions.filter(e => e.id != object.id)
        } else {
            let newPosition = { ...new InventoryPositionModel() }
            Object.assign(newPosition, { ...object })
            data.positions = [...data.positions, newPosition]
        }
    }

    return (
        <div className={classNames("w-full h-12", { "bg-blue-50": !!data.positions.find((position) => position.id == item.id)! })}>
            <div className="w-full h-full flex flex-row space-x-2.5 px-3 py-2 border-b-[1px]">
                <CheckBox primary disabled={data.step != INVENTORY_STATUS.STATUS_NEW} onChange={() => handleChange(item)} checked={!!data.positions.find((position) => position.id == item.id)!} />
                <div className="flex flex-col justify-center space-y-1">
                    <span className="text-lmd font-medium text-black">{t("position")} {item?.warehouse?.name}</span>
                    <span className="text-lxs">{"Không có sản phẩm"}</span>
                </div>
            </div>
        </div >
    )
})