import { useTranslation } from "react-i18next";

export const BaseClickRightMenuQuality = ({ item }) => {
    const [t] = useTranslation("common");

    const items = [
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
        if (id == "2") {
            item.quality = t("quality_good")!
        } else if (id == "3") {
            item.quality = t("quality_bad")!
        } else if (id == "4") {
            item.quality = undefined;
        }
    }

    return <div className=" w-[230px] flex flex-col  delay-150  bg-white border transition-all duration-300">
        {items.map(temp =>
            <button onClick={() => onHandle(temp.key)} className="p-2 border-b text-start">{temp.label}</button>
        )}
    </div>
}