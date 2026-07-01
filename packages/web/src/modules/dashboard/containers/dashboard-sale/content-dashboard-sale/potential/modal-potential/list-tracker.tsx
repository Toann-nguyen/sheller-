import { Dropdown } from "antd";
import classNames from "classnames";
import { LeadLevelSetModel, PotentialLevelSetModel } from "core-model";
import { AddvanceSettingAPI, DashboardAPI } from "core-server";
import { observer } from "mobx-react";
import { forwardRef, useEffect, useImperativeHandle, useReducer, useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { IconBase, Toast } from "web-components";

interface IProps {
    viewType: "full" | "hide";
    type?: "lead" | "customer";
}
export const ListTrackerlDashboardSale = observer(forwardRef(({ viewType, type }: IProps, ref) => {
    const [t,] = useTranslation("dashboard", { keyPrefix: "potential" });
    const [levels, setLevels] = useState<LeadLevelSetModel[]>([])
    const [dataLevelSet, setDataLevelSet] = useState<PotentialLevelSetModel[]>([])
    useEffect(() => {
        AddvanceSettingAPI.getListLevelSet({ page: 1, limit: 100 }).then(res => {
            if (res.Status) {
                setLevels(res.Data.data);
            }
        })
    }, [])

    useEffect(() => {
        DashboardAPI.getPotential({
            type: type === "customer" ? "customer" : "lead"
        }).then(res => {
            if (res.Status) {
                let temps = res.Data.data.map((item) => {
                    return {
                        ...item,
                        level_potential: type === "customer" ? item.customer_level_potential : item.lead_level_potential
                    }
                })
                setDataLevelSet(temps);
            }
        })
    }, [])

    const onConfirm = async (): Promise<any> => {
        let check = true;
        dataLevelSet.forEach((item) => {
            if (!item.level_potential || item.level_potential?.length == 0) {
                check = false;
            }
        })
        if (!check) {
            Toast(t("please_choose_level_tracker"), "error")
            return;
        }
        let param = {
            sale_potential_levels: dataLevelSet.map((item) => {

                return {
                    tracker_id: item.tracker?.id,
                    customer_level_ids: type === "customer" ? item.level_potential : undefined,
                    lead_level_ids: type !== "customer" ? item.level_potential : undefined,
                }
            })
        }
        let res = await DashboardAPI.updatePotential(param);
        if (res.Status) {
            return res;
        }
        return res;
    }

    useImperativeHandle(ref, () => ({
        onConfirm,
    }));

    const onDeleteItem = (item: PotentialLevelSetModel) => {
        setDataLevelSet([...dataLevelSet.filter(x => x.tracker?.id !== item.tracker?.id)])
    }
    console.log('dataLevelSet', dataLevelSet)
    return <div className="p-4 flex flex-col gap-y-2">
        {dataLevelSet?.map((item, index) =>
            <ItemTracker levels={levels} key={index} item={item} viewType={viewType} dataLevelSet={dataLevelSet} onDelete={onDeleteItem} />
        )}
        <div>
            <button className="flex flex-row items-center space-x-1 justify-start"
                onClick={() => {
                    setDataLevelSet([...dataLevelSet, new PotentialLevelSetModel()])
                }}
            >
                <IconBase icon="add-outline" size={16} color={Colors.blue[400]} />
                <span className="text-blue-400">{t("add")}</span>
            </button>
        </div>
    </div>
}));
interface IItemTracker {
    levels: LeadLevelSetModel[];
    item: PotentialLevelSetModel;
    viewType: "full" | "hide"
    dataLevelSet: PotentialLevelSetModel[];
    onDelete: (item: PotentialLevelSetModel) => void

}
const ItemTracker = observer(({ levels, item, viewType, dataLevelSet, onDelete }: IItemTracker) => {
    const [t,] = useTranslation("dashboard", { keyPrefix: "potential" });
    const [, forceUpdate] = useReducer(x => x + 1, 0)
    const [isOpen, setOpen] = useState<boolean>(false);
    const renderDropdown = () => {
        return <div className="bg-white flex flex-col h-[200px] shadow-lg border overflow-y-auto">
            {levels.filter(x => !dataLevelSet.some(b => x.id === b.tracker?.id)).map((level, index) =>
                <div key={index}
                    onClick={(e) => {
                        item.tracker = level;
                        if (level.id !== item.tracker.id) {
                            item.level_potential = [];
                        }
                        setOpen(false)
                    }}
                    className="px-3 py-2 cursor-pointer hover:bg-gray-50">
                    <span>{level.name}</span>
                </div>
            )}
        </div>
    }

    return <div className="border group rounded p-4 flex flex-col space-y-2">
        <div className="flex flex-row items-center space-x-2">
            <span>{t("tracker")}:</span>
            <Dropdown
                open={isOpen}
                trigger={['click']}
                dropdownRender={renderDropdown}
                onOpenChange={(open) => setOpen(open)}
            >
                <div className="border-b w-full">
                    {item.tracker?.name ?
                        <span>{item.tracker?.name}</span>
                        :
                        <span className="text-gray-400">{t("choose")}</span>
                    }
                    <IconBase icon="arrowdown" size={16} color={Colors.gray[500]} />
                </div>
            </Dropdown>
            <button
                onClick={() => onDelete(item)}
                className="group-hover:visible invisible hover:text-red-300 text-gray-500">
                <IconBase icon="delete-outline" size={16} color={"currentColor"} />
            </button>
        </div>
        <div className="flex flex-row flex-wrap gap-2">
            {item.tracker?.levels.map((level, index) =>
                <div key={index}
                    onClick={(e) => {
                        if (item.level_potential?.find(x => x === level.id)) {
                            item.level_potential = item.level_potential?.filter(x => x !== level.id)
                        } else {
                            item.level_potential = [...item?.level_potential || [], level.id!]
                        }
                        forceUpdate()
                    }}
                    className={classNames("hover:border-orange-400 px-3 h-6 border rounded cursor-pointer flex flex-row items-center space-x-1",
                        { "border-orange-400 text-orange-400": item.level_potential?.find(x => x === level.id) }
                    )}>
                    <span>{viewType === "full" ? level.name : level.short_name}</span>
                    {item.level_potential?.find(x => x === level.id) &&
                        <IconBase icon="crown" size={16} color={Colors.orange[400]} />
                    }
                </div>
            )}
        </div>
    </div>
})