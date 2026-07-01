import { InventoryProductModel } from "core-server";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";

interface Iprops {
    item: InventoryProductModel
}

export const ClickRightMenuCheckProduct = observer(({ item }: Iprops) => {
    const [t, i18n, ready] = useTranslation('inventory', { keyPrefix: 'create_inventory' });
    const onSelectOption1 = () => {
        item.real_qty_checking.map(el => {
            el.quantity = 0
        })
        item.quality = t("product_not_found") as string
    }

    const onSelectOption2 = () => {
        item.quality = t("bad_quality") as string
    }

    const onSelectOption3 = () => {
        item.quality = t("good_quality") as string
    }

    const items = [
        {
            key: "0",
            label: t("product_not_found"),
        },
        {
            key: "1",
            label: t("bad_quality"),
        },
        {
            key: "2",
            label: t("good_quality"),
        },
    ]
    const onHandle = (id) => {

        if (id == "0") {
            onSelectOption1()
        } else if (id == "1") {
            onSelectOption2()
        } else if (id == "2") {
            onSelectOption3()
        }
    }

    return <div className=" w-[230px] flex flex-col  delay-150  bg-white border transition-all duration-300">
        {items.map(temp =>
            <button onClick={() => onHandle(temp.key)} className="p-2 border-b text-start">{temp.label}</button>
        )}
    </div>
})