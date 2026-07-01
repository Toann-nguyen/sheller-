import { ImportReportTabContentContext, ImportReportTabContentContextType } from 'core-modules';
import { IMPORT_REPORT_CHART_VIEW_TYPE } from 'core-server';
import { observer } from 'mobx-react';
import { useContext } from 'react';
import { useTranslation } from 'react-i18next';
import { Colors } from 'web-assets';
import { ButtonBase, IconBase } from 'web-components';
import { FilterSelectProduct } from './filter-select-product';
import { FilterSelectVendor } from './filter-select-vendor';

interface Iprops {
    type: IMPORT_REPORT_CHART_VIEW_TYPE
}

export const FilterProduct = observer(({ type }: Iprops) => {
    const [t, i18n, ready] = useTranslation('import-report')
    const { filter, onRefresh, setShowFilter, isShowFilter } = useContext(ImportReportTabContentContext) as ImportReportTabContentContextType;

    const onReomveFilter = () => { }
    const onApplyFilter = () => { }

    return (
        <div className='flex flex-col w-full h-auto px-3 border-t-[1px] border-gray-100 pt-[10px]'>
            <div className='flex flex-row items-center mb-2'>
                <IconBase icon='collectmoney-outline' size={12} color={Colors.gray[500]} />
                <span className='text-lmd text-gray-500 ml-[2px] mr-3'>{t('product')}:</span>
                <div className='flex flex-row space-x-1 items-center'>
                    <FilterSelectProduct />
                </div>
            </div>
            {isShowFilter && <div className='flex flex-row items-center mb-2'>
                <IconBase icon='collectmoney-outline' size={12} color={Colors.gray[500]} />
                <span className='text-lmd text-gray-500 ml-[2px] mr-3'>{t('supplier')}:</span>
                <div className='flex flex-row space-x-1 items-center'>
                    <FilterSelectVendor />
                </div>
            </div>}
            {isShowFilter && <div className='border-gray-100 border-t flex flex-row p-2 justify-end space-x-2'>
                <ButtonBase
                    label={t('cancel_filter') || ''}
                    size='xs'
                    onClick={() => onReomveFilter()}
                    template='ActionBase'
                />
                <ButtonBase
                    label={t("apply") || ""}
                    size='xs'
                    onClick={() => onApplyFilter()}
                    template='ActionBlue'
                    iconLeft='complete'
                />
            </div>}
        </div>
    );
});
