import { observer } from 'mobx-react';
import { useEffect } from 'react';
import { Route, Routes, useLocation, useNavigate } from "react-router-dom";
import { AccountTypeScreen } from './screens/account-type';
import { ListAccountScreen } from './screens/list-account';
import { ManagePaymentMethodScreen } from './screens/manage-payment-method';
import { PaymentsScreen } from './screens/payments';
interface IProps {
    // path: string;
}

export const PaymentsRoute = observer(({ }: IProps) => {
    const navigator = useNavigate();
    const location = useLocation();
    useEffect(() => {
        if (location.pathname.split('/').length === 2)
            navigator('/payments/list_account')
    }, [location])
    return (
        <Routes>
            <Route path='/' element={<PaymentsScreen />}></Route>
            <Route path='payment_method' element={<ManagePaymentMethodScreen />} ></Route>
            <Route path='account_type' element={<AccountTypeScreen />} ></Route>
            <Route path='list_account' element={<ListAccountScreen />} ></Route>
            {/* <Route path="*" element={<ErrorPage404 />} /> */}
        </Routes>
    );
})