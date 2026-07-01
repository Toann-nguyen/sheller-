import { StatusSortWarehouse } from "core-assets";
import { MultipleSelectPackageTransportContext, MultipleSelectPackageTransportType } from "core-modules";
import { PackageWarehouseModelExtend } from "core-server";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { BaseList2 } from "src/based/containers/base-list-2";
import { ItemPackageSelect } from "./item-package-select";
interface IProps {
}
export const ListPackagerForMultipleSelect = observer(({ }: IProps) => {
    const [t, i18n, ready] = useTranslation('warehouse');
    const [tlist] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });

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
        <BaseList2<PackageWarehouseModelExtend, MultipleSelectPackageTransportType>
            context={MultipleSelectPackageTransportContext}
            renderItem={(item, index) => <ItemPackageSelect item={item} key={index} context={MultipleSelectPackageTransportContext} />}
            label={tlist('package') || ''}
            dataSort={dataSort}
        />
    )
})