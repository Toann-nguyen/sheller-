import { CURRENCY_MONEY } from "core-assets";
import { currencyFormat, getColorFromId } from "core-common";
import { AllocateKPIModel } from "core-model";
import moment from "moment";
import { useTranslation } from "react-i18next";
import { IconBase } from "web-components";

interface IProps {
    item: AllocateKPIModel;
}

export const ItemViewEmployee = ({ item }: IProps) => {
    const [t] = useTranslation("kpi", { keyPrefix: "allocate" });
    console.log("item", item)
    return <div className="relative flex flex-row w-full p-3 space-x-3 bg-blue-50 rounded">
        <div className={"w-[60px] h-[60px] justify-center items-center flex rounded-full text-white font-medium text-[36px] flex-none"}
            style={{ backgroundColor: getColorFromId(item.id!) }}
        >
            <span>{item.fullname?.charAt(0).toLocaleUpperCase()}</span>
        </div>
        <div className="flex flex-col space-y-1 w-1/2">
            <span className="font-medium">{item.fullname} ({item.username}) - {item.position}</span>
            <div className="flex flex-row space-x-2">
                <IconBase icon="clock-outline" size={16} color={"currentColor"} />
                <span className="text-lmd">{t("join_date")}: {item.created_at}</span>
            </div>
            <div className="flex flex-row space-x-2">
                <IconBase icon="clock-outline" size={16} color={"currentColor"} />
                <span className="text-lmd">{t("official_day")}: {moment(item.official_date).isValid() ? moment(item.official_date).format('DD/MM/YYYY') : item.official_date}</span>
            </div>
            <div className="flex flex-row space-x-2">
                <IconBase icon="id-outline" size={16} color={"currentColor"} />
                <span className="text-lmd">{t("staff_code")}: {item.id}</span>
            </div>
        </div>
        <div className="flex flex-col space-y-1 w-1/2">
            <span className="font-medium h-5">{" "}</span>
            <div className="flex flex-row space-x-2">
                <IconBase icon="target-outline" size={16} color={"currentColor"} />
                <span className="text-lmd">{t("revenue_target")}: {currencyFormat(item.kpi?.revenue_target || 0)} {CURRENCY_MONEY.VND}</span>
            </div>
            <div className="flex flex-row space-x-2">
                <IconBase icon="level-outline" size={16} color={"currentColor"} />
                <span className="text-lmd">{item.level?.level_name}</span>
            </div>
            <div className="flex flex-row space-x-2">
                <IconBase icon="KPI-outline" size={16} color={"currentColor"} />
                <span className="text-lmd">{item.kpi?.name}</span>
            </div>
        </div>
        <div className="flex flex-col justify-center items-center w-1/4">
            {item.is_active &&
                <div className="px-3 py-1 bg-blue-100 text-blue-600 rounded-full">
                    <span className="text-lmd font-medium">{t("active")}</span>
                </div>
            }
            {!item.is_active &&
                <div className="px-3 py-1 bg-red-50 text-red-400 rounded-full">
                    <span className="text-lmd font-medium">{t("inactive")}</span>
                </div>
            }
        </div>
    </div>
}