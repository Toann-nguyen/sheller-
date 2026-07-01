import { CargoReturnContext, CargoReturnContextType, CargoReturnProvider } from 'core-modules';
import { observer } from 'mobx-react';
import { useTranslation } from 'react-i18next';
import { BaseList2 } from 'src/based/containers/base-list-2';

import { StatusSortWarehouse } from 'core-assets';
import { INVENTORY_IMPORT_STATUS, ImportWarehouseModel } from 'core-model';
import { ItemImportBill } from '../../components/cargo-return/item-import-bill';
import { FilterToolbar } from './filter-toolbar';

interface IProps {
    status: INVENTORY_IMPORT_STATUS
}
export const ListImportBillForGoodsReturn = observer(({ status }: IProps) => {
    const [t, i18n, ready] = useTranslation('warehouse');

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
        <CargoReturnProvider status={status}>
            <BaseList2<ImportWarehouseModel, CargoReturnContextType>
                filterDefault={<FilterToolbar />}
                context={CargoReturnContext}
                renderItem={(item, index) => (
                    <ItemImportBill key={index} item={item} />
                )}
                label={t('label_order_warehouse') || ''}
                dataSort={dataSort}
            />
        </CargoReturnProvider>
    );
});
