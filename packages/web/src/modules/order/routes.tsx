import { observer } from 'mobx-react';
import { useEffect } from 'react';
import { Route, Routes, useLocation, useNavigate } from "react-router-dom";
import { DetailOrderScreen } from '../sale/screens/detail-order';
import { AutomaticProcessOrder } from './screens/automatic-process-order';
import { ProcessingOrderScreen } from './screens/processing-orders';
interface IProps {
    // path: string;
}

export const OrderRoute = observer(({ }: IProps) => {
    const navigator = useNavigate();
    const location = useLocation();
    useEffect(() => {
        if (location.pathname.split('/').length === 2)
            navigator('/order/order_processing')
    }, [location])
    return (
        <Routes>
            <Route path='order_processing'>
                <Route index element={<ProcessingOrderScreen />} />
                <Route path=":id" element={<DetailOrderScreen />} />
            </Route>
            <Route path="automatic_process_order" element={<AutomaticProcessOrder />} />
            {/* <Route path="*" element={<ErrorPage404 />} /> */}
        </Routes>
    );
})