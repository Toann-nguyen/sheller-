import { observer } from 'mobx-react';
import { useEffect } from 'react';
import { Route, Routes, useLocation, useNavigate } from "react-router-dom";
import { AccountAgencyScreen } from './screens/account-agency';
import { AgencyScreen } from './screens/agency';
import { DashboardAgentScreen } from './screens/dashboard-agent';
import { PolicyDistributionScreen } from './screens/policy-distribution';
interface IProps {
    // path: string;
}
export const DistributionRoute = observer(({ }: IProps) => {
    const navigator = useNavigate();
    const location = useLocation();
    useEffect(() => {
        if (location.pathname.split('/').length === 2)
            navigator('/distribution/dashboard_agent')
    }, [location])
    return (
        <Routes>
            <Route path='dashboard_agent' element={<DashboardAgentScreen />} />
            <Route path='policy' element={<PolicyDistributionScreen />} />
            <Route path='agency' element={<AgencyScreen />} />
            <Route path='account_agency' element={<AccountAgencyScreen />} />
        </Routes>
    );
})