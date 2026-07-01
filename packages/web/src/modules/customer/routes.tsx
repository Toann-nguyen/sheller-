import { observer } from 'mobx-react';
import { useEffect } from 'react';
import { Route, Routes, useLocation, useNavigate } from "react-router-dom";
import { ApproveCareOfflineCustomerScreen } from './screens/approve-care-offline';
import { CustomersScreen } from './screens/customers';
import { OrderDetailScreen } from './screens/order-detail';
import { OrdersScreen } from './screens/orders';
import { SettingCustomerGroup } from './screens/setting-customer-group';
interface IProps {
    // path: string;
}

export const CustomerRoute = observer(({ }: IProps) => {
    const navigator = useNavigate();
    const location = useLocation();
    useEffect(() => {
        if (location.pathname.split('/').length === 2)
            navigator('/customer/customer_list')
    }, [location])
    return (
        <Routes>
            <Route path="/customer_care_offline" element={<ApproveCareOfflineCustomerScreen />} />
            <Route path="/customer_list" element={<CustomersScreen />} />
            <Route path="customer_group" element={<SettingCustomerGroup />} />
            <Route path='order/*'>
                <Route index element={<OrdersScreen />} />
                <Route path=":id" element={<OrderDetailScreen />} />
            </Route>
            {/* <Route path="*" element={<ErrorPage404 />} /> */}
        </Routes>
    );
})