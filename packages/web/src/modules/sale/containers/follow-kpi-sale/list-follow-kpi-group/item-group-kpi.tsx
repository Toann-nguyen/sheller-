import classNames from "classnames";
import { currencyFormat, getColorFromId } from "core-common";
import { FollowKPIUserModel, GroupKPIWithFollowModel } from "core-model";
import { useFollowKPISaleContext, useManagementFollowKPISaleContext } from "core-modules";
import { observer } from "mobx-react";
import moment from "moment";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { hideLoading, showLoading } from "web-common";
import { IconBase } from "web-components";
interface IProp {
    group: GroupKPIWithFollowModel;
}
export const ItemGroupKPI = observer(({ group }: IProp) => {
    const { data, getDataGroup } = useFollowKPISaleContext();
    const [open, setOpen] = useState(false);
    const [users, setUsers] = useState<FollowKPIUserModel[]>([]);
    const { isRefreshing } = useManagementFollowKPISaleContext()
    const [t] = useTranslation("kpi", { keyPrefix: "follow_kpi" });
    useEffect(() => {
        if (isRefreshing) {
            getDataWithId();
        }
    }, [isRefreshing])

    const getDataWithId = async () => {
        showLoading();
        let res = await getDataGroup(group.id!);
        hideLoading();
        if (res.Status) {
            setUsers(res.Data.data);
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
        <div className="flex flex-row w-full bg-gray-50">
            <div className="flex-none sticky left-0 bg-gray-50 w-[323px] min-h-[64px] border-x border-b flex flex-row items-center">
                <div className="w-1/2 border-r h-full px-3 flex flex-row items-center">
                    <button onClick={() => toggle()}>
                        <IconBase icon={!open ? "arrowright" : "arrowdown"} size={16} />
                    </button>
                    <span className="text-lmd text-center font-medium">{group.name}</span>
                </div>
                <div className="w-1/2 h-full flex flex-col">
                    {group?.kpis?.map((item, i) =>
                        <div key={i} className={classNames("min-h-[64px] h-full flex flex-col justify-center px-3",
                            { "border-b ": group?.kpis!.length - 1 !== i }
                        )}>
                            <div className="flex flex-row space-x-2">
                                <IconBase icon="KPI-outline" size={16} />
                                <span className="text-lmd text-center">{item.name}</span>
                            </div>
                            <div className="flex flex-row space-x-2 text-gray-500">
                                <IconBase icon="detail-3" size={16} color={"currentColor"} />
                                <span className="text-lmd text-center">{moment(item.start_date).format('DD/MM')}-{moment(item.end_date).format('DD/MM')}</span>
                            </div>
                        </div>
                    )}
                </div>

            </div>
            <div className="flex flex-row items-center">
                {data.criterias.map((criteria, i) =>
                    <div key={i} className="flex flex-row">
                        {data.dataTimeColumn?.map((time, k) =>
                            <div key={k}>
                                {group.kpis && group.kpis?.length > 0 && group.kpis?.map((kpi, ix) =>
                                    <div key={ix} className={classNames("min-h-[64px] h-full flex flex-col justify-center",
                                        { "border-b ": group?.kpis!.length - 1 !== ix }
                                    )}>
                                        <ItemResultGroup criteria={criteria}
                                            criterias={data.criterias}
                                            time={time}
                                        />
                                    </div>
                                )}
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
        <div className="w-full h-full flex flex-col border-b">
            {users && users.length > 0 && open &&
                users.map((user, i) =>
                    <div key={i} className="flex flex-row w-full items-center">
                        <div className="flex-none sticky px-3 bg-white left-0 w-[323px] h-[64px] border-x border-y flex flex-row items-center space-x-1">

                            <div className="w-9 h-9 flex-none flex justify-center items-center text-white rounded-full text-[24px] font-medium"
                                style={{ backgroundColor: getColorFromId(user.user_id!) }}>
                                <span>{user?.fullname.charAt(0)}</span>
                            </div>
                            <div className="flex flex-col w-full">
                                <span className="text-lmd text-left font-medium">{user?.fullname}</span>
                                <div className="flex flex-row text-gray-700 items-center">
                                    <div className="flex flex-row items-center space-x-1 w-1/2">
                                        <IconBase icon="id-outline" size={16} color={Colors.gray[700]} />
                                        <span>{user?.user_code}</span>
                                    </div>
                                    <div className="flex flex-row items-center space-x-1">
                                        <IconBase icon="level-outline" size={16} color={Colors.gray[700]} />
                                        <span>{user?.level}</span>
                                    </div>
                                </div>
                            </div>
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
            {(!users || users.length === 0) && open &&
                <div className="flex flex-row w-full h-[100px] items-center justify-center">
                    <span>{t('no_data')}</span>
                </div>
            }
        </div>
    </div>
})

interface ItemResultGroupProps {
    criterias: any;
    criteria: any;
    time: any;
}
const ItemResultGroup = observer(({ criteria, criterias, time }: ItemResultGroupProps) => {
    // let criteriaResult = criterias.find((x: any) => x.id === criteria.id);
    // let result = criteriaResult?.time.find((x: any) => x.start_date === time.start && x.end_date === time.end);

    return <div
        className={classNames("w-[125px] bg-gray-50 h-full flex-none flex flex-col justify-center items-center border-r")}>
        {/* <span>{currencyFormat(result?.total_quantity)}</span> */}
        {/* {result?.levels?.slice(0, 2)?.map((level: any, i: number) =>
            <div key={i} className="flex flex-row space-x-1 items-center">
                <span>{level?.level_name}</span>
                <span>-</span>
                <span className={classNames({
                    "text-green-400": level?.percent_complete >= 100,
                    "text-red-300": level?.percent_complete < 100
                })}>{level?.percent_complete}%</span>
            </div>
        )} */}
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