import { useCoreStores } from 'core-store';
import { observer } from 'mobx-react';
import { useEffect } from 'react';
import { Route, Routes, useLocation, useNavigate } from "react-router-dom";
import { SaleOrdersDetailScreen } from 'src/modules/sale/screens/sale-orders-detail-screen';
import { dataSubMenu } from 'web-common';
import { AccountantReceiptBillsScreen } from '../accountant/screens/accountant-receipt-bills';
import { CustomersScreen } from '../customer/screens/customers';
import { SettingCustomerGroup } from '../customer/screens/setting-customer-group';
import { AllocateKPIForSaleScreen } from './screens/allocate-kpi-for-sale';
import { ApproveCareOfflineScreen } from './screens/approve-care-offline-screen';
import { ApproveProductQuote } from './screens/approve-product-quote';
import { ApproveSaleOrdersDetailScreen } from './screens/approve-sale-orders-detail-screen';
import { ApproveSaleOrdersScreen } from './screens/approve-sale-orders-screen';
import { CompanyScreen } from './screens/company';
import { CompanyDetailScreen } from './screens/company-detail';
import { ContactCustomerDetailScreen } from './screens/contact-customer-detail';
import { ContactsScreen } from './screens/contacts';
import { ContractDetailScreen } from './screens/contract-detail-screen';
import { ContractScreen } from './screens/contracts-screen';
import DetaillMeetupRestaurantScreen from './screens/detail-meetup-restaurant';
import { DuplicationContactScreen } from './screens/duplication-contact';
import { EditDetailOrderScreen } from './screens/edit-detail-order';
import { FollowKPISaleScreen } from './screens/follow-kpi-sale';
import { GroupKPISaleScreen } from './screens/group-kpi-sale';
import { LevelKPIRevenueScreen } from './screens/level-kpi-revenue-screen';
import { ListKPIScreen } from './screens/list-kpi';
import { MeetupScreen } from './screens/list-meetup';
import { PlanningSchedulerScreen } from './screens/meetup-calendar';
import { MeetupDetailScreen } from './screens/meetup-detail';
import { MeetupRestaurantScreen } from './screens/meetup-restaurant';
import { MeetupShowDetailScreen } from './screens/meetup-show-detail';
import { MeetupStartDetailScreen } from './screens/meetup-start';
import { ProductPriceQuoteDetail } from './screens/product-price-quote-detail';
import { ProductQuotingScreen } from './screens/product-quoting-screen';
import { SaleOrdersScreen } from './screens/sale-orders-screen';
interface IProps {
    // path: string;
}

export const SaleRoute = observer(({ }: IProps) => {
    const navigator = useNavigate();
    const location = useLocation();
    const { sessionStore } = useCoreStores();
    // useEffect(() => {
    //     if (location.pathname.split('/').length === 2)
    //         navigator('/sale/contacts')
    // }, [location.pathname])

    useEffect(() => {
        let arr = location.pathname.split('/');
        if (arr.length === 2) {
            let dataMenuWarehouse = dataSubMenu.filter(x => x.parent === arr[1]);
            let dataMenuPermission = sessionStore.role_info?.menus;
            if (dataMenuPermission && dataMenuPermission?.length > 0) {
                if (dataMenuPermission.find(x => x === "contacts")) {
                    navigator('/sale/contacts')
                } else {
                    let menuNavigate = "";
                    for (let index = 0; index < dataMenuWarehouse.length; index++) {
                        const element = dataMenuWarehouse[index];
                        if (dataMenuPermission?.find(x => x === element.route)) {
                            menuNavigate = element.route;
                            break;
                        }
                    }
                    navigator(`/sale/${menuNavigate}`)
                }
            }
        }

    }, [location.pathname])

    return (
        <Routes>

            <Route path='contacts/*'>
                <Route index element={<ContactsScreen />} />
                <Route path=":id" element={<ContactCustomerDetailScreen />} />
            </Route>
            <Route path='contracts/*'>
                <Route index element={<ContractScreen />} />
                <Route path=":id" element={<ContractDetailScreen />} />
            </Route>
            <Route path='duplication_contacts' element={<DuplicationContactScreen />} />
            <Route path='approve_care_offline' element={<ApproveCareOfflineScreen />} />

            <Route path='expected_price/*'>
                <Route index element={<ProductQuotingScreen />} />
                <Route path=":id" element={<ProductPriceQuoteDetail />} />
            </Route>

            <Route path='approve_product_quote' element={<ApproveProductQuote />} />
            <Route path='orders/*'>
                <Route index element={<SaleOrdersScreen />} />
                <Route path=":id/detail" element={<SaleOrdersScreen />} />
                <Route path=":id/*">
                    <Route index element={<SaleOrdersDetailScreen />} />
                    <Route path="edit" element={<EditDetailOrderScreen />} />
                </Route>
            </Route>
            <Route path='approve_orders/*'>
                <Route index element={<ApproveSaleOrdersScreen />} />
                <Route path=":id" element={<ApproveSaleOrdersDetailScreen />} />
            </Route>
            <Route path='sale_colect_money' element={<AccountantReceiptBillsScreen />}></Route>
            <Route path='meetup_calendar' element={<PlanningSchedulerScreen />} />
            <Route path='customer_list/*'>
                <Route index element={<CustomersScreen />} />
                <Route path=":id" element={<ContactCustomerDetailScreen />} />
            </Route>
            <Route path="customer_group" element={<SettingCustomerGroup />} />
            <Route path="meetup/*">
                <Route index element={<MeetupScreen />} />
                <Route path=":id/*">
                    <Route index element={<MeetupDetailScreen />} />
                    <Route path="start" element={<MeetupStartDetailScreen />} />
                    <Route path="detail" element={<MeetupShowDetailScreen />} />
                </Route>
            </Route>
            <Route path='meetup_restaurant/*'>
                <Route index element={<MeetupRestaurantScreen />} />
                <Route path=":id" element={<DetaillMeetupRestaurantScreen />} />
            </Route>
            <Route path='company/*'>
                <Route index element={<CompanyScreen />} />
                <Route path=":id" element={<CompanyDetailScreen />} />
            </Route>
            <Route path='allocate_kpi' element={<AllocateKPIForSaleScreen />} />
            <Route path='level_kpi_revenue' element={<LevelKPIRevenueScreen />} />
            <Route path="option_kpi" element={<ListKPIScreen />} />
            <Route path="group_sales" element={<GroupKPISaleScreen />} />
            <Route path="follow_kpi" element={<FollowKPISaleScreen />} />
            {/* <Route path="/*" element={<ErrorPage404 />} /> */}
        </Routes>
    );
})
