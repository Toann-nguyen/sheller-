import { AdministrativeUnit } from "core-model";
import { useCreateGeographyContext } from "core-modules";
import { observer } from "mobx-react";
import { useEffect } from "react";
import { useTranslation } from "react-i18next";

export const ListNewProvinceAdding = observer(() => {
    const [t, i18n, ready] = useTranslation('geography');
    const { data } = useCreateGeographyContext()

    useEffect(() => {
        if (data.provinces_added_lists && data.provinces_added_lists?.length == 0) {
            for (let i = 0; i < 3; i++) {
                data.provinces_added_lists = [...data.provinces_added_lists || [], new AdministrativeUnit()]
            }
        }
    }, [])

    const hasEmptyProperties = (obj, ...properties) => {
        return properties.every(prop => obj[prop] !== null && obj[prop] !== undefined && obj[prop] !== "");
    }

    const checkAllRowFillValue = () => {
        const allObjectsValid = data.provinces_added_lists?.every(obj =>
            hasEmptyProperties(obj, 'province_name', 'province_gso_id')
        );
        return allObjectsValid
    }

    const onBlurAddNewRow = () => {
        let checkAllRowFill = checkAllRowFillValue()
        if (checkAllRowFill) {
            data.provinces_added_lists = [...data.provinces_added_lists || [], new AdministrativeUnit()]
        }
    }

    return (
        <div className="w-full">
            <div className="flex flex-row ">
                <div className="flex flex-row items-center border-l px-2 h-[40px] flex-[4] justify-start border-b border-gray-100">
                    <span className="text-lmd font-medium">{t("province")}</span>
                </div>
                <div className="flex flex-row items-center border-l px-2 h-[40px] flex-1 justify-center border-b border-gray-100">
                    <span className="text-lmd font-medium">{t("gso_code")}</span>
                </div>
                <div className="flex flex-row items-center border-x px-2 h-[40px] flex-[1.5] justify-center border-b border-gray-100">
                    <span className="text-lmd font-medium">{t("time_zone")}</span>
                </div>
            </div>
            <div className="flex flex-col w-full">
                {data.provinces_added_lists?.map((item, index) => (
                    <div key={index} className="w-full flex flex-row">
                        <input
                            onBlur={() => onBlurAddNewRow()}
                            className="outline-none border-l px-2 border-b border-gray-100 w-full h-[40px] flex-[4] "
                            value={item.province_name || ""}
                            onChange={(e) => item.province_name = (e.target.value)}
                        />
                        <input
                            onBlur={() => onBlurAddNewRow()}
                            className="outline-none w-full flex-1 h-[40px] px-2 border-l border-b border-gray-100"
                            value={item.province_gso_id || ""}
                            onChange={(e) => item.province_gso_id = e.target.value}
                        />
                        <div className="flex flex-row items-center border-x px-2 h-[40px] flex-[1.5] justify-start border-b border-gray-100">
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
})