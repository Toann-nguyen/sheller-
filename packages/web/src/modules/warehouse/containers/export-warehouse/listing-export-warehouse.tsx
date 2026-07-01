import { ExportWarehouseContext, ExportWarehouseContextType, ExportWarehouseProvider } from 'core-modules';
import { observer } from 'mobx-react';
import { useTranslation } from 'react-i18next';
import { BaseList2 } from 'src/based/containers/base-list-2';

import { StatusSortWarehouse } from 'core-assets';
import { ExportWarehouseModel, REASON_EXPORT_TYPE } from 'core-model';
import { ItemExportWarehouse } from '../../components/export-warehouse/item-export-warehouse';
import { ExportWarehouseFilterAdvanceAll } from './filter-list/export-warehouse-filter-advance-all';
import { ExportWarehouseFilterAdvancePacking } from './filter-list/export-warehouse-filter-advance-packing';
import { ExportWarehouseFilterAdvanceTransfer } from './filter-list/export-warehouse-filter-advance-transfer';
import { WarehouseExportFilterContainer } from './warehouse-filter-export-container';
interface IProps {
    types: REASON_EXPORT_TYPE[]
}
export const ListingExportWarehouse = observer(({ types }: IProps) => {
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

    const renderAdvance = () => {
        if (types.includes(REASON_EXPORT_TYPE.ALL))
            return <ExportWarehouseFilterAdvanceAll />
        if (types.includes(REASON_EXPORT_TYPE.REASON_TYPE_STOCK_TRANSFER))
            return <ExportWarehouseFilterAdvanceTransfer />
        if (types.includes(REASON_EXPORT_TYPE.REASON_TYPE_CUSTOMER))
            return <ExportWarehouseFilterAdvanceAll />
        if (types.includes(REASON_EXPORT_TYPE.REASON_TYPE_PACKING))
            return <ExportWarehouseFilterAdvancePacking />
        if (types.includes(REASON_EXPORT_TYPE.REASON_TYPE_ERROR_PROCESSING))
            return <ExportWarehouseFilterAdvancePacking  />
        if (types.includes(REASON_EXPORT_TYPE.REASON_TYPE_OTHER))
            return <ExportWarehouseFilterAdvanceAll />
        return null;
    }

    return (
        <ExportWarehouseProvider types={types}>
            <BaseList2<ExportWarehouseModel, ExportWarehouseContextType>
                filter={renderAdvance()}
                filterDefault={<WarehouseExportFilterContainer />}
                context={ExportWarehouseContext}
                renderItem={(item, index) => (
                    <ItemExportWarehouse type={types} key={index} item={item} context={ExportWarehouseContext} />
                )}
                label={t('label_export_warehouse') || ''}
                dataSort={dataSort}
            />
        </ExportWarehouseProvider>
    );
});
