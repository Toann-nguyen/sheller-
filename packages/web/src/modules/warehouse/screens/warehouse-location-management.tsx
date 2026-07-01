import { StatusWarehouse } from "core-assets";
import { WarehouseLocationModel } from "core-model";
import { LocationManagementContext, LocationManagementContextType, LocationManagementProvider } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { BaseList2 } from "src/based/containers/base-list-2";
import { ItemLocationManagement } from "../components/item-location-management";
import { CreateLocationManagementContainer } from "../containers/create-location-management";
import { LocationManagementFilterDefaultContainer } from "../containers/location-management-filter-default";
import { LocationManagementHeader } from "../containers/location-management-header";

export const WarehouseLocationManagement = observer(() => {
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
        <LocationManagementProvider type="warehouse">
            <BaseList2<WarehouseLocationModel, LocationManagementContextType>
                filter={null}
                filterDefault={<LocationManagementFilterDefaultContainer />}
                header={<LocationManagementHeader context={LocationManagementContext} />}
                create={<CreateLocationManagementContainer context={LocationManagementContext} type="warehouse" />}
                context={LocationManagementContext}
                renderItem={(item, index) => <ItemLocationManagement key={index} item={item} context={LocationManagementContext} />}
                label={t('location')!}
                dataSort={dataSort}
            />
        </LocationManagementProvider>
    )
})