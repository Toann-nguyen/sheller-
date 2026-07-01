import classNames from "classnames";
import { currencyFormat } from "core-common";
import { DataGridTypes } from "devextreme-react/cjs/data-grid";
import { observer } from "mobx-react";
interface IItemQuantityBeginProps {
    cellData: DataGridTypes.ColumnCellTemplateData;
}
export const ItemAmountBegin = observer(({ cellData }: IItemQuantityBeginProps) => {
    const renderItem = (coutingUnitId) => {
        const item = cellData.data?.begin_period?.remaining_qty?.find(item => item.counting_unit_id === coutingUnitId)
        return <span>{currencyFormat(item?.remaining_amount || 0)}</span>
    }
    return <div className="">
        {cellData.data?.counting_units?.map((item, index) =>
            <div key={index} className={classNames("h-8 flex flex-row items-center justify-end px-3", {
                "border-b": cellData.data?.counting_units.length - 1 !== index
            })}>
                {renderItem(item.id)}
            </div>
        )}
    </div>
})