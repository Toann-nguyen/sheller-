import { useTemporaryExpenseBillContext } from 'core-modules';
import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { IconBase } from 'web-components';

interface IProps<T, F> {
    label?: string;
}
export const FilterTempExpenseBIllToolbarCustom = <T, F>({ label }: IProps<T, F>) => {
    const { indexPage, pageSize, setPageSize, total, onNext, onPrev, freshingList } = useTemporaryExpenseBillContext()
    const [t] = useTranslation("accountant", { keyPrefix: "list" });

    let pageSizeTemp = pageSize * indexPage;
    if (pageSize * indexPage >= total) {
        pageSizeTemp = total;
    }
    let showIndexTemp = 1;
    if (indexPage > 1) {
        showIndexTemp = indexPage * pageSize - pageSize;
    }

    useEffect(() => {
        setPageSize(5)
    }, [setPageSize])

    return (
        <div className='min-w-[440px] flex-none px-3 py-1 flex justify-between items-center bg-platinum-50 border-b border-gray-100'>
            <div className='flex flex-row'>
                <span className='text-llg font-medium'>{t('draft_expenses_sheets')}:</span>
            </div>
            <div className='flex flex-row items-center'>
                <span className='text-xs mr-2 text-gray-800'>
                    {showIndexTemp}-{pageSizeTemp} {t('of')} {total} {t('temp_enpense_bill')}
                </span>
                <button
                    onClick={() => {
                        onPrev();
                        freshingList()
                    }}
                    disabled={indexPage === 1}
                    className='flex flex-none flex-row items-center justify-center rounded-full h-8 w-8 hover:bg-platinum-100'>
                    <IconBase
                        size={16}
                        icon='arrowleft'
                    />
                </button>
                <button
                    onClick={() => {
                        onNext()
                        freshingList()
                    }}
                    disabled={pageSize * indexPage >= total}
                    className='flex flex-none flex-row items-center justify-center rounded-full h-8 w-8 hover:bg-platinum-100'>
                    <IconBase
                        size={16}
                        icon='arrowright'
                    />
                </button>
            </div>
        </div>
    );
};