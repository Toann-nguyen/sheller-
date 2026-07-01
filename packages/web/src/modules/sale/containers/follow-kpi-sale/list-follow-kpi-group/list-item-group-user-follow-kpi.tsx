import { useFollowKPISaleContext } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { FilterFollowKPISale } from "../filter-follow-kpi";
import { HeaderFollowKPIGroup } from "./header-follow-kpi-group";
import { ItemGroupKPI } from "./item-group-kpi";
interface IProp {
    frequency: number;
}
export const ListItemGroupUserFollowKPI = observer(({ frequency }: IProp) => {
    const [t] = useTranslation("kpi", { keyPrefix: "follow_kpi" });
    const { data } = useFollowKPISaleContext();
    return (
        <div className="w-full h-full flex flex-col space-y-2">
            <FilterFollowKPISale type='group' frequency={frequency} />
            <div className='flex flex-col h-full overflow-x-auto overflow-y-auto relative'>
                <HeaderFollowKPIGroup frequency={frequency} />
                <div className="flex flex-col w-full h-full">
                    {data.dataGroupKPIs.length === 0 &&
                        <div className="flex justify-center items-center min-h-[500px] text-gray-500">{t("no_data")}</div>
                    }
                    {data.dataGroupKPIs.length > 0 && data.dataGroupKPIs.map((item, index) => (
                        <ItemGroupKPI key={index} group={item} />
                    ))}
                </div>
            </div>
        </div>
    );
});