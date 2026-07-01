import { Tooltip } from "antd";
import { LevelExtendModel, TrackerModel } from "core-model";
import moment from "moment";
import { useEffect, useState } from "react";

interface IProps {
    title?: string;
    onUpdateLevel?: (item, index?: number) => void;
    statusLevel?: "1" | "2" | "3";
    activeLevelId?: number;
    disabled?: boolean;
    tracker?: TrackerModel
}
export const ItemChipContact = ({ disabled, statusLevel, onUpdateLevel, activeLevelId, tracker }: IProps) => {
    const [activeId, setActiveId] = useState<number | undefined>();
    useEffect(() => {
        if (activeLevelId) {
            setActiveId(activeLevelId)
        }
    }, [activeLevelId])


    const onChangeUpdateLevel = (item, index) => {
        onUpdateLevel && onUpdateLevel(item, index)
    }

    const itemLevelStatus1 = (item: LevelExtendModel, index) => {
        let backgroundColor = '';
        let borderWidth = '';
        let borderColor = "transparent";
        let color = '';
        let hoverText = '';
        let hoverBg = '';

        if (!disabled) {
            color = 'black';
            borderWidth = 'border'
            borderColor = 'border-gray-200';
            backgroundColor = 'bg-white';
            hoverText = 'text-white';
            hoverBg = 'bg-blue-600';
        }
        if (disabled || item.disabled) {
            color = 'text-gray-500';
            backgroundColor = 'bg-gray-100';
        }
        if (item.id === activeId) {
            color = 'text-blue-600';
            backgroundColor = 'bg-blue-100';
        }
        return <button
            key={index}
            disabled={item.disabled || disabled}
            onClick={() => onChangeUpdateLevel(item, index)}
            className={(`flex flex-row rounded items-center px-2 space-x-[1px] 
                ${backgroundColor} ${borderWidth} ${borderColor} hover:${hoverBg} ${color} hover:${hoverText}`)}
        >
            <Tooltip title={item.name}>
                <span className="">
                    {item.short_name}
                </span>
            </Tooltip>
        </button>

    }

    const itemLevelStatus2 = (item: LevelExtendModel, index) => {
        let backgroundColor = '';
        let borderWidth = '';
        let borderColor = "transparent";
        let color = '';
        let hoverText = '';
        let hoverBg = '';

        if (!disabled) {
            color = 'black';
            borderWidth = 'border'
            borderColor = 'border-gray-200';
            backgroundColor = 'bg-white';
            hoverText = 'text-white';
            hoverBg = 'bg-blue-600';
        }
        if (disabled || item.disabled) {
            color = 'text-gray-500';
            backgroundColor = 'bg-gray-100';
        }
        if (item.id === activeId) {
            color = 'text-blue-600';
            backgroundColor = 'bg-blue-100';
        }
        return <button
            key={index}
            disabled={item.disabled || disabled}
            onClick={() => onChangeUpdateLevel(item, index)}
            className={(`flex flex-row rounded items-center px-2 space-x-[1px] max-w-[295px] line-clamp-1 truncate
                ${backgroundColor} ${borderWidth} ${borderColor} hover:${hoverBg} ${color} hover:${hoverText}`)}
        >
            <Tooltip title={item.name}>
                <span className="">
                    {item.name}
                </span>
            </Tooltip>
        </button>
    }

    const itemLevelStatus3 = (item: LevelExtendModel, index) => {
        let backgroundColor = '';
        let borderWidth = '';
        let borderColor = "transparent";
        let color = '';
        let hoverText = '';
        let hoverBg = '';
        let time = '';
        if (activeLevelId == item.id) {
            let listActiveCurrentDate = tracker?.level_histories?.filter((i) => i.to_level_id == activeLevelId);
            if (listActiveCurrentDate && listActiveCurrentDate.length > 0) {
                let theLatestDate = (Math.max(...listActiveCurrentDate.map(e => new Date(e.created_at!).getTime())));
                time = moment(theLatestDate).format('DD/MM/YYYY HH:mm:ss');
            }
        }
        if (activeLevelId != item.id) {
            let listActiveCurrentDate = tracker?.level_histories?.filter((i) => i.to_level_id == item.id);
            if (listActiveCurrentDate && listActiveCurrentDate.length > 0) {
                let theLatestDate = (Math.max(...listActiveCurrentDate.map(e => new Date(e.created_at!).getTime())));
                time = moment(theLatestDate).format('DD/MM/YYYY HH:mm:ss');
            }
        }

        if (!disabled) {
            color = 'black';
            borderWidth = 'border'
            borderColor = 'border-gray-200';
            backgroundColor = 'bg-white';
            hoverText = 'text-white';
            hoverBg = 'bg-blue-600';
        }
        if (disabled || item.disabled) {
            color = 'text-gray-500';
            backgroundColor = 'bg-gray-100';
        }
        if (item.id === activeId) {
            color = 'text-blue-600';
            backgroundColor = 'bg-blue-100';
        }
        return <button
            key={index}
            disabled={item.disabled || disabled}
            onClick={() => onChangeUpdateLevel(item, index)}
            className={(`flex flex-col rounded items-center justify-center px-2 space-x-[1px]
                ${backgroundColor} ${borderWidth} ${borderColor} hover:${hoverBg} ${color} hover:${hoverText}`)}
        >
            <span className="">{item.name}</span>
            <span className="text-xs">
                {time ? time : '--/--/----'}
            </span>
        </button>
    }

    return (
        <div className="w-full">
            <div className='w-full flex flex-wrap py-2 gap-x-3 gap-y-2'>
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