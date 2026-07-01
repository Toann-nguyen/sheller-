import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { DashboardCallScreen } from "./screens/dashboard-call";
import { DetailDashboardOrderScreen } from "./screens/detail-dashboard-order";
import { TopProductsScreen } from "./screens/top-products";
import { TopSaleScreen } from "./screens/top-sales";

const Stack = createNativeStackNavigator();
export const HomeStack = () => {
    return (<>
        <Stack.Screen
            name="DetailDashboardOrderScreen" component={DetailDashboardOrderScreen}
            options={{
                headerShown: false,
            }}
        />

        <Stack.Screen
            name="TopSaleScreen" component={TopSaleScreen}
            options={{
                headerShown: false,
                gestureEnabled: false
            }}
        />

        <Stack.Screen
            name="DashboardCallScreen" component={DashboardCallScreen}
            options={{
                headerShown: false,
            }}
        />

        <Stack.Screen
            name="TopProductsScreen" component={TopProductsScreen}
            options={{
                headerShown: false,
            }}
        />
    </>)
}