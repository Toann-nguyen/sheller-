import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { CreateOrderPosScreen } from "./screens/create-order-pos";
import { ListOrderDarftPOSScreen } from "./screens/list-order-pos";
import { PaymentOrderPOSScreen } from "./screens/payment-order-pos";
import { ProductPOSSelectionScreen } from "./screens/product-pos-selection";

const Stack = createNativeStackNavigator();
export const POSStack = () => {
    return (<>
        <Stack.Screen
            name="CreateOrderPosScreen" component={CreateOrderPosScreen}
            options={{
                headerShown: false,
            }}
        />

        <Stack.Screen
            name="ProductPOSSelectionScreen" component={ProductPOSSelectionScreen}
            options={{
                headerShown: false,
            }}
        />

        <Stack.Screen
            name="ListOrderDarftPOSScreen" component={ListOrderDarftPOSScreen}
            options={{
                headerShown: false,
            }}
        />

        <Stack.Screen
            name="PaymentOrderPOSScreen" component={PaymentOrderPOSScreen}
            options={{
                headerShown: false,
            }}
        />
    </>)
}