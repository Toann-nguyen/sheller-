import classNames from "classnames";
import { currencyFormat, getColorFromId } from "core-common";
import { FollowKPIUserModel, OptionKPIModel } from "core-model";
import { useFollowKPISaleContext, useManagementFollowKPISaleContext } from "core-modules";
import { observer } from "mobx-react";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { hideLoading, showLoading } from "web-common";
import { IconBase } from "web-components";
interface ItemPersonalKPIProps {
    kpi: OptionKPIModel;
}
export const ItemOptionKPI = observer(({ kpi }: ItemPersonalKPIProps) => {
    const { data, getDataPersonal } = useFollowKPISaleContext();
    const [t] = useTranslation("kpi", { keyPrefix: "follow_kpi" });
    const [open, setOpen] = useState(false);
    const [users, setUsers] = useState<FollowKPIUserModel[]>([]);
    const { isRefreshing } = useManagementFollowKPISaleContext()
    useEffect(() => {
        if (isRefreshing) {
            getDataWithId();
        }
    }, [isRefreshing])

    const getDataWithId = async () => {
        showLoading();
        let res = await getDataPersonal(kpi.id!);
        hideLoading();
        if (res.Status) {
            setUsers(res.Data.data?.users);
        }
    }

    const toggle = () => {
        setOpen(!open);
        if (open) {
        } else {
            getDataWithId();
        }
    }

    return <div className="flex flex-col">
        <div className={classNames("flex flex-row w-full ",
            { "border-b": !open || users.length === 0 },
        )}>
            <div className="h-10 w-[323px] sticky left-0 border-l flex-none flex flex-row items-center space-x-1 px-3 ">
                <button onClick={() => toggle()}>
                    <IconBase icon={!open ? "arrowright" : "arrowdown"} size={16} />
                </button>

                <IconBase icon="KPI-outline" size={16} color={"currentColor"} />
                <span>{kpi.name}</span>
            </div>
            <div className="flex flex-row items-center">

            </div>
        </div>
        {users.length > 0 && open &&
            users.map((user, i) =>
                <div key={i} className="flex flex-row w-full items-center">
                    <div className="flex-none sticky px-3 bg-white left-0 w-[323px] h-[64px] border-x border-y flex flex-row items-center space-x-1">
                        <div className="w-9 h-9 flex-none flex justify-center items-center text-white rounded-full text-[24px] font-medium"
                            style={{ backgroundColor: getColorFromId(user.user_id!) }}>
                            <span>{user?.fullname.charAt(0)}</span>
                        </div>
                        <span className="text-lmd text-center font-medium">{user?.fullname}</span>
                    </div>
                    <div className="flex flex-row items-center">
                        {data.criterias.map((criteria, i) =>
                            <div key={i} className="flex flex-row">
                                {data.dataTimeColumn?.map((time, k) =>
                                    <ItemResult key={k} time={time} criterias={user.criterias} criteria={criteria} />
                                )}
                            </div>
                        )}
                    </div>
                </div>
            )}
        {users.length === 0 && open &&
            <div className="w-full h-[100px] flex flex-row justify-center items-center">
                <span className="text-gray-500">{t("no_data")}</span>
            </div>
        }
    </div>
})
interface ItemResultProps {
    criterias: any;
    criteria: any;
    time: any;
}
const ItemResult = observer(({ criteria, criterias, time }: ItemResultProps) => {
    let criteriaResult = criterias.find((x: any) => x.id === criteria.id);
    let result = criteriaResult?.time.find((x: any) => x.start_date === time.start && x.end_date === time.end);

    let backgroundColor = "";
    if (result?.levels && result?.levels.length === 1) {
        if (result?.levels[0].percent_complete >= 100)
            backgroundColor = "bg-green-100";
        else
            backgroundColor = "bg-red-50";
    }

    return <div
        className={classNames("w-[125px] h-[64px] flex-none flex flex-col justify-center items-center border-r border-y " + backgroundColor)}>
        <span>{currencyFormat(result?.total_quantity)}</span>
        {result?.levels?.slice(0, 2)?.map((level: any, i: number) =>
            <div key={i} className="flex flex-row space-x-1 items-center">
                <span>{level?.level_name}</span>
                <span>-</span>
                <span className={classNames({
                    "text-green-400": level?.percent_complete >= 100,
                    "text-red-300": level?.percent_complete < 100
                })}>{level?.percent_complete}%</span>
            </div>
        )}
    </div>
})