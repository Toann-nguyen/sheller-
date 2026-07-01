import { StatusSortWarehouse } from "core-assets";
import { WarehousePackageTemplateModel } from "core-model";
import { PackagingTemplateManagementContext, PackagingTemplateManagementContextType, PackagingTemplateManagementProvider } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { BaseList2 } from "src/based/containers/base-list-2";
import { ItemPackagingManagement } from "../components/item-packaging-management";
import { CreatePackagingManagementContainer } from "../containers/create-packaging-management";
import { PackageManagementFilterDefaultContainer } from "../containers/package-management-filter-default";
import { PackagingManagementHeader } from "../containers/packaging-management-header";

export const WarehousePackagingTemplateManagement = observer(() => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'packaging_management' });
    const dataSort = [
        {
            key: '-' + StatusSortWarehouse.created_at,
            label: t('sort_from_new') || ''
        },
        {
            key: '+' + StatusSortWarehouse.created_at,
            label: t('sort_from_old') || ''
        }
    ];
    return (
        <PackagingTemplateManagementProvider>
            <BaseList2<WarehousePackageTemplateModel, PackagingTemplateManagementContextType>
                // filter={null}
                filterDefault={<PackageManagementFilterDefaultContainer context={PackagingTemplateManagementContext} />}
                header={<PackagingManagementHeader context={PackagingTemplateManagementContext} />}
                create={<CreatePackagingManagementContainer context={PackagingTemplateManagementContext} />}
                context={PackagingTemplateManagementContext}
                renderItem={(item, index) => <ItemPackagingManagement key={index} item={item} context={PackagingTemplateManagementContext} />}
                label={t('packaging')!}
                dataSort={dataSort}
            />
        </PackagingTemplateManagementProvider>
    )
})