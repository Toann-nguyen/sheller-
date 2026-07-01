import { StatusWarehouse } from "core-assets";
import { WarehouseLocationModel } from "core-model";
import { LocationManagementContext, LocationManagementContextType, LocationManagementProvider } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { BaseList2 } from "src/based/containers/base-list-2";
import { ItemLocationManagement } from "src/modules/warehouse/components/item-location-management";
import { CreateLocationManagementContainer } from "src/modules/warehouse/containers/create-location-management";
import { LocationManagementHeader } from "src/modules/warehouse/containers/location-management-header";
import { PositionFilterDefaultContainer } from "../containers/position-in-store/position-filter-default-container";
;

export const PositionInStoreScreen = observer(() => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'location_management' });
    const dataSort = [
        {
            key: '+' + StatusWarehouse.name,
            label: t('ascName') || ''
        },
        {
            key: '-' + StatusWarehouse.name,
            label: t('decsName') || ''
        }
    ];
    return (
        <LocationManagementProvider type={"pose"}>
            <BaseList2<WarehouseLocationModel, LocationManagementContextType>
                filter={null}
                filterDefault={<PositionFilterDefaultContainer />}
                header={<LocationManagementHeader context={LocationManagementContext} />}
                create={<CreateLocationManagementContainer context={LocationManagementContext} type={"pose"} />}
                context={LocationManagementContext}
                renderItem={(item, index) => <ItemLocationManagement key={index} item={item} context={LocationManagementContext} />}
                label={t('location')!}
                dataSort={dataSort}
            />
        </LocationManagementProvider>
    )
})