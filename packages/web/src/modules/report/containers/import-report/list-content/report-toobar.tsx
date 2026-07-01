import { ImportReportTabContentContextType } from "core-modules";
import { IMPORT_REPORT_CHART_VIEW_TYPE } from "core-server";
import { observer } from "mobx-react";
import { useContext } from "react";
import { useTranslation } from "react-i18next";
import { ButtonIcon } from 'web-components';

interface Iprops {
    context: any
    type: IMPORT_REPORT_CHART_VIEW_TYPE
}

export const ReportToolbar = observer(({ context, type }: Iprops) => {
    const { indexPage, pageSize, total, onNext, onPrev } = useContext(
        context
    ) as ImportReportTabContentContextType
    const [t, i18n, ready] = useTranslation('common');

    let pageSizeTemp = pageSize * indexPage;
    if (pageSize * indexPage >= total) {
        pageSizeTemp = total;
    }
    let showIndexTemp = 1;
    if (indexPage > 1) {
        showIndexTemp = indexPage * pageSize - pageSize;
    }

    let label = '';


    return (
        <div className="flex flex-row justify-between bg-gray-50 py-1 px-2">
            <ButtonIcon
                icon="settings-outline"
                onClick={() => { }}
                size="xs"
            />
            <div className='flex flex-row items-center'>
                <span className='text-xs mr-2 text-gray-800'>
                    {showIndexTemp}-{pageSizeTemp} {t('of')} {total} {label ? label : ''}
                </span>
                <ButtonIcon icon='arrowleft' onClick={onPrev} size='xs' className='bg-gray-50'
                    disabled={indexPage === 1}
                />
                <ButtonIcon icon='arrowright' onClick={onNext} size='xs' className='bg-gray-50'
                    disabled={pageSize * indexPage >= total}
                />
            </div>
        </div>
    )
})
