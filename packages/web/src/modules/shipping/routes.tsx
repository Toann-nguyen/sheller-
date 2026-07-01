import { observer } from 'mobx-react';
import { useEffect } from 'react';
import { Route, Routes, useLocation, useNavigate } from "react-router-dom";
import { BillsOfLadingScreen } from './screens/bill-of-lading-screen';
import { CargoReturnScreen } from './screens/cargos-return';
import { CodAndFeeReconciliationScreen } from './screens/code-and-fee-reconciliation';
import { GetShippingQuoteScreen } from './screens/get-shipping-quote';
import { HandOverToShippingScreen } from './screens/hand-over-to-shipping';
import { SetupShippingFee } from './screens/setup-shipping-fee';
import { ShippingAccountScreen } from './screens/shipping-account';
import { ShippingOverviewScreen } from './screens/shipping-overview';
import { ShippingProcessScreen } from './screens/shipping-process';
import { ShippingQoutesScreen } from './screens/shipping-quotes';
import { ShippingPartnerScreen } from './screens/shipping_partner';
interface IProps {
    // path: string;
}
export const ShippingRoute = observer(({ }: IProps) => {
    const navigator = useNavigate();
    const location = useLocation();
    useEffect(() => {
        if (location.pathname.split('/').length === 2)
            navigator('/shipping/shipping_overview')
    }, [location])
    return (
        <Routes>
            <Route path='shipping_list' element={<ShippingAccountScreen />} />
            <Route path='shipping_partner' element={<ShippingPartnerScreen />} />
            <Route path='shipping_overview' element={<ShippingOverviewScreen />} />
            <Route path='shipping_assign' element={<HandOverToShippingScreen />} />
            <Route path='shipping_rollback' element={<CargoReturnScreen />} />
            <Route path='shipping_control' element={<CodAndFeeReconciliationScreen />} />
            <Route path='shipping_partner' element={<ShippingPartnerScreen />} />
            <Route path='bill_of_lading' element={<BillsOfLadingScreen />} />
            <Route path='shipping_process_status' element={<ShippingProcessScreen />} />
            <Route path='shipping_quotes' element={<ShippingQoutesScreen />} />
            <Route path='setup_shipping_fee' element={<SetupShippingFee />} />
            <Route path='get_shipping_quote_automation' element={<GetShippingQuoteScreen />} />
            {/* <Route path="*" element={<ErrorPage404 />} /> */}
        </Routes>
    );
})