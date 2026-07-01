import classNames from "classnames";
import { DataGridTypes } from "devextreme-react/cjs/data-grid";
import { observer } from "mobx-react";
import moment from "moment";
import { IconBase } from "web-components";
interface IProp {
    cellData: DataGridTypes.ColumnCellTemplateData;
}
export const ItemKPILevel = observer(({ cellData }: IProp) => {
    const renderItem = (item) => {
        return <div className="flex flex-col w-full">
            <div className="flex flex-row items-center">
                <span>{item.kpi_name}</span>
                {item.level_name &&
                    <span>/{item.level_name}</span>
                }
            </div>
            {item.start_date &&
                <div className="flex flex-row justify-between">
                    <span className="text-gray-500 text-lxs">({moment(item.start_date).format("DD/MM")} - {moment(item.end_date).format("DD/MM")})</span>
                    <div className="flex flex-row items-center text-lime-400">
                        <IconBase icon="clock-outline" size={14} color={"currentColor"} />
                        <span className="text-lxs">{item.percent_time}%</span>
                    </div>
                </div>
            }

        </div>
    }
    return <div className="flex flex-col">
        {cellData.data?.kpi_level?.map((item, index) =>
            <div key={index} className={classNames("h-10 flex-none flex flex-row items-center justify-start px-3",
                {
                    "border-b": cellData.data?.kpi_level?.length - 1 !== index
                })}>
                {renderItem(item)}
            </div>
        )}
    </div>
})