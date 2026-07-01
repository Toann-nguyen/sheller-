
import { SaleReportTabContentContextType } from 'core-modules';
import { SALE_REPORT_CHART_VIEW_TYPE } from 'core-server';
import { debounce } from 'debounce';
import { useContext } from 'react';
import { useTranslation } from 'react-i18next';
import { ButtonIcon, IconBase } from 'web-components';
interface IProps {
    context: any;
    type: SALE_REPORT_CHART_VIEW_TYPE
}
export const FilterAdvance = ({ context, type }: IProps) => {
    const {
        isShowFilter,
        setShowFilter,
        onRefresh,
        filter,
    } = useContext(context) as SaleReportTabContentContextType;
    const [t] = useTranslation("common");

    return (
        <>
            <div className='h-auto min-w-[440px] w-full flex-none flex flex-row space-x-1 justify-between'>
                <div
                    className={
                        'border border-gray-100 px-3 w-1/2 my-[6px] ml-3 h-9 flex group-focus-within:border-blue-600 items-center rounded '
                    }
                >
                    <IconBase icon='search-outline' size={'16px'} />
                    <input
                        className='w-full text-md ml-2 bg-transparent outline-none border-0'
                        placeholder={t("search")!}
                        onChange={debounce((value) => {
                            filter.query = value.target.value;
                            onRefresh()
                        }, 500)}
                    />
                </div>

                <div className='flex flex-row items-center'>
                    {(type == SALE_REPORT_CHART_VIEW_TYPE.BY_TIME || type == SALE_REPORT_CHART_VIEW_TYPE.BY_ORDER) &&
                        <ButtonIcon
                            icon={isShowFilter ? 'filter' : 'filter-outline'}
                            size='small'
                            onClick={() => {
                                setShowFilter(!isShowFilter);
                            }}
                        />
                    }
                </div>
            </div>
        </>
    );
};
