import { StatusSortWarehouse } from "core-assets";
import { ApproveReqTransferWarehouseModel, WAREHOUSE_APPROVE_REQ_TRANSFER_TYPE } from "core-model";
import { ApproveReqTransferWarehouseContext, ApproveReqTransferWarehouseContextType, ApproveReqTransferWarehousesProvider } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { BaseList2 } from "src/based/containers/base-list-2";
import { ItemApproveReqTransferWarehouse } from "../../components/approve-req-transfer/item-approve-req-transfer-warehouse";
import { ApproveReqTransferAdvanceSort } from "./advance-header-approve-req-transfer";
import { FilterApproveReqTransferWareHouse } from "./filter-approve-req-transfer";
import { TransferFilterAdvance } from "./transfer-filter-advance";
interface IProps {
    type: WAREHOUSE_APPROVE_REQ_TRANSFER_TYPE
}
export const ListApproveReqTransferWarehouse = observer(({ type }: IProps) => {
    const [t] = useTranslation('approve-request-transfer');
    const dataSort = [
        {
            key: '-' + StatusSortWarehouse.created_at,
            label: t('created_at_new') || ''
        },
        {
            key: '+' + StatusSortWarehouse.created_at,
            label: t('created_at_old') || ''
        }
    ];

    return (
        <ApproveReqTransferWarehousesProvider type={type}>
            <BaseList2<ApproveReqTransferWarehouseModel, ApproveReqTransferWarehouseContextType>
                filterDefault={type !== WAREHOUSE_APPROVE_REQ_TRANSFER_TYPE.WAIT_APPROVE && <FilterApproveReqTransferWareHouse />}
                filter={<TransferFilterAdvance />}
                renderItem={(item, index) => <ItemApproveReqTransferWarehouse context={ApproveReqTransferWarehouseContext} item={item} key={index} />}
                context={ApproveReqTransferWarehouseContext}
                label={t("label")!}
                advanceHeader={<ApproveReqTransferAdvanceSort<ApproveReqTransferWarehouseModel, ApproveReqTransferWarehouseContextType>
                    context={ApproveReqTransferWarehouseContext} dataSort={dataSort}
                />}
                dataSort={dataSort}
            />
        </ApproveReqTransferWarehousesProvider>
    )
})
