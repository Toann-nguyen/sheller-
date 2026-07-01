import { Tooltip } from "antd";
import classNames from "classnames";
import { LeadLevelSetModel, LevelExtendModel } from "core-model";
import { useHookContacts } from "core-modules";
import { useMemo, useRef } from "react";
import { shorturnStringByLength } from "web-common";

interface IProps {
    statusLevel?: "1" | "2" | "3" | "4";
    tracker?: LeadLevelSetModel
}

interface GroupParentLevelStructure {
    parent: LevelExtendModel;
    children: LevelExtendModel[];
}

export const ListLevelContact = ({ statusLevel, tracker }: IProps) => {
    const { trackerSelected, filter, onRefresh } = useHookContacts();
    const orderCurrentRef = useRef<any>(null);

    const listGroupParent = useMemo(() => {
        let listGroupParent: GroupParentLevelStructure[] = [];
        tracker?.levels?.forEach((level) => {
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
    }, [tracker])


    const onChangeLvel = (item) => {
        let arr: any[] = filter.level_ids ? filter.level_ids?.split(',') : [];
        if (arr?.find(x => x === String(item.id))) {
            filter.level_ids = arr.filter(x => x !== String(item.id)).join(',');
        } else {
            filter.level_ids = [...arr, String(item.id)].join(',');
        }
        onRefresh();
    }

    const onCheckParentLevel = (item: GroupParentLevelStructure) => {
        let arr: any[] = filter.level_ids ? filter.level_ids?.split(',') : [];
        let arrChild: any[] = item.children.map(x => x.id);
        let groupParentAndChild = [item.parent.id, ...arrChild];
        // console.log(groupParentAndChild)
        // console.log(arr)
        if (arr.includes(String(item.parent.id))) {
            filter.level_ids = arr.filter(x => !groupParentAndChild.includes(Number(x))).join(',');
        }
        else {
            filter.level_ids = [...arr, ...groupParentAndChild].join(',');
        }
        onRefresh();
    }

    const checkIdInlevelLeadString = (id?: number) => {
        let arr: any[] = filter.level_ids ? filter.level_ids?.split(',') : [];
        return arr?.find(x => x === String(id));
    }


    const itemLevelStatus1 = (item: GroupParentLevelStructure, index) => {
        return <div
            key={index}
            className={classNames(`flex flex-row py-1.5 p-3 space-x-[1px] rounded-sm border border-blue-100`,
                { "bg-blue-50": checkIdInlevelLeadString(item.parent.id) },
                { "bg-none": !checkIdInlevelLeadString(item.parent.id) }
            )}
        >
            <div
                onClick={() => onCheckParentLevel(item)}
                className="flex items-center cursor-pointer gap-2 text-lmd h-full">
                <Tooltip
                    color="white"
                    title={<>
                        <div className="text-gray-700">
                            <span className="">{item.parent?.short_name} </span>
                            <span className="">{" - " + item.parent.name}</span>
                        </div>
                    </>
                    }
                >
                    <span className="font-medium text-blue-600 ">{item.parent.short_name}</span>
                </Tooltip>
                {item.children.length > 0 && <div className="border-l  border-blue-100 h-full w-[1px]"></div>}
                {item.children.length > 0 && <div className="flex flex-row space-x-1.5">
                    {item.children.map((child, index) =>
                        <div className={
                            classNames(
                                "cursor-pointer rounded-md hover:bg-blue-100 hover:text-blue-600",
                                { "py-1 px-2.5 bg-blue-100 text-blue-600": checkIdInlevelLeadString(child.id) },
                                { "py-1 px-2.5 bg-gray-100 text-gray-500": !checkIdInlevelLeadString(child.id) }
                            )
                        }
                            onClick={(e) => {
                                e.stopPropagation()
                                onChangeLvel(child)
                            }
                            }
                            key={index}>
                            <Tooltip
                                color="white"
                                title={<>
                                    <div className="text-gray-700">
                                        <span className="">{child?.short_name} </span>
                                        <span className="">{" - " + child.name}</span>
                                    </div>
                                </>
                                }
                            >
                                {child?.short_name}
                            </Tooltip>

                        </div>
                    )}
                </div>}
            </div>
        </div >
    }

    const itemLevelStatus2 = (item: GroupParentLevelStructure, index) => {
        return <div
            key={index}
            className={classNames(`flex flex-row p-3 space-x-[1px] rounded-sm border border-blue-100`,
                { "bg-blue-50": checkIdInlevelLeadString(item.parent.id) },
                { "bg-none": !checkIdInlevelLeadString(item.parent.id) }
            )}
        >
            <div className={classNames("flex flex-col gap-2 text-lmd h-full",
            )}
                onClick={() => onCheckParentLevel(item)}
            >
                <span className="inline-flex font-medium text-blue-600 cursor-pointer">{item.parent?.short_name ? item.parent?.short_name + " " + "-" : ""} {item.parent.name}</span>
                {item.children.length > 0 && <div className="flex flex-row gap-1.5 flex-wrap">
                    {item.children.map((child, index) =>
                        <div className={
                            classNames(
                                "cursor-pointer rounded-md hover:bg-blue-100 hover:text-blue-600",
                                { "py-1 px-2.5 bg-blue-100 text-blue-600": checkIdInlevelLeadString(child.id) },
                                { "py-1 px-2.5 bg-gray-100 text-gray-500": !checkIdInlevelLeadString(child.id) }
                            )
                        }
                            onClick={(e) => {
                                e.stopPropagation()
                                onChangeLvel(child)
                            }
                            }
                            key={index}>
                            {child.name && child.name?.length > 40 ? <Tooltip
                                color="white"
                                title={<>
                                    <div className="text-gray-700">
                                        <span className="">{child?.short_name} </span>
                                        <span className="">{" - " + child.name}</span>
                                    </div>
                                </>
                                }
                            >{child?.short_name ? child?.short_name + " " + "-" : ""}  {shorturnStringByLength(child.name || "", 40)}
                            </Tooltip>
                                :
                                <span>{child?.short_name ? child?.short_name + " " + "-" : ""} {shorturnStringByLength(child.name || "", 40)}</span>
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
                {listGroupParent?.map((item, index) =>
                    <>
                        {statusLevel === '1' && itemLevelStatus1(item, index)}
                        {statusLevel === '2' && itemLevelStatus2(item, index)}
                    </>
                )}
            </div>
        </div>
    );
}