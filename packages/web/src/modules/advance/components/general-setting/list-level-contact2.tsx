import { Spin, Tooltip } from "antd";
import classNames from "classnames";
import { LeadLevelSetModel, LeadLevelStatus, LevelExtendModel } from "core-model";
import { AddvanceSettingAPI } from "core-server";
import { useMemo, useRef, useState } from "react";
import { shorturnStringByLength } from "web-common";

interface IProps {
    trackerId?: number | string
    disabled?: boolean
    levelId?: number | string
    onSelect: (item: LeadLevelStatus) => void
}

interface GroupParentLevelStructure {
    parent: LevelExtendModel;
    children: LevelExtendModel[];
}

export const ListLevelContact = ({
    trackerId,
    disabled,
    levelId,
    onSelect,
}: IProps) => {
    const orderCurrentRef = useRef<any>(null);
    const [trackderDetail, setTrackerDetail] = useState<LeadLevelSetModel | undefined>(undefined)
    const [loading, setLoading] = useState(false)

    useMemo(async () => {
        let tracker: LeadLevelSetModel | undefined = undefined
        if (trackerId) {
            setLoading(true)
            let resApi = await AddvanceSettingAPI.getDetailLevelSet(
                trackerId
            )
            if (resApi.Status) {
                setTrackerDetail(resApi.Data.data)
            }
            setLoading(false)
        }

        return tracker;
    }, [trackerId])

    const listGroupParent = useMemo(() => {
        let listGroupParent: GroupParentLevelStructure[] = [];
        trackderDetail?.levels?.forEach((level) => {
            if (level?.lead_level_parent_id === null) {
                listGroupParent.push({
                    parent: level,
                    children: []
                })
            } else {
                let parent = listGroupParent.find((group) => group.parent?.id === level?.lead_level_parent_id)
                if (parent) {
                    parent.children.push(level)
                }
            }
        })
        return listGroupParent;
    }, [trackderDetail])


    const onChangeLvel = (item) => {
        onSelect && onSelect(item)
    }

    const onCheckParentLevel = (item: GroupParentLevelStructure) => {
        onSelect && onSelect(item.parent)
    }



    const itemLevelStatus2 = (item: GroupParentLevelStructure, index: number) => {
        return <div
            key={index}
            className={classNames(`flex flex-row p-3 space-x-[1px] rounded-sm border border-blue-100`,
                { "bg-blue-50": levelId === item.parent.id },
                { "bg-none": levelId !== item.parent.id }
            )}
        >
            <div className={classNames("flex flex-col gap-2 text-lmd h-full",
            )}
                onClick={() =>
                    item.children.length == 0 && onCheckParentLevel(item)
                }
            >
                <span className={classNames(
                    "inline-flex font-medium text-blue-600",
                    { "cursor-not-allowed": item.children.length > 0 },
                    { "cursor-pointer": item.children.length == 0 }
                )

                }>{item.parent.name}</span>
                {item.children.length > 0 && <div className="flex flex-row gap-1.5 flex-wrap">
                    {item.children.map((child, i) =>
                        <div
                            className={
                                classNames(
                                    "cursor-pointer rounded-md hover:bg-blue-100 hover:text-blue-600",
                                    { "py-1 px-2.5 bg-blue-100 text-blue-600": levelId === child.id },
                                    { "py-1 px-2.5 bg-gray-100 border  text-gray-500": levelId !== child.id },
                                )
                            }
                            onClick={(e) => {
                                e.stopPropagation()
                                onChangeLvel(child)
                            }
                            }
                            key={i}>
                            {child.name && child.name?.length > 40 ? <Tooltip
                                color="white"
                                title={<>
                                    <div className="text-gray-700">
                                        <span className="">{child.short_name} </span>
                                        <span className="">{" - " + child.name}</span>
                                    </div>
                                </>
                                }
                            > {shorturnStringByLength(child.name || "", 40)}</Tooltip>
                                :
                                <span>{shorturnStringByLength(child.name || "", 40)}</span>
                            }
                        </div>
                    )}
                </div>}
            </div>
        </div >
    }
    return (
        <div className="w-full">
            <div className={classNames("w-full flex flex-wrap gap-x-2 gap-y-2")}>
                {!loading && listGroupParent.map((item, index) => itemLevelStatus2(item, index))}
                {loading && <div>
                    <Spin />
                </div>
                }

            </div>
        </div>
    );
}