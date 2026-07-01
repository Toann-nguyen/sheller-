import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { AccountantBillDetailScreen } from "./screens/accountant-bill-detail";
import { AccountantConfirmScreen } from "./screens/accountant-confirm";
import { AddBillDetailScreen } from "./screens/add-bill-detail";
import { AddBillListScreen } from "./screens/add-bill-list";
import { BillsAccountantScreen } from "./screens/list-bill-accountant";

const Stack = createNativeStackNavigator();
export const PaymentStack = () => {
    return (<>
        <Stack.Screen
            name="AddBillListScreen" component={AddBillListScreen}
            options={{
                headerShown: false,
            }}
        />

        <Stack.Screen
            name="AddBillDetailScreen" component={AddBillDetailScreen}
            options={{
                headerShown: false,
            }}
        />

        <Stack.Screen
            name="BillsAccountantScreen" component={BillsAccountantScreen}
            options={{
                headerShown: false,
            }}
        />

        <Stack.Screen
            name="AccountantBillDetailScreen" component={AccountantBillDetailScreen}
            options={{
                headerShown: false,
            }}
        />

        <Stack.Screen
            name="AccountantConfirmScreen" component={AccountantConfirmScreen}
            options={{
                headerShown: false,
            }}
        />
    </>)
}