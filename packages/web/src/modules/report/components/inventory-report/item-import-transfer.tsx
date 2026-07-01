import classNames from "classnames";
import { currencyFormat } from "core-common";
import { REASON_IMPORT_TYPE } from "core-model";
import { DataGridTypes } from "devextreme-react/cjs/data-grid";
import { observer } from "mobx-react";
interface IItemQuantityBeginProps {
    cellData: DataGridTypes.ColumnCellTemplateData;
}
export const ItemImportTransfer = observer(({ cellData }: IItemQuantityBeginProps) => {
    const renderItem = (coutingUnitId) => {
        const item = cellData.data?.import_in_period?.find(item => item.ref_object_reason_type === REASON_IMPORT_TYPE.REASON_TYPE_TRANSFER_PRODUCT)
        let detail = item?.qty_detail?.find(item => item.counting_unit_id === coutingUnitId)
        return <span>{currencyFormat(detail?.qty || 0)}</span>
    }
    return <div className="">
        {cellData.data?.counting_units?.map((item, index) =>
            <div key={index} className={classNames("h-8 flex flex-row items-center justify-center px-3", {
                "border-b": cellData.data?.counting_units.length - 1 !== index
            })}>
                {renderItem(item.id)}
            </div>
        )}
    </div>
})