import { StatusSortWarehouse } from "core-assets";
import { ApprovePackingReqWarehouseModel, WAREHOUSE_APPROVE_PACKING_REQ_TYPE } from "core-model";
import { ApprovePackingReqWarehouseContext, ApprovePackingReqWarehouseContextType, ApprovePackingReqWarehousesProvider } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { BaseList2 } from "src/based/containers/base-list-2";
import { ItemApprovePackingReqWarehouse } from "../../components/approve-packing-req/item-approve-packing-req-warehouse";
import { ApprovePackReqAdvanceSort } from "./approve-packing-req-advance-header";
import { FilterApprovePackingReqWareHouse } from "./filter-approve-packing-req-warehouse";
import { FilterPackingApproveReqAdvance } from "./filter-packing-approve-req-advance";
interface IProps {
    type: WAREHOUSE_APPROVE_PACKING_REQ_TYPE;
}
export const ListApprovePackingReqWarehouse = observer(({ type }: IProps) => {
    const [t] = useTranslation('packing_requirements');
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

    return <ApprovePackingReqWarehousesProvider type={type}>
        <BaseList2<ApprovePackingReqWarehouseModel, ApprovePackingReqWarehouseContextType>
            filterDefault={type !== WAREHOUSE_APPROVE_PACKING_REQ_TYPE.WAIT_APPROVE && <FilterApprovePackingReqWareHouse />}
            filter={<FilterPackingApproveReqAdvance />}
            renderItem={(item, index) => <ItemApprovePackingReqWarehouse context={ApprovePackingReqWarehouseContext} item={item} key={index} />}
            context={ApprovePackingReqWarehouseContext}
            label={t("label")!}
            advanceHeader={<ApprovePackReqAdvanceSort<ApprovePackingReqWarehouseModel, ApprovePackingReqWarehouseContextType>
                context={ApprovePackingReqWarehouseContext} dataSort={dataSort}
            />}
            dataSort={dataSort}

        />
    </ApprovePackingReqWarehousesProvider>

})
