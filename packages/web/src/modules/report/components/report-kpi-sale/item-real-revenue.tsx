import classNames from "classnames";
import { currencyFormat } from "core-common";
import { DataGridTypes } from "devextreme-react/cjs/data-grid";
import { observer } from "mobx-react";
interface IProp {
    cellData: DataGridTypes.ColumnCellTemplateData;
    criteria_id?: number;
    time: any;
}
export const ItemRealRevenue = observer(({ time, cellData, criteria_id }: IProp) => {
    const renderItem = (item) => {
        let data = item.time.find((timeItem) => timeItem.start_date === time.start && timeItem.end_date === time.end);
        if (data) {
            let criteria = data.criterias?.find((criteriaItem) => criteriaItem.id === criteria_id);
            if (criteria) {
                if (criteria_id === 1)
                    return <div>{currencyFormat(criteria?.total_quantity)}</div>
                else
                    return <div>{criteria?.total_quantity}</div>
            }
            else
                return <div />
        }
        return <div />
    }
    return <div className="">
        {cellData.data?.kpi_level?.map((item, index) =>
            <div key={index} className={classNames("h-8 flex flex-row items-center justify-center px-3",
                {
                    "border-b": cellData.data?.kpi_level?.length - 1 !== index
                })}>
                {renderItem(item)}
            </div>
        )}
    </div>
})