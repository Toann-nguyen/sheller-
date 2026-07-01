import { observer } from 'mobx-react';
import { useEffect } from 'react';
import { Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import { StaffScreen } from '../employee/screens/staff';
import { ManageTaxScreen } from '../product/screens/manage-tax';
import { ProductScreen } from '../product/screens/product';
import { ListOrder } from '../sale/screens/orders';
import { WarehouseScreen } from '../warehouse/screens/warehouse';
import { AddressPOSScreen } from './screens/address_pos';
import { ApproveRoleScreen } from './screens/approve-role';
import { ContractTemplateScreen } from './screens/contract-template';
import { ErrorPage } from './screens/error-page';
import { GeneralSettingScreen } from './screens/general_settings';
import { GeoGraphyCodeConversion } from './screens/geography-code-convertsion-screen';
import { GeographyScreen } from './screens/geography-screen';
import { LegalRepresentativeScreen } from './screens/legel-representative-screen';
import { ManageMessagTemplateScreen } from './screens/message_template';
import { NotificationSettingScreen } from './screens/notification-setting';
import { NotigicationTemplateScreen } from './screens/notification-template';
import { OrderApproveScreen } from './screens/order-approve-screen';
import { PositionInStoreScreen } from './screens/position-in-store-screen';
import { PromotionScreen } from './screens/promotion';
import { SetContactLevelStatusScreen } from './screens/set-contact-level-status-screen';
import { SettingDefaultTrackingScreen } from './screens/setting-default-tracking-screen';
import { ShippingStatusExchange } from './screens/shipping-status-exchange';
import { SwitchboardScreen } from './screens/switchboard';
import { TemplateEmailScreen } from './screens/template-email';
interface IProps {
    // path: string;
}

export const AdvanceRoute = observer(({ }: IProps) => {
    const navigator = useNavigate();
    const location = useLocation();
    useEffect(() => {
        if (location.pathname.split('/').length === 2)
            navigator('/advance/general_setting')
    }, [location])
    return (
        <Routes>
            <Route path='general_setting/*' >
                <Route index element={<GeneralSettingScreen />} />
                <Route path='address_pos' element={<AddressPOSScreen />} />
                <Route path='position_in_store' element={<PositionInStoreScreen />} />
                <Route path='message_template' element={<ManageMessagTemplateScreen />} />
                <Route path='notification_template' element={<NotigicationTemplateScreen />} />
                <Route path='notification_setting' element={<NotificationSettingScreen />} />
                <Route path='order_approve' element={<OrderApproveScreen />} />
                <Route path='setting_default_tracking' element={<SettingDefaultTrackingScreen />} />
                <Route path='warehouses_location' element={<WarehouseScreen />}></Route>
                <Route path='staffs' element={<StaffScreen />} />
                <Route path='product_list' element={<ProductScreen />}></Route>
                <Route path='orders' element={<ListOrder />} />
                <Route path='legal_representative' element={<LegalRepresentativeScreen />} />
                <Route path="manage_tax" element={<ManageTaxScreen />}></Route>
                <Route path="approve_role" element={<ApproveRoleScreen />}></Route>
                <Route path="template_email" element={<TemplateEmailScreen />}></Route>
            </Route>
            <Route path='address_pos' element={<AddressPOSScreen />}></Route>
            <Route path='shipping_status_exchange' element={<ShippingStatusExchange />} />
            <Route path='geography_code_convertsion' element={<GeoGraphyCodeConversion />} />
            <Route path='geography' element={<GeographyScreen />} />
            <Route path='switchboard' element={<SwitchboardScreen />}></Route>
            <Route path='promotion' element={<PromotionScreen />}></Route>   {/* khuyến mại  */}
            <Route path='setting_contact_level_status' element={<SetContactLevelStatusScreen />}></Route>
            <Route path='contract_template' element={<ContractTemplateScreen />} />
            <Route path='*' element={<ErrorPage />} />
        </Routes>
    );
});
