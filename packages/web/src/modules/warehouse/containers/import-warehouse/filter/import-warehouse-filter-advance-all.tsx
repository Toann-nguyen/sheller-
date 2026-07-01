import { REASON_IMPORT_TYPE } from 'core-model';
import { ImportWarehouseContext, ImportWarehouseContextType } from 'core-modules';
import { observer } from 'mobx-react';
import { useContext } from 'react';
import { useTranslation } from 'react-i18next';
import { Colors } from 'web-assets';
import { IconBase } from 'web-components';
import { FilterSelectUsersCreated } from './filter-select-users-created';
import { FilterSelectUsersExport } from './filter-select-users-export';
import { FilterSelectVendor } from './filter-select-vendor';
import { FilterSelectWarehouseImport } from './filter-select-warehouse-import';
interface IProps {
    types: REASON_IMPORT_TYPE[]
}
export const ImportWarehouseFilterAdvanceAll = observer(({ types }: IProps) => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'import_list' });
    const { filter, onRefresh, setFilter, isShowFilter } = useContext(
        ImportWarehouseContext
    ) as ImportWarehouseContextType;


    return (
        <div className='flex flex-col w-full h-auto px-3 border-t-[1px] border-gray-100 pt-[10px]'>
            <div className='flex flex-row items-center mb-2'>
                <IconBase icon='collectmoney-outline' size={12} color={Colors.gray[500]} />
                <span className='text-lmd text-gray-500 ml-[2px] mr-3'>{t('creator')}:</span>
                <div className='flex flex-row space-x-1 items-center'>
                    <FilterSelectUsersCreated />
                </div>
            </div>

            <div className='flex flex-row items-center mb-2'>
                <IconBase icon='collectmoney-outline' size={12} color={Colors.gray[500]} />
                <span className='text-lmd text-gray-500 ml-[2px] mr-3'>{t('importer')}:</span>
                <div className='flex flex-row space-x-1 items-center'>
                    <FilterSelectUsersExport />
                </div>
            </div>
            {types.includes(REASON_IMPORT_TYPE.REASON_TYPE_TRANSFER_PRODUCT) &&
                <div className='flex flex-row items-center mb-2'>
                    <IconBase icon='collectmoney-outline' size={12} color={Colors.gray[500]} />
                    <span className='text-lmd text-gray-500 ml-[2px] mr-3'>{t('warehouse_export')}:</span>
                    <div className='flex flex-row space-x-1 items-center'>
                        <FilterSelectWarehouseImport />
                    </div>
                </div>
            }
            {types.includes(REASON_IMPORT_TYPE.REASON_TYPE_DEFAULT) &&
                <div className='flex flex-row items-center mb-2'>
                    <IconBase icon='collectmoney-outline' size={12} color={Colors.gray[500]} />
                    <span className='text-lmd text-gray-500 ml-[2px] mr-3'>{t('vendor')}:</span>
                    <div className='flex flex-row space-x-1 items-center'>
                        <FilterSelectVendor />
                    </div>
                </div>
            }

        </div>
    );
});
