import { Dropdown } from "antd";
import { StatusFilterOrderProcess } from "core-assets";
import { useManagementProcessOrderContext } from "core-modules";
import { observer } from "mobx-react";
import moment from "moment";
import { useTranslation } from "react-i18next";
import { DatePickerCustom, IconBase } from "web-components";
export const ProcessingHeader = observer(() => {
    const [t, i18n, ready] = useTranslation('process_order', { keyPrefix: 'list' });
    const { filter } = useManagementProcessOrderContext();
    const items = [
        {
            key: StatusFilterOrderProcess.created_at,
            label: t('created_at'),
        },
        {
            key: StatusFilterOrderProcess.payment_date,
            label: t('payment_date'),
        },
    ];

    return (
        <div className="w-full h-12 flex flex-row flex-none items-center justify-between px-3 border-b">
            <span className="text-lg font-medium">{t("title")}</span>
            <div className="flex flex-row items-center space-x-3 justify-center bg-gray-50 h-[42px] px-3">
                <div className='flex flex-row items-center space-x-2'>
                    <IconBase icon='detail-3' size={'16px'} />
                    <Dropdown
                        trigger={["click"]}
                        menu={{
                            items,
                            selectable: true,
                            defaultSelectedKeys: [filter!.typeFilter],
                            onClick: (e) => {
                                filter!.typeFilter = e.key as any
                            }
                        }}
                    >
                        <button className="space-x-1">
                            <span className="text-lmd font-medium">{items[0].label}</span>
                            <IconBase icon="arrowdown" size={"16px"} />
                        </button>
                    </Dropdown>
                </div>
                <DatePickerCustom
                    onChange={(start, end) => {
                        filter!.start = start.format('YYYY-MM-DD');
                        filter!.end = end.format('YYYY-MM-DD');
                    }}
                    startDate={moment(filter!.start)}
                    endDate={moment(filter!.end)}
                />
            </div>
        </div>
    );
})