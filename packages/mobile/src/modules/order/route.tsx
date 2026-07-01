import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { BagInContactScreen } from "./screens/bag-in-contact";
import { BagsScreen } from "./screens/bags";
import { BillDetailScreen } from "./screens/bill-detail";
import { BillPrinterScreen } from "./screens/bill-printer";
import { ConfirmOrderNewScreen } from "./screens/confirm-order-new";
import { CreateOrderOptionScreen } from "./screens/create-order-option/create-order-option";
import { DetailOrderScreen } from "./screens/detail-order";
import { OrderAddressScreen } from "./screens/order-address";
import { OrderCreateEditAddressScreen } from "./screens/order-create-edit-address";
import { OrderCreateEditVATScreen } from "./screens/order-create-edit-vat";
import { OrderDetailProducts } from "./screens/order-detail-product";
import { OrderExportVATScreen } from "./screens/order-export-vat";
import { OrdersHistoryScreen } from "./screens/orders-history";
import { PromoScreen } from "./screens/promo-screen";
import { SelectBillPaymentScreen } from "./screens/select-bill-payment";

const Stack = createNativeStackNavigator();
export const OrderStack = () => {
    return (<>
        <Stack.Screen
            name="BagsScreen" component={BagsScreen}
            options={{
                headerShown: false,
            }}
        />


        <Stack.Screen
            name="OrdersHistoryScreen" component={OrdersHistoryScreen}
            options={{
                headerShown: false,
            }}
        />
        <Stack.Screen
            name="DetailOrderScreen" component={DetailOrderScreen}
            options={{
                headerShown: false,
                gestureEnabled: false
            }}
        />



        <Stack.Screen
            name="BagInContactScreen" component={BagInContactScreen}
            options={{
                headerShown: false,
            }}
        />
        <Stack.Screen
            name="ConfirmOrderNewScreen" component={ConfirmOrderNewScreen}
            options={{
                headerShown: false,
                gestureEnabled: false
            }}
        />

        <Stack.Screen
            name="PromoScreen" component={PromoScreen}
            options={{
                headerShown: false,
            }}
        />

        <Stack.Screen
            name="OrderAddressScreen" component={OrderAddressScreen}
            options={{
                headerShown: false,
            }}
        />

        <Stack.Screen
            name="OrderCreateEditAddressScreen" component={OrderCreateEditAddressScreen}
            options={{
                headerShown: false,
            }}
        />

        <Stack.Screen
            name="OrderExportVATScreen" component={OrderExportVATScreen}
            options={{
                headerShown: false,
            }}
        />

        <Stack.Screen
            name="OrderCreateEditVATScreen" component={OrderCreateEditVATScreen}
            options={{
                headerShown: false,
            }}
        />

        <Stack.Screen
            name="OrderDetailProducts" component={OrderDetailProducts}
            options={{
                headerShown: false,
            }}
        />



        <Stack.Screen
            name="BillDetailScreen" component={BillDetailScreen}
            options={{
                headerShown: false,
            }}
        />

        <Stack.Screen
            name="SelectBillPaymentScreen" component={SelectBillPaymentScreen}
            options={{
                headerShown: false,
            }}
        />

        <Stack.Screen
            name="CreateOrderOptionScreen" component={CreateOrderOptionScreen}
            options={{
                headerShown: false,
            }}
        />



        <Stack.Screen
            name="BillPrinterScreen" component={BillPrinterScreen}
            options={{
                headerShown: false,
            }}
        />
    </>)
}