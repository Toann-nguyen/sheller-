import { useFollowKPISaleContext } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { FilterFollowKPISale } from "../filter-follow-kpi";
import { HeaderFollowKPIPersonal } from "./header-follow-kpi-personal";
import { ItemOptionKPI } from "./item-option-kpi";
interface IProp {
    frequency: number;
}
export const ListItemPersonalFollowKPI = observer(({ frequency }: IProp) => {
    const [t] = useTranslation("kpi", { keyPrefix: "follow_kpi" });
    const { data } = useFollowKPISaleContext();
    return (
        <div className="w-full h-full flex flex-col space-y-2">
            <FilterFollowKPISale type='personal' frequency={frequency} />
            <div className='flex flex-col h-full overflow-x-auto overflow-y-auto relative'>
                <HeaderFollowKPIPersonal frequency={frequency} />
                <div className="flex flex-col w-full h-full">
                    {data.dataKPIs.length === 0 &&
                        <div className="flex justify-center items-center min-h-[500px] text-gray-500">{t("no_data")}</div>
                    }
                    {data.dataKPIs.length > 0 && data.dataKPIs.map((item, index) => (
                        <ItemOptionKPI key={index} kpi={item} />
                    ))}
                </div>
            </div>
        </div>
    );
});