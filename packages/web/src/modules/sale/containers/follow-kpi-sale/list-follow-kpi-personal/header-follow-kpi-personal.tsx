// HeaderFollowKPIPersonal.js
import { useFollowKPISaleContext } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
interface IProp {
    frequency: number;
}
export const HeaderFollowKPIPersonal = observer(({ frequency }: IProp) => {
    const [t] = useTranslation("kpi", { keyPrefix: "follow_kpi" });
    const { data } = useFollowKPISaleContext();
    const renderColumn = (item) => {
        if (frequency === 1) {
            return <span>{t("week")} {item.weekNumber}</span>
        }
        if (frequency === 2) {
            return <span>{t("month")} {item.monthNumber}</span>
        }
        if (frequency === 3) {
            return <span>{t("quarter")} {item.quarterNumber}</span>
        }
        if (frequency === 4) {
            return <span>{t("year")} {item.yearNumber}</span>
        }
        return <div />
    }
    return (
        <div className="flex flex-row sticky top-0 z-10 bg-white">
            <div className="sticky left-0 z-20 bg-white flex-none w-[323px] h-20 border px-3 flex items-center">
                <span className="text-lmd text-center font-medium">{t("staff")}</span>
            </div>
            <div className="flex flex-row w-full">
                {data.criterias.map((criteria, i) => (
                    <div key={i} className="flex flex-col">
                        <div className="h-10 flex-none flex px-1 justify-center bg-white items-center w-full border border-l-0">
                            <span className="line-clamp-2 text-center text-lmd">{criteria.criteria_name}</span>
                        </div>
                        <div className="flex flex-row">
                            {data.dataTimeColumn?.map((item, index) => (
                                <div key={index} className="min-w-[125px] w-auto bg-white h-10 flex justify-center items-center border-r border-b">
                                    {renderColumn(item)}
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
});
