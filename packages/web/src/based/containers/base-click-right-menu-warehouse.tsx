import { IQuantityExportCompound } from "core-server";
import { useTranslation } from "react-i18next";

interface IProps {
    item: any
    actionExclude?: number[]
}


export const BaseClickRightMenuWarehouse1 = ({ item, actionExclude }: IProps) => {
    const [t] = useTranslation("common");

    const onSelectOption1 = () => {
        item.real_qty_export = item.qty_export?.map((object) => {
            let newOject = new IQuantityExportCompound()
            newOject.quantity = object.quantity,
                newOject.unit = object.unit
            return newOject
        })
        item.quality_export = t("quantity_quality_good")!
    }

    const onSelectOption2 = () => {

        item.real_qty_export = item.qty_export?.map((object) => {
            let newOject = new IQuantityExportCompound()
            newOject.quantity = object.quantity,
                newOject.unit = object.unit
            return newOject
        })
    }

    const onSelectOption3 = () => {

        item.quality_export = t("quality_good")!
    }

    const onSelectOption4 = () => {
        item.quality_export = t("quality_bad")!
    }

    const onReset = () => {

        item.real_qty_export = item.real_qty_export?.map((object) => {
            let newOject = new IQuantityExportCompound()
            newOject.quantity = 1,
                newOject.unit = object.unit
            return newOject
        })
        item.quality_export = undefined;
    }

    let items = [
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

    if (actionExclude && actionExclude.length > 0) {
        items = items.filter(item => !actionExclude.includes(Number(item.key)))
    }
   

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