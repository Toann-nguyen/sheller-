import { ROLE } from 'core-assets';
import { checkPermissionRole } from 'core-common';
import { observer } from 'mobx-react';
import { Route, Routes } from "react-router-dom";
import { ErrorPage404 } from '../system/error-page-404';
import { DashboardScreen } from './screens/dashboard';
import { DashboardSaleScreen } from './screens/dashboard-sale';
interface IProps {
    // path: string;
}

export const DashboardRoute = observer(({ }: IProps) => {
    return (
        <Routes>
            <Route path='/' element={checkPermissionRole(ROLE.ROLE_TYPE_OWS_SALE_STAFF) ? <DashboardSaleScreen /> : <DashboardScreen />} />
            <Route path="*" element={<ErrorPage404 />} />
        </Routes>
    );
})