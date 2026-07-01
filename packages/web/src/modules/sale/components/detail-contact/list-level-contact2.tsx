import { Tooltip } from "antd";
import classNames from "classnames";
import { LevelExtendModel, TrackerModel } from "core-model";
import { useContactDetailContext } from "core-modules";
import moment from "moment";
import { useEffect, useRef, useState } from "react";
import { isObject } from "web-common";

interface IProps {
    title?: string;
    trackerCurrent: TrackerModel;
    onUpdateLevel?: (item, index?: number) => void;
    statusLevel?: "1" | "2" | "3";
    activeLevelId?: number;
    tracker?: TrackerModel
}

export const ListLevelContact = ({ trackerCurrent, statusLevel, onUpdateLevel, activeLevelId, tracker }: IProps) => {
    const { trackersFormatted, trackers, continueTracker, type } = useContactDetailContext();
    const [listHistoryLevels, setListHistoryLevels] = useState<any[]>();
    const [listOrderHistoryLevels, setListOrderHistoryLevels] = useState<any[]>();

    const orderCurrentRef = useRef<any>(null);

    const onChangeUpdateLevel = (item, index) => {
        onUpdateLevel && onUpdateLevel(item, index)
    }

    useEffect(() => {
        getListHistoryLevels()
    }, [trackers, listHistoryLevels, trackerCurrent])

    // trackerCurrent?.tracker?.levels: Trả về mảng gồm đẩy đủ phần tử từ L1,L1.1, ..,L2,..,L3
    const getListHistoryLevels = () => {
        if (isObject(trackerCurrent)) {
            const listOrderHistoryLevels = getListOrderHistoryLevels(trackerCurrent?.tracker?.levels)
            orderCurrentRef.current = Math.max(...listOrderHistoryLevels)
            setListOrderHistoryLevels(listOrderHistoryLevels)
            setListHistoryLevels(trackerCurrent?.level_histories)
        }
    }

    // Lấy ra danh sách các sort_order của các level trong listHistoryLevels
    const getListOrderHistoryLevels = (listLevels) => {
        let output: any[] = [];
        listHistoryLevels?.forEach(e => {
            let itemLevel;
            if (type === "CONTACT") {
                itemLevel = listLevels?.find(item => item?.id === e?.to_lead_level_id)
            }
            if (type === "CUSTOMER") {
                itemLevel = listLevels?.find(item => item?.id === e?.to_level_id)
            }
            output = [...output, itemLevel?.sort_order]
        });
        return output?.sort((a, b) => a - b);
    }

    const getTypeItemLevelContact = (item) => {
        let output = 'default';
        if (orderCurrentRef?.current === null || orderCurrentRef?.current === undefined) return output
        if (item?.sort_order === orderCurrentRef.current) {
            output = 'current';
        }
        if (item?.sort_order > orderCurrentRef.current) {
            output = 'default';
        }
        if (item?.sort_order < orderCurrentRef.current) {
            if (listOrderHistoryLevels?.includes(item?.sort_order)) {
                output = 'passed';
            } else {
                output = 'disable';
            }
        }
        return output;
    }

    const renderStyleItemLevelContact = (type) => {
        switch (type) {
            case 'current':
                return 'bg-blue-100 text-blue-600 border-blue-100 border cursor-not-allowed';
            case 'passed':
                return 'bg-gray-100 text-blue-600 border-gray-100 border cursor-not-allowed';
            case 'disable':
                return 'bg-gray-100 text-gray-500 border-gray-100 border cursor-not-allowed';
            case 'default':
                return 'bg-white text-gray-700 border-gray-100 border ';
            default:
                return 'bg-white text-gray-700 border-gray-100 border';
        }
    }

    const CheckDateComponent = (date) => {
        const dateToCheck = moment(date);
        const currentYear = moment().year();

        const displayDate = dateToCheck.year() === currentYear
            ? dateToCheck.format('DD/MM')
            : dateToCheck.format('DD/MM/YYYY');

        return displayDate
    };

    const renderTimeHistoyLevel = (item) => {
        const typeCurrent = getTypeItemLevelContact(item);
        let itemHistory;
        if (type === 'CONTACT') {
            itemHistory = listHistoryLevels?.find((i) => i.to_lead_level_id == item.id);
        }
        if (type === 'CUSTOMER') {
            itemHistory = listHistoryLevels?.find((i) => i.to_level_id == item.id);
        }
        switch (typeCurrent) {
            case 'current':
                return <span className="text-lxs text-center w-full text-blue-300">{CheckDateComponent(itemHistory?.created_at)}</span>
            case 'passed':
                return <span className="text-lxs text-center w-full text-blue-300">{CheckDateComponent(itemHistory?.created_at)}</span>
            default:
                return <span className="text-lxs text-center w-full text-gray-500">{'--/--'}</span>
        }
    }
    const itemLevelStatus1 = (item: LevelExtendModel, index) => {
        return <button
            key={index}
            className={(`flex flex-row rounded items-center pl-2 py-1 space-x-[1px] border border-blue-100`)}
        >
            <div className="flex items-center">
                <div
                    onClick={() => { (getTypeItemLevelContact(item) === 'default' && (!item?.children || item?.children?.length === 0)) && onChangeUpdateLevel(item, index) }}
                    className={classNames(`font-medium text-blue-600 text-lmd  rounded-sm ${!item?.children || item?.children?.length === 0 ? renderStyleItemLevelContact(getTypeItemLevelContact(item)) : ''} `,
                        { "px-4 py-1 cursor-pointer flex flex-col gap-0.5": !item?.children || item?.children?.length === 0 },
                        { "px-1.5 py-1 cursor-not-allowed": item?.children && item?.children?.length > 0 }
                    )}
                >
                    {item.short_name}
                    {(!item?.children || item?.children?.length === 0) && renderTimeHistoyLevel(item)}
                </div>
                {item?.children && item?.children?.length > 0 && <div className="ml-1 w-[2px] h-[26px] border-r border-blue-200"></div>}
                <div className="flex items-center gap-1 px-1">
                    {item?.children?.map((it, idx) => {
                        return (
                            <div
                                key={idx}
                                onClick={() => {
                                    getTypeItemLevelContact(it) === 'default' && onChangeUpdateLevel(it, idx)
                                }}
                                className={`text-lmd flex flex-col gap-0.5 px-3 py-1 rounded-sm ${renderStyleItemLevelContact(getTypeItemLevelContact(it))}`}
                            >
                                <span>{it?.short_name}</span>
                                {renderTimeHistoyLevel(it)}
                            </div>
                        )
                    })}
                </div>
            </div>
        </button >
    }
    const itemLevelStatus2 = (item: LevelExtendModel, index) => {
        return <button
            key={index}
            className={(`flex flex-row rounded items-center pl-2 py-1 space-x-[1px] border border-blue-100`)}
        >
            <div className="flex items-center">
                <div
                    onClick={() => { (getTypeItemLevelContact(item) === 'default' && (!item?.children || item?.children?.length === 0)) && onChangeUpdateLevel(item, index) }}
                    className={classNames(`font-medium text-blue-600 text-lmd  rounded-sm ${!item?.children || item?.children?.length === 0 ? renderStyleItemLevelContact(getTypeItemLevelContact(item)) : ''} `,
                        { "px-4 py-1 cursor-pointer": !item?.children || item?.children?.length === 0 },
                        { "px-1.5 py-1 cursor-not-allowed": item?.children && item?.children?.length > 0 }
                    )}
                >
                    {item.short_name}
                </div>
                {item?.children && item?.children?.length > 0 && <div className="ml-1 w-[2px] h-[26px] border-r border-blue-200"></div>}
                <div className="flex items-center gap-1 px-1">
                    {item?.children?.map((it, idx) => {
                        return (
                            <div
                                key={idx}
                                onClick={() => {
                                    getTypeItemLevelContact(it) === 'default' && onChangeUpdateLevel(it, idx)
                                }}
                                className={`text-lmd px-3 py-1 rounded-sm ${renderStyleItemLevelContact(getTypeItemLevelContact(it))}`}
                            >
                                {it?.short_name}
                            </div>
                        )
                    })}
                </div>
            </div>
        </button >
    }

    const itemLevelStatus3 = (item: LevelExtendModel, index) => {

        return <>
            <div
                key={index}
                // disabled={item.disabled || disabled}
                className={(`w-auto max-w-[100%] flex flex-col flex-none rounded-sm space-x-[2px] border border-blue-100 p-3`)}
            >
                <Tooltip title={`${item?.short_name} - ${item.name}`} placement="topLeft">
                    <span className="text-blue-600 font-medium text-lmd ml-0.5">{item?.short_name} - {item.name}</span>
                </Tooltip>
                <div className="w-full flex justify-start items-center gap-2 flex-wrap mt-2">
                    {!item?.children || item?.children?.length === 0 &&
                        <button
                            onClick={() => { getTypeItemLevelContact(item) === 'default' && onChangeUpdateLevel(item, index) }}
                            className={classNames(`flex flex-col items-start gap-1 text-lmd px-3 py-1 rounded max-w-[260px] line-clamp-1 truncate ${renderStyleItemLevelContact(getTypeItemLevelContact(item))}`,
                                { "cursor-pointer": !item?.children || item?.children?.length === 0 },
                                { "cursor-not-allowed": item?.children && item?.children?.length > 0 }
                            )}
                        >
                            <span>{`${item?.short_name} - ${item.name}`.slice(0, 40)}{`${item?.short_name} - ${item.name}`?.length > 40 && "..."}</span>
                            {renderTimeHistoyLevel(item)}
                        </button>

                    }
                    {item?.children?.map((it, index) => (
                        <Tooltip key={index} title={`${it?.short_name} - ${it.name}`} placement="bottomLeft">
                            <button
                                onClick={() => onChangeUpdateLevel(it, index)}
                                className={`flex flex-col items-start gap-1 text-lmd px-3 py-1 rounded max-w-[260px] line-clamp-1 truncate ${renderStyleItemLevelContact(getTypeItemLevelContact(it))}`}
                            >
                                <span>{`${it?.short_name} - ${it.name}`.slice(0, 40)}{`${it?.short_name} - ${it.name}`?.length > 40 && "..."}</span>
                                {renderTimeHistoyLevel(it)}
                                {/* <span className="text-lxs text-center w-full">{time ? time : '--/--/----'}</span> */}
                            </button>
                        </Tooltip>
                    ))}
                </div>
            </div >
        </>
    }

    return (
        <div className="w-full">
            <div className={classNames("w-full flex flex-wrap py-2 gap-x-3 gap-y-2")}>
                {tracker?.tracker?.levels?.map((item, index) =>
                    <>
                        {statusLevel === '1' && itemLevelStatus1(item, index)}
                        {statusLevel === '2' && itemLevelStatus2(item, index)}
                        {statusLevel === '3' && itemLevelStatus3(item, index)}
                    </>
                )}
            </div>
        </div>
    );
}