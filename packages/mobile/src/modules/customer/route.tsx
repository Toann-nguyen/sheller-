import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { CustomersScreen } from "./screens/customers";
import { CustomersCreateScreen } from "./screens/customers-create";
import { CustomersFilterScreen } from "./screens/customers-filter";
import { CustomersUpdateScreen } from "./screens/customers-update";
import { DetailCustomerScreen } from "./screens/detail-customer";

const Stack = createNativeStackNavigator();
export const CustomerStack = () => {
    return (<>
        <Stack.Screen
            name="CustomersScreen" component={CustomersScreen}
            options={{
                headerShown: false,
            }}
        />

        <Stack.Screen
            name="CustomersFilterScreen" component={CustomersFilterScreen}
            options={{
                headerShown: false,
            }}
        />

        <Stack.Screen
            name="CustomersCreateScreen" component={CustomersCreateScreen}
            options={{
                headerShown: false,
            }}
        />

        <Stack.Screen
            name="CustomersUpdateScreen" component={CustomersUpdateScreen}
            options={{
                headerShown: false,
            }}
        />

        <Stack.Screen
            name="DetailCustomerScreen" component={DetailCustomerScreen}
            options={{
                headerShown: false,
            }}
        />
    </>)
}