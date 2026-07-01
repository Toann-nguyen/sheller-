
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { LoadCacheContextProvider } from 'core-modules';
import { useCoreStores } from 'core-store';
import * as React from 'react';
import { AuthStack } from '../modules/auth/route';
import { ContactStack } from '../modules/contact/route';
import { CustomerStack } from '../modules/customer/route';
import { HomeStack } from '../modules/home/route';
import { OrderStack } from '../modules/order/route';
import { PaymentStack } from '../modules/payment/route';
import { POSStack } from '../modules/pos/route';
import { ProductStack } from '../modules/product/route';
import { ProfileStack } from '../modules/profile/route';
import { ReportStack } from '../modules/report/route';
import { BottomTabCare } from './bottom-tab-care';
import { BottomTabHome } from './bottom-tab-home';
const Stack = createNativeStackNavigator();
export const AppNavigation = () => {
    const { sessionStore } = useCoreStores();
    let routerInit = "LoginScreen";
    if (sessionStore.session?.token) {
        routerInit = "BottomTabHome";
    }

    return <LoadCacheContextProvider>
        <Stack.Navigator initialRouteName={routerInit}>
            {(() => AuthStack())()}
            {(() => ProfileStack())()}
            {(() => ReportStack())()}
            {(() => CustomerStack())()}
            {(() => POSStack())()}
            {(() => ProductStack())()}
            {(() => ContactStack())()}
            {(() => OrderStack())()}
            {(() => PaymentStack())()}
            {(() => HomeStack())()}

            <Stack.Screen
                name="BottomTabHome" component={BottomTabHome}
                options={{
                    headerShown: false,
                }}
            />

            <Stack.Screen
                name="BottomTabCare" component={BottomTabCare}
                options={{
                    headerShown: false,
                }}
            />

        </Stack.Navigator>
    </LoadCacheContextProvider>
}