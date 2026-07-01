import classNames from "classnames";
import { currencyFormat } from "core-common";
import { DataGridTypes } from "devextreme-react/cjs/data-grid";
import { observer } from "mobx-react";
interface IItemQuantityBeginProps {
    cellData: DataGridTypes.ColumnCellTemplateData;
}
export const ItemImportAmount = observer(({ cellData }: IItemQuantityBeginProps) => {
    const renderItem = (coutingUnitId) => {
        const item = cellData.data?.import_amount_by_qty?.find(item => item.counting_unit_id === coutingUnitId)
        console.log("item", item)
        return <span>{currencyFormat(item?.amount_changes || 0)}</span>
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