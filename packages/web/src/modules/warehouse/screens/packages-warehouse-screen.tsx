import { StatusSortWarehouse } from 'core-assets';
import { PackageModel } from 'core-model';
import { FilterPackagesWarehosueType, PackagesWarehosueContext, PackagesWarehosueProvider } from 'core-modules';
import { observer } from 'mobx-react';
import { useTranslation } from 'react-i18next';
import { BaseList2 } from 'src/based/containers/base-list-2';
import { ItemPackge } from '../components/packges-warehouse/item-packges';
import { PackagesWarehosueHeaderContainer } from '../containers/packages-warehouse/header-package-list-screen';
import { PackageFilterDefault } from '../containers/packages-warehouse/warehouse-filter-default';


export const PackagesWarehosueScreen = observer(() => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: "package_lists" });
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

        <PackagesWarehosueProvider>
            <BaseList2<PackageModel, FilterPackagesWarehosueType>
                filterDefault={<PackageFilterDefault context={PackagesWarehosueContext} />}
                header={<PackagesWarehosueHeaderContainer context={PackagesWarehosueContext} />}
                renderItem={(item, index) => <ItemPackge item={item} key={index} context={PackagesWarehosueContext} />}
                context={PackagesWarehosueContext}
                label={t('package') || ''}
                dataSort={dataSort}
            />
        </PackagesWarehosueProvider>
    )
})