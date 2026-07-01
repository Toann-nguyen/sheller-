import { StatusSortWarehouse } from "core-assets";
import { PackingRequirementsWarehouseModel, WAREHOUSE_PACKING_REQUIREMENTS_TYPE } from "core-model";
import { PackingRequirementsWarehouseContext, PackingRequirementsWarehouseContextType, PackingRequirementsWarehousesProvider } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { BaseList2 } from "src/based/containers/base-list-2";
import { ItemPackingRequirementWarehouse } from "src/modules/warehouse/components/packing-requirements/item-packing-requirement-warehouse";
import { FilterPackingReqAdvance } from "./filter-packing-req-advance";
import { FilterPackingRequirementsWareHouse } from "./filter-packing-requirements-warehouse";
interface IProps {
    type: WAREHOUSE_PACKING_REQUIREMENTS_TYPE
}
export const ListPackingRequirementsWarehouse = observer(({ type }: IProps) => {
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

    return <PackingRequirementsWarehousesProvider type={type}>
        <BaseList2<PackingRequirementsWarehouseModel, PackingRequirementsWarehouseContextType>
            filterDefault={<FilterPackingRequirementsWareHouse />}
            filter={<FilterPackingReqAdvance />}
            renderItem={(item, index) => <ItemPackingRequirementWarehouse context={PackingRequirementsWarehouseContext} item={item} key={index} />}
            context={PackingRequirementsWarehouseContext}
            label={t("label")!}
            dataSort={dataSort}
        />
    </PackingRequirementsWarehousesProvider>
})
