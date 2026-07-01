import { observer } from 'mobx-react';
import { useEffect } from 'react';
import { Route, Routes, useLocation, useNavigate } from "react-router-dom";
import { ManageRoleScreen } from './screens/manage-role';
import { StaffScreen } from './screens/staff';
interface IProps {
    // path: string;
}
export const EmployeeRoute = observer(({ }: IProps) => {
    const navigator = useNavigate();
    const location = useLocation();
    useEffect(() => {
        if (location.pathname.split('/').length === 2)
            navigator('/employee/staffs')
    }, [location])
    return (
        <Routes>
            <Route path='staffs' element={<StaffScreen />} />
            <Route path='role_management' element={<ManageRoleScreen />} />
            {/* <Route path="*" element={<ErrorPage404 />} /> */}
        </Routes>
    );
})