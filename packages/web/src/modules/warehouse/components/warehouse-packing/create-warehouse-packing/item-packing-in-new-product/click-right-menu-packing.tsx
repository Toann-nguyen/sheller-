import { Quantity } from "core-server";
import { useTranslation } from "react-i18next";

export const ClickRightMenuPacking = ({ item }) => {
    const [t] = useTranslation("common");

    const onSelectOption1 = () => {
        item.real_qty = item.expected_qty.map(temp => {
            const realQtyItem = new Quantity();
            realQtyItem.qty = temp.qty;
            realQtyItem.counting_unit_id = temp.counting_unit_id;
            realQtyItem.counting_unit_name = temp.counting_unit_name;
            return realQtyItem;
        });
        item.quality = t("quantity_quality_good")!
    }

    const onSelectOption2 = () => {

        item.real_qty = item.expected_qty.map(temp => {
            const realQtyItem = new Quantity();
            realQtyItem.qty = temp.qty;
            realQtyItem.counting_unit_id = temp.counting_unit_id;
            realQtyItem.counting_unit_name = temp.counting_unit_name;
            return realQtyItem;
        });
    }

    const onSelectOption3 = () => {

        item.quality = t("quality_good")!
    }

    const onSelectOption4 = () => {
        item.quality = t("quality_bad")!
    }

    const onReset = () => {

        item.real_qty = item.expected_qty.map(temp => {
            const realQtyItem = new Quantity();
            realQtyItem.qty = 0;
            realQtyItem.counting_unit_id = temp.counting_unit_id;
            realQtyItem.counting_unit_name = temp.counting_unit_name;
            return realQtyItem;
        });
        item.quality = '';
    }

    const items = [
        {
            key: "0",
            label: t("quantity_quality_good"),
        },
        {
            key: "1",
            label: t("quantity_good"),
        },
        {
            key: "2",
            label: t("quality_good"),
        },
        {
            key: "3",
            label: t("quality_bad"),
        },
        {
            key: "4",
            label: t("reset_value"),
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