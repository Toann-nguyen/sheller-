import { Dropdown } from "antd"
import { useConversitionRateContext } from "core-modules"
import { observer } from "mobx-react"
import moment from "moment"
import { useTranslation } from "react-i18next"
import { IconBase } from "web-components"
import { ItemConversition } from "../../components/conversition-rate/item-conversition"

export const TableConversitionRate = observer(() => {
    const { data } = useConversitionRateContext()
    const { t, } = useTranslation("ratio-change-report");
    return (
        <div className='relative flex flex-col h-full overflow-y-auto' style={{ minHeight: 0 }}>
            <div className="w-full flex flex-row" >
                <div className="min-w-[161px] sticky left-0 z-10 bg-white border-gray-100">
                    <div className="flex flex-col sticky top-0 bg-white">
                        <div className="min-w-[161px]  bg-white border-b h-[40px] border-r">
                        </div>
                        <div className="w-full h-10 flex items-center justify-center border-b border-gray-100 border-r">
                            <Dropdown
                                menu={{
                                    style: { maxHeight: '300px', overflowY: 'auto' },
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
                        <div className="w-full h-[28px] border-r flex items-center justify-center border-b border-gray-100">
                            <span className="text-lmd text-green-500 font-medium">{t("medium").toLocaleUpperCase()}</span>
                        </div>
                    </div>
                    {Object.keys(data.rowData).map((item, index) => (
                        <div key={index} className="w-full h-[28px] border-r flex items-center justify-center border-b border-gray-100">
                            <span>{moment(item).format('DD/MM/YYYY')}</span>
                        </div>
                    ))}
                </div>
                <ItemConversition />
            </div>

        </div>
    )
})

