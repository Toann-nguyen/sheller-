import { Dropdown } from "antd";
import classNames from "classnames";
import { useConversitionRateContext } from "core-modules";
import { observer } from "mobx-react";
import { useReducer, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { ButtonBase, IconBase } from "web-components";
import { FilterAdvancedConversition } from "./filter-advanced";

let dataFilter = [
    {
        id: 1,
        value: 3,
    },
    {
        id: 2,
        value: 7,
    },
    {
        id: 3,
        value: 14,
    },
];

export const FilterCycleSelectContainer = observer(() => {
    const { t } = useTranslation("ratio-change-report");
    const { data } = useConversitionRateContext();
    const [isOpen, setOpen] = useState(false)
    const [isFilter, setIsFilter] = useState<boolean>(false)
    const inputRef = useRef<any>(undefined);
    const [, forceUpdate] = useReducer(x => x + 1, 0);

    const renderDropdown = () => {
        return <div className="flex flex-col w-[227px] border shadow-lg bg-white p-2 space-y-4">
            <div className="w-full flex flex-row justify-between">
                <input ref={inputRef} className="focus:outline-none border-b w-[105px]"
                    placeholder={t("enter_date")!}
                    autoFocus
                />
                <ButtonBase className="" label={t("apply")!} size="xs" template="ActionBlue"
                    onClick={() => {
                        if (isNaN(inputRef.current.value)) {
                            inputRef.current.value = "";
                            return;
                        }
                        if (data.viewType.includes(Number(inputRef.current.value))) return;
                        if (dataFilter.find(item => item.value === Number(inputRef.current.value))) return;
                        data.viewType = [...data.viewType, Number(inputRef.current.value)];
                        dataFilter = [...dataFilter, { id: Math.random(), value: Number(inputRef.current.value) }].sort((a, b) => a.value - b.value);
                        inputRef.current.value = "";
                        forceUpdate();
                    }}
                />
            </div>
            <span className="text-lxs text-gray-500 ">{t("notes")}</span>
        </div>
    }

    return (
        <div className="w-full flex flex-col">
            <div className='flex justify-between w-full h-auto px-3 border-b-[1px] border-gray-100 py-2'>
                <div className="flex flex-col space-y-1">
                    <div className="flex flex-row items-center space-x-2">
                        <div className="flex flex-row space-x-1 items-center">
                            <IconBase icon='tracker-outline' size={14} color={Colors.gray[500]} />
                            <span className='text-lmd text-gray-500'>{t("tracker")}:</span>
                        </div>

                        <Dropdown
                            trigger={['click']}

                            menu={{
                                style: { maxHeight: '300px', overflowY: 'auto' },
                                selectedKeys: [String(data.filter.tracker_id)],
                                items: data.dataGroupTrackers.map((item) => {
                                    return {
                                        key: item.id,
                                        label: item.name,
                                        onClick: () => {
                                            data.filter.tracker_id = item.id;
                                        }
                                    }
                                })
                            }}
                        >
                            <div className="cursor-pointer flex flex-row items-center bg-blue-50 rounded-full px-3 py-2 space-x-1">
                                <span className='text-lmd text-blue-600 font-medium'>{data.dataGroupTrackers.find(item => item.id == data.filter.tracker_id)?.name}</span>
                                <IconBase icon='arrowdown' size={16} color={Colors.blue[600]} />
                            </div>
                        </Dropdown>
                    </div>
                    <div className='flex flex-row items-center mb-2'>
                        <IconBase icon='reload1-outline' size={16} color={Colors.gray[500]} />
                        <span className='text-lmd text-gray-500 ml-[2px] mr-3'>{t('cycle')}:</span>
                        <div className='flex flex-row items-center space-x-2'>
                            {dataFilter.map((item, index) => (
                                <button
                                    key={index}
                                    className={classNames(
                                        'flex items-center space-x-1 justify-center py-1 px-2.5 rounded-full',
                                        { 'bg-gray-100': !data.viewType.includes(item.value) },
                                        { 'bg-blue-50': data.viewType.includes(item.value) }
                                    )}
                                    onClick={() => {
                                        if (data.viewType.includes(item.value)) {
                                            data.viewType = data.viewType.filter((x) => x !== item.value);
                                        } else {
                                            data.viewType.push(item.value);
                                        }
                                    }}
                                >
                                    <span
                                        className={classNames(
                                            'text-lmd ',
                                            { 'text-gray-500': !data.viewType.includes(item.value) },
                                            { 'text-blue-600 font-medium': data.viewType.includes(item.value) }
                                        )}
                                    >
                                        {item.value} {t("date")}
                                    </span>
                                    {item.value !== 3 && item.value !== 7 && item.value !== 14 &&
                                        <button onClick={() => {
                                            data.viewType = data.viewType.filter((x) => x !== item.value);
                                            dataFilter = dataFilter.filter((x) => x.value !== item.value);
                                        }}>
                                            <IconBase icon="close-outline" size={16} color={Colors.blue[600]} />
                                        </button>
                                    }
                                </button>
                            ))}

                            <Dropdown dropdownRender={renderDropdown} trigger={["click"]}
                                placement="bottomCenter"
                                open={isOpen}
                                onOpenChange={(open) => {
                                    setOpen(open)

                                }}
                            >
                                <button className="flex items-center justify-center p-0.5 px-[10px] rounded-full border-blue-400 border"
                                    onClick={(e) => {
                                        setOpen(!isOpen)
                                        e.stopPropagation()
                                    }}>
                                    <span className="text-blue-500">{t("add_date")}</span>
                                </button>
                            </Dropdown>
                        </div>
                    </div>
                </div>
                <button onClick={() => setIsFilter(!isFilter)}>
                    {isFilter ? <IconBase icon="filter" size={"20px"} /> : <IconBase icon="filter-outline" size={"20px"} />}
                </button>
            </div>
            {isFilter && <FilterAdvancedConversition />}
        </div >
    );
});
