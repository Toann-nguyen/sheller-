import { StatusSortWarehouse } from 'core-assets';
import { ImportWarehouseModel, REASON_IMPORT_TYPE } from 'core-model';
import { ImportWarehouseContext, ImportWarehouseContextType, ImportWarehouseProvider } from 'core-modules';
import { observer } from 'mobx-react';
import { useTranslation } from 'react-i18next';
import { BaseList2 } from 'src/based/containers/base-list-2';
import { ItemImportAll } from '../../components/items/import-list/item-import-all';
import { ItemImportDetault } from '../../components/items/import-list/item-import-default';
import { ItemImportPacking } from '../../components/items/import-list/item-import-packing';
import { ItemImportRollback } from '../../components/items/import-list/item-import-rollback';
import { ItemImportTransition } from '../../components/items/import-list/item-import-transition';
import { ImportWarehouseFilterAdvanceAll } from './filter/import-warehouse-filter-advance-all';
import { WarehouseFilterDefaultContainer } from './warehouse-filter-default';

interface IProps {
    types: REASON_IMPORT_TYPE[]
}
export const ListImport = observer(({ types }: IProps) => {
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

    const renderItem = (item) => {
        if (types.includes(REASON_IMPORT_TYPE.ALL)) {
            return <ItemImportAll key={item.id} item={item} />
        }
        if ([REASON_IMPORT_TYPE.REASON_TYPE_DEFAULT].includes(item.reason_type)) {
            return <ItemImportDetault key={item.id} item={item} />
        }
        if ([REASON_IMPORT_TYPE.REASON_TYPE_TRANSFER_PRODUCT].includes(item.reason_type)) {
            return <ItemImportTransition key={item.id} item={item} />
        }
        if ([REASON_IMPORT_TYPE.REASON_TYPE_RETURN_PRODUCT].includes(item.reason_type)) {
            return <ItemImportRollback key={item.id} item={item} />
        }
        if ([REASON_IMPORT_TYPE.REASON_TYPE_PACKING].includes(item.reason_type)) {
            return <ItemImportPacking key={item.id} item={item} />
        }

        return null;
    }

    const renderAdvance = () => {
        return <ImportWarehouseFilterAdvanceAll types={types} />
    }


    return (
        <ImportWarehouseProvider types={types}>
            <BaseList2<ImportWarehouseModel, ImportWarehouseContextType>
                filter={renderAdvance()}
                filterDefault={<WarehouseFilterDefaultContainer />}
                context={ImportWarehouseContext}
                renderItem={(item, index) => renderItem(item)}
                label={t('label_order_warehouse') || ''}
                dataSort={dataSort}
            />
        </ImportWarehouseProvider>
    );
});
