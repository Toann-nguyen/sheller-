import { HandOverToShipContext, HandOverToShipContextType, HandOverToShipProvider } from 'core-modules';
import { observer } from 'mobx-react';
import { useTranslation } from 'react-i18next';
import { BaseList2 } from 'src/based/containers/base-list-2';

import { StatusSortWarehouse } from 'core-assets';
import { ExportWarehouseModel, INVENTORY_EXPORT_STATUS } from 'core-model';
import { ItemExportBill } from '../../components/hand-over-to-shipping/item-export-bill';
import { FilterToolbar } from './filter-toolbar';

interface IProps {
    status: INVENTORY_EXPORT_STATUS
}
export const ListingExportBill = observer(({ status }: IProps) => {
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
        <HandOverToShipProvider status={status}>
            <BaseList2<ExportWarehouseModel, HandOverToShipContextType>
                filterDefault={<FilterToolbar context={HandOverToShipContext} />}
                context={HandOverToShipContext}
                renderItem={(item, index) => (
                    <ItemExportBill key={index} item={item} context={HandOverToShipContext} />
                )}
                label={t('label_export_warehouse') || ''}
                dataSort={dataSort}
            />
        </HandOverToShipProvider>
    );
});
