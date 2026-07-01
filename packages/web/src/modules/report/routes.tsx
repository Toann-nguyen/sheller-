import { observer } from 'mobx-react';
import { useEffect } from 'react';
import { Route, Routes, useLocation, useNavigate } from "react-router-dom";
import { CallingReport } from './screens/calling-report';
import { ChatReportScreen } from './screens/chat-report';
import { ContactCareScreen } from './screens/contact-care';
import { ConversitionRateScreen } from './screens/conversition-rate';
import { ImportContactScreen } from './screens/import-contact';
import { ImportReportScreen } from './screens/import-report';
import { InventoryReportScreen } from './screens/inventory-report';
import { ReportKPISaleScreen } from './screens/report-kpi-sale';
import { SaleReportV2 } from './screens/sale-report-v2';
import { TableChangeStatusScreen } from './screens/table-change-status';
interface IProps {
    // path: string;
}

export const ReportsRoute = observer(({ }: IProps) => {
    const navigator = useNavigate();
    const location = useLocation();
    useEffect(() => {
        if (location.pathname.split('/').length === 2)
            navigator('/report/contact_care_report')
    }, [location])
    return (
        <Routes>
            {/* <Route path="*" element={<ErrorPage404 />} /> */}
            {/* <Route path="revenue_report" element={<RevenuaReportScreen />} /> */}
            <Route path="import_report" element={<ImportReportScreen />} />
            <Route path="inventory_report" element={<InventoryReportScreen />} />
            <Route path="sale_report" element={<SaleReportV2 />} />
            <Route path="chat_report" element={<ChatReportScreen />} />
            <Route path="contact_care_report" element={<ContactCareScreen />} />
            <Route path="contact_import_report" element={<ImportContactScreen />} />
            <Route path="conversition_rate" element={<ConversitionRateScreen />} />
            <Route path="table_exchange_status" element={<TableChangeStatusScreen />} />
            <Route path="report_kpi_sale" element={<ReportKPISaleScreen />} />
            <Route path="calling_report" element={<CallingReport />} />
        </Routes>
    );
})