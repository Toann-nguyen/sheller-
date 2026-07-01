import { useFollowKPISaleContext } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
interface IProp {
    frequency: number;
}
export const HeaderFollowKPIGroup = observer(({ frequency }: IProp) => {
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
    return <div className="sticky z-10 top-0 bg-white flex flex-row w-full font-medium">
        <div className="sticky z-20 top-0 left-0 bg-white flex-none w-[323px] h-[80px] border px-3 flex flex-row items-center">
            <span className="text-lmd text-center font-medium">{t("kpi_team")}</span>
        </div>
        {data.criterias.map((criteria, i) =>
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
        )}
    </div>
});