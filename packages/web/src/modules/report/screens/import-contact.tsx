
import { ImportContactReportContextProvider } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { ChartChanelContact } from "../containers/import-contact/chart/chart-chanel-contact";
import { ChartContactImportFilter } from '../containers/import-contact/chart/chart-contact-import-filter';
import { ChartMarketerPerform } from "../containers/import-contact/chart/chart-marketer-perform";
import { ChartPieSourceContact } from "../containers/import-contact/chart/chart-source-contact";
import { HeaderImportContact } from '../containers/import-contact/header';
import { ImportContactTable } from "../containers/import-contact/import-contact-table";

export const ImportContactScreen = observer(() => {
    return (
        <ImportContactReportContextProvider>
            <ImportContactReportChart />
        </ImportContactReportContextProvider>
    )
})


const ImportContactReportChart = observer(() => {
    const [t,] = useTranslation("import-contact-report")
    return <div className='w-full overflow-y-auto'>
        <HeaderImportContact />
        <ChartContactImportFilter />
        <div className="w-full flex space-x-2 pb-10">
            <div className="w-1/3 flex flex-col ">
                <span className="p-4 font-medium text-start">{t("source_contact")}</span>
                <ChartPieSourceContact />
            </div>
            <div className="w-1/3 flex flex-col ">
                <span className="p-4 font-medium text-start">{t("contact_chanel")}</span>
                <ChartChanelContact />
            </div>
            <div className="w-1/3 flex flex-col ">
                <span className="p-4 font-medium text-start">{t("marketer_name")}</span>
                <ChartMarketerPerform />
            </div>
        </div>
        <ImportContactTable />
    </div>
})
