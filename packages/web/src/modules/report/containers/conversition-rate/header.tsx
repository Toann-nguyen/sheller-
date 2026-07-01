import { Dropdown } from "antd";
import { useConversitionRateContext } from "core-modules";
import { observer } from "mobx-react";
import moment from "moment";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { ButtonAdd, DatePickerCustom, IconBase } from "web-components";
export const HeaderConversitionRate = observer(() => {
    const { t, } = useTranslation("ratio-change-report");
    const { data, onRefresh } = useConversitionRateContext()
    const dataFilter = [
        {
            key: "created_at",
            label: t("created_at"),
        },
        {
            key: "assign_date",
            label: t("assign_date"),
        },
        {
            key: "level_transition_date",
            label: t("level_transition_date"),
        },
    ]
    return <div className='h-[52px] px-3 flex justify-between items-center border-b flex-none border-gray-100'>
        <span className='text-llg text-black font-medium'>{t('header')}</span>
        <div className='flex flex-row space-x-4 items-center'>
            <div className='flex flex-row space-x-4 items-center'>
                <div className='flex flex-row space-x-4 h-[42px] bg-gray-50 px-3'>
                    <div className='flex flex-row items-center space-x-1'>
                        <IconBase icon='detail-3' size={'16px'} />
                        <Dropdown
                            trigger={['click']}
                            menu={{
                                onClick: (e) => { data.filter.type = e.key as any },
                                selectedKeys: [String(data.filter.type)],
                                items: dataFilter
                            }}

                        >
                            <div className="cursor-pointer flex flex-row items-center space-x-1">
                                <span className='text-lmd font-medium'>{t(dataFilter.find(item => item.key == data.filter.type)!.label)}</span>
                                <IconBase icon='arrowdown' size={12} color={Colors.blue[600]} />
                            </div>
                        </Dropdown>
                    </div>
                    <DatePickerCustom
                        onChange={(start, end) => {
                            data.filter!.start = start
                            data.filter!.end = end
                            onRefresh()
                        }}
                        startDate={moment(data.filter?.start, 'DD-MM-YYYY')}
                        endDate={moment(data.filter?.end, 'DD-MM-YYYY')}
                    />
                </div>
            </div>
            <ButtonAdd
                iconLeft={"download-outline"}
                label={t("export_report")!}
                template='ActionBlueOutline'
                onClick={() => { }}
            />
        </div>
    </div>
})