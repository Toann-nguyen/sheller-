import { IQuantityModel, InventoryProductModel } from "core-server";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";

interface Iprops {
    item: InventoryProductModel
}

export const ClickRightMenuCheckOrder = observer(({ item }: Iprops) => {
    const [t, i18n, ready] = useTranslation('inventory', { keyPrefix: 'create_inventory' });

    const onSelectOption1 = () => {
        item.real_qty_checking = item.expected_quantity.map(el => {
            return Object.assign(new IQuantityModel(), el)
        })
        item.quality = t("Sufficient_quantity_and_quality_assurance")!
    }

    const onSelectOption2 = () => {
        item.real_qty_checking = item.expected_quantity.map(el => {
            return Object.assign(new IQuantityModel(), el)
        })
    }

    const onSelectOption3 = () => {
        item.quality = t("bad_quality")!
    }

    const onSelectOption4 = () => {
        item.quality = t("good_quality")!
    }

    const onReset = () => {
        let newRealQtyChecking = { ...item.expected_quantity![0], quantity: 0 }
        item.real_qty_checking = [newRealQtyChecking]
        item.quality = ""
        item.isChosePosition = 0
        item.positions = []
    }

    const items = [
        {
            key: "0",
            label: t("Sufficient_quantity_and_quality_assurance"),
        },
        {
            key: "1",
            label: t("Sufficient_quantity"),
        },
        {
            key: "2",
            label: t("bad_quality"),
        },
        {
            key: "3",
            label: t("good_quality"),
        },
        {
            key: "4",
            label: t("Reset_values"),
        }
    ]
    const onHandle = (id) => {

        if (id == "0") {
            onSelectOption1()
        } else if (id == "1") {
            onSelectOption2()
        } else if (id == "2") {
            onSelectOption3()
        } else if (id == "3") {
            onSelectOption4()
        } else if (id == "4") {
            onReset()
        }
    }

    return <div className=" w-[230px] flex flex-col  delay-150  bg-white border transition-all duration-300">
        {items.map(temp =>
            <button onClick={() => onHandle(temp.key)} className="p-2 border-b text-start">{temp.label}</button>
        )}
    </div>
})