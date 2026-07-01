import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { MenuReportScreen } from "./screens/menu-report";
import { ReportRevenueScreen } from "./screens/report-revenue";
import { ReportRevenueProductScreen } from "./screens/report-revenue-product";

const Stack = createNativeStackNavigator();
export const ReportStack = () => {
    return (<>
        <Stack.Screen
            name="MenuReportScreen" component={MenuReportScreen}
            options={{
                headerShown: false,
            }}
        />

        <Stack.Screen
            name="ReportRevenueScreen" component={ReportRevenueScreen}
            options={{
                headerShown: false,
            }}
        />

        <Stack.Screen
            name="ReportRevenueProductScreen" component={ReportRevenueProductScreen}
            options={{
                headerShown: false,
            }}
        />
    </>)
}