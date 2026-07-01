import classNames from "classnames";
import { currencyFormat } from "core-common";
import { DataGridTypes } from "devextreme-react/cjs/data-grid";
import { observer } from "mobx-react";
interface IProp {
    cellData: DataGridTypes.ColumnCellTemplateData;
    criteria_id?: number;
    time: any;
}
export const ItemRealRevenueGroup = observer(({ time, cellData, criteria_id }: IProp) => {
    const renderItem = (item) => {
        let criteria = item.criterias?.find((criteriaItem) => criteriaItem.id === criteria_id);
        if (criteria) {
            if (criteria_id === 1)
                return <div>{currencyFormat(criteria?.total_quantity)}</div>
            else
                return <div>{criteria?.total_quantity}</div>
        }
        else
            return <div />
    }
    let item = cellData?.data?.times?.find(x => x.start_date === time.start && x.end_date === time.end);
    if (!item) return <div />
    return <div className="">
        <div className={classNames(" flex flex-row items-center justify-center px-3")}>
            {renderItem(item)}
        </div>
    </div>
})