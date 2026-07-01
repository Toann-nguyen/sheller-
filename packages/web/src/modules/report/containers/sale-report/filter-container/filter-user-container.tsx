import { SaleReportTabContentContext, SaleReportTabContentContextType } from 'core-modules';
import { SALE_REPORT_CHART_VIEW_TYPE } from 'core-server';
import { observer } from 'mobx-react';
import { useContext } from 'react';
import { useTranslation } from 'react-i18next';
import { Colors } from 'web-assets';
import { IconBase } from 'web-components';
import { FilterSelectUsersCreated } from '../filter/filter-select-users-created';

interface Iprops {
    type: SALE_REPORT_CHART_VIEW_TYPE
}

export const FilterUserContainer = observer(({ type }: Iprops) => {
    const [t, i18n, ready] = useTranslation('sale-report')
    const { filter, onRefresh, } = useContext(SaleReportTabContentContext) as SaleReportTabContentContextType;

    const onReomveFilter = () => { }
    const onApplyFilter = () => { }

    return (
        <div className='flex flex-col w-full h-auto px-3 border-t-[1px] border-gray-100 pt-[10px]'>
            <div className='flex flex-row items-center mb-2'>
                <IconBase icon='collectmoney-outline' size={12} color={Colors.gray[500]} />
                <span className='text-lmd text-gray-500 ml-[2px] mr-3'>{t('Employee')}:</span>
                <div className='flex flex-row space-x-1 items-center'>
                    <FilterSelectUsersCreated />
                </div>
            </div>
        </div>
    );
});
