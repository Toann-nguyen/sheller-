import { Dropdown } from "antd";
import { useMyTasksContext } from "core-modules";
import { observer } from "mobx-react";
import moment from "moment";
import { useTranslation } from "react-i18next";
import { DatePickerCustom, IconBase } from "web-components";
interface IProps {
    title: string;
}
export const TasksHeader = observer(({ title }: IProps) => {
    const [t] = useTranslation("task");
    const { filter, } = useMyTasksContext();

    let items = [
        {
            key: "start_date",
            label: t('start_date'),
        },
        {
            key: "due_date",
            label: t('due_date'),
        },
        {
            key: "created_at",
            label: t('created_at'),
        },

    ];

    const onSelectType = (item: any) => {
        filter!.time_fillter_type = item.key;
    }

    //time_fillter_type
    return <div className="flex px-3 border-b flex-row h-[48px] py-1 justify-between items-center w-full">
        <span>{t(title)}</span>
        <div className="sticky right-0 flex flex-row space-x-4 bg-gray-50 h-full px-3 rounded">
            <div className="flex flex-row items-center space-x-1">
                <IconBase icon="detail-3" size={"16px"} />
                <Dropdown
                    trigger={["click"]}
                    menu={{
                        items,
                        selectable: true,
                        defaultSelectedKeys: [filter!.time_fillter_type],
                        onClick: onSelectType
                    }}
                >
                    <button className="space-x-1">
                        <span className="text-lmd font-medium">{items.find(x => x?.key === filter?.time_fillter_type)?.label}</span>
                    </button>
                </Dropdown>

                {/* <span className="text-md font-normal">{t('time')}</span> */}

            </div>
            <DatePickerCustom
                onChange={(start, end) => {
                    filter!.startTime = start;
                    filter!.endTime = end;
                }}
                startDate={moment(filter?.startTime)}
                endDate={moment(filter?.endTime)}
            />
        </div>
    </div>
})