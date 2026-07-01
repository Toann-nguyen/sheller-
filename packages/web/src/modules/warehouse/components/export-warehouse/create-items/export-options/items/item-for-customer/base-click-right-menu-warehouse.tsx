import { IQuantityExportCompound } from "core-server";
import { useTranslation } from "react-i18next";

interface IProps {
    item: any

}

export const BaseClickRightMenuWarehouse1 = ({ item }: IProps) => {
    const [t] = useTranslation("common");
    const onSelectOption1 = () => {
        item.real_qty_export = item.quantity?.map((object) => {
            let newOject = new IQuantityExportCompound()
            newOject.quantity = object.qty_ordered,
                newOject.unit = {
                    id: object.counting_unit_id,
                    name: object.counting_unit_name,
                }
            return newOject
        })
        item.quality_export = t("quantity_quality_good")!
    }

    const onSelectOption2 = () => {
        item.real_qty_export = item.quantity?.map((object) => {
            let newOject = new IQuantityExportCompound()
            newOject.quantity = object.qty_ordered,
                newOject.unit = {
                    id: object.counting_unit_id,
                    name: object.counting_unit_name,
                }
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
            newOject.quantity = 0;
            newOject.unit = object.unit
            return newOject
        })
        item.quality_export = undefined;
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