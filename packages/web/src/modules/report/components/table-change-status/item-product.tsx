import { Dropdown } from "antd"
import classNames from "classnames"
import { useTableTransitionStateContext } from "core-modules"
import { observer } from "mobx-react"
import moment from "moment"
import { useTranslation } from "react-i18next"
import { IconBase } from "web-components"
import { HeaderLevelName } from "./header-level-name"

export const ItemProduct = observer(() => {
    const { data } = useTableTransitionStateContext()
    const { t, } = useTranslation("ratio-change-report");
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

    const renderRowLevel = (level, index, item) => {
        let itemsView = data.rowData[item];
        let temp = itemsView?.find((obj) => obj.id == level.id);
        return <div key={index} className="flex flex-col">
            {data.viewType.includes(1) &&
                <div className="flex w-[100px] h-[28px] items-center justify-center border-r border-b border-gray-100">
                    <span className="text-center "> {String(temp?.total_begin_of_day || 0)}</span>
                </div>
            }
            {data.viewType.includes(2) &&
                <div className="flex w-[100px] h-[28px] items-center justify-center border-r border-b border-gray-100">
                    <span className="text-center "> {String(temp?.total_from_records || 0)}</span>
                </div>
            }
            {data.viewType.includes(3) &&
                <div className="flex w-[100px] h-[28px] items-center justify-center border-r border-b border-gray-100">
                    <span className="text-center "> {String(temp?.total_end_of_day || 0)}</span>
                </div>
            }
        </div>
    }

    return (
        <div className='relative flex flex-col h-full overflow-y-auto' style={{ minHeight: 0 }}>
            <div className='z-10 sticky top-0 flex flex-row w-full border-b bg-gray-25 sti'>
                <div className="min-w-[161px] sticky left-0 z-10 bg-white h-[40px] flex justify-center items-center">
                    <Dropdown
                        menu={{
                            selectedKeys: [data.filter.listing_date_type],
                            items: [
                                {
                                    label: t("created_at"),
                                    key: "created_at"
                                },
                                {
                                    label: t("assign_date"),
                                    key: "assign_date"
                                }
                            ],
                            onClick: (e) => {
                                if (e.key) {
                                    data.filter.listing_date_type = e.key as any;
                                }
                            }
                        }}
                    >
                        <div className="cursor-pointer flex flex-row space-x-1 items-center">
                            <span className="text-lmd font-medium">{t("created_at")}</span>
                            <IconBase icon='arrowdown' size={12} />
                        </div>
                    </Dropdown>
                </div>
                <HeaderLevelName />
            </div>
            {Object.keys(data.rowData).map((item, index) => (
                <div key={index} className='flex flex-row w-full items-center'>
                    <div className="min-w-[161px] z-0 sticky left-0 bg-white border-r border-gray-100 flex">
                        <div className="w-4/5 flex justify-center items-center border-b">{moment(item).format("DD/MM/YYYY")}</div>
                        <div className="w-1/5 flex flex-col">
                            {dataFilter.map((obj, i) => (
                                <>
                                    {data.viewType.includes(obj.id) &&
                                        <div key={i} className={classNames("flex w-full h-[28px] items-center justify-center border-l border-b border-gray-100", {
                                        })}>
                                            <span className={classNames("w-2.5 h-2.5 flex-none rounded-full ",
                                                { "bg-red-400": obj.cycle == "red" },
                                                { "bg-blue-300 ": obj.cycle == "blue" },
                                                { "bg-yellow-400": obj.cycle == "yellow" },
                                                { "bg-green-300 ": obj.cycle == "green" },
                                            )} />
                                        </div>
                                    }
                                </>
                            ))}
                        </div>
                    </div>
                    <div className="flex flex-row">
                        {data.tableheader.map((level, idx) =>
                            renderRowLevel(level, idx, item)
                        )}
                    </div>
                </div>
            ))}
        </div>
    )
})