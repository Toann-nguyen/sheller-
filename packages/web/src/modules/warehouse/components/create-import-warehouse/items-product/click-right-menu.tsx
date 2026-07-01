import { IQuantityCompound } from "core-server";
import { useTranslation } from "react-i18next";

export const BaseClickRightMenu = ({ item }) => {
    const [t] = useTranslation("common");

    const onSelectOption1 = () => {
        item.real_quanity = item.expected_quantity.map((object) => {
            let newOject = new IQuantityCompound()
            newOject.quantity = object.quantity,
                newOject.unit = object.unit,
                newOject.price = object.price
            return newOject
        })
        item.quality = t("quantity_quality_good")!
    }

    const onSelectOption2 = () => {

        item.real_quanity = item.expected_quantity.map((object) => {
            let newOject = new IQuantityCompound()
            newOject.quantity = object.quantity,
                newOject.unit = object.unit,
                newOject.price = object.price
            return newOject
        })
        item.quality = t("quantity_good")!
    }

    const onSelectOption3 = () => {

        item.quality = t("quality_good")!
    }

    const onSelectOption4 = () => {
        item.quality = t("quality_bad")!
    }

    const onReset = () => {

        item.real_quanity = item.real_quanity.map((object) => {
            let newOject = new IQuantityCompound()
            newOject.quantity = 0,
                newOject.unit = object.unit,
                newOject.price = 0
            return newOject
        })
        item.quality = undefined
    }

    const items = [
        {
            key: "0",
            label: t("quantity_quality_good"),
            onClick: () => onSelectOption1()
        },
        {
            key: "1",
            label: t("quantity_good"),
            onClick: () => onSelectOption2()
        },
        {
            key: "2",
            label: t("quality_good"),
            onClick: () => onSelectOption3()
        },
        {
            key: "3",
            label: t("quality_bad"),
            onClick: () => onSelectOption4()
        },
        {
            key: "4",
            label: t("reset_value"),
            onClick: () => onReset()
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
}