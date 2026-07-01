import { Dropdown } from "antd";
import classNames from "classnames";
import { useTableTransitionStateContext } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { IconBase } from "web-components";


export const FilterTableChangeStatusContainer = observer(() => {
    const { t } = useTranslation("table-change-status");
    const { data } = useTableTransitionStateContext()
    const dataFilter = [
        {
            id: 1,
            label: "have",
            cycle: "green"
        },
        {
            id: 2,
            label: "use",
            cycle: "yellow"
        },
        {
            id: 3,
            label: "still",
            cycle: "red"
        },
    ];
    return (
        <div className="w-full flex flex-col px-3 space-y-2 py-2">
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
            <div className='flex flex-row items-center space-x-2'>
                <div className="flex flex-row space-x-1 items-center">
                    <IconBase icon='diamond-outline' size={14} color={Colors.gray[500]} />
                    <span className='text-lmd text-gray-500'>{t('show')}:</span>
                </div>
                <div className='flex flex-row items-center space-x-2'>
                    {dataFilter.map((item, index) => (
                        <button
                            key={index}
                            className={classNames(
                                'flex items-center justify-center py-1 border px-[10px] rounded-full space-x-1',
                                { ' border-blue-400': data.viewType.includes(item.id) },
                                { 'bg-blue-50 border-transparent': !data.viewType.includes(item.id) }
                            )}
                            onClick={() => {
                                if (data.viewType.includes(item.id)) {
                                    if (data.viewType.length === 1) {
                                        return;
                                    }
                                    data.viewType = data.viewType.filter(x => x !== item.id)
                                } else
                                    data.viewType = [...data.viewType, item.id]
                            }}
                        >
                            <div className={classNames(" w-2.5 h-2.5 flex-none rounded-full",
                                { "bg-red-400": item.cycle == "red" },
                                { "bg-blue-300 ": item.cycle == "blue" },
                                { "bg-yellow-400": item.cycle == "yellow" },
                                { "bg-green-300 ": item.cycle == "green" },
                            )} />
                            <span
                                className={classNames(
                                    'text-lmd text-blue-600',
                                    { 'text-black': !data.viewType.includes(item.id) },
                                    { 'text-blue-600 font-medium': data.viewType.includes(item.id) }
                                )}
                            >
                                {t(item.label)}
                            </span>
                        </button>
                    ))}
                </div>
            </div>
        </div>

    );
});
