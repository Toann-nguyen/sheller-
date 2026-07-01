import { StatusSortWarehouse } from "core-assets";
import { PackingWarehouseModel, WAREHOUSE_PACKING_TYPE } from "core-model";
import { PackingWarehouseContext, PackingWarehouseContextType, PackingWarehousesProvider } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { BaseList2 } from "src/based/containers/base-list-2";
import { ItemPackingWarehouse } from "../../../components/warehouse-packing/item-packing-warehouse";
import { FilterPackingWareHouse } from "./filter-packing-warehouse";
import { FilterPackingWareHouseAdvance } from "./filter-packing-warehouse-advance";
interface IProps {
    type: WAREHOUSE_PACKING_TYPE
}
export const ListPackingWarehouse = observer(({ type }: IProps) => {
    const [t] = useTranslation('warehouse-packing');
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

    return <PackingWarehousesProvider type={type}>
        <BaseList2<PackingWarehouseModel, PackingWarehouseContextType>
            filterDefault={<FilterPackingWareHouse />}
            filter={<FilterPackingWareHouseAdvance />}
            renderItem={(item, index) => <ItemPackingWarehouse context={PackingWarehouseContext} item={item} key={index} />}
            context={PackingWarehouseContext}
            label={t("packing_slip")!}
            dataSort={dataSort}
        />
    </PackingWarehousesProvider>
})
