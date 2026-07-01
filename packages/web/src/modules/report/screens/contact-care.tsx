import { ContactCareReportContextProvider, useContactCareReportContext } from "core-modules";
import { CONTACT_CARE_CHART_VIEWMODE_TYPE } from "core-server";
import { observer } from "mobx-react";
import { ItemContactCareCallInformation } from "../components/contact-care-report/item-contact-care-call-infor";
import { ChartCallNumberReport } from "../containers/contact-care-report/chart-type/chart-call-number";
import { FilterChartView } from "../containers/contact-care-report/chart-type/filter-chart-view-mode";
import { HeaderContactCareReport } from "../containers/contact-care-report/header";

export const ContactCareScreen = observer(() => {
    return <ContactCareReportContextProvider>
        <ListData />
    </ContactCareReportContextProvider>
})

export const ListData = observer(() => {
    const { data } = useContactCareReportContext()

    return (
        <div className="w-full p-0 flex flex-col">
            <HeaderContactCareReport />
            <div className="flex flex-col overflow-y-auto">
                <FilterChartView />
                {data.swithViewMode == CONTACT_CARE_CHART_VIEWMODE_TYPE.CALL_COUNT &&
                    <ChartCallNumberReport />
                }
                {data.swithViewMode == CONTACT_CARE_CHART_VIEWMODE_TYPE.CALL_COUNT &&
                    <ItemContactCareCallInformation />
                }
            </div>
        </div>
    )

})