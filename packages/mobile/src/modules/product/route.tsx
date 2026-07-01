import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { ProductDetailScreen } from "./screens/product-detail";
import { ProductSelectionScreen } from "./screens/product-selection";
import { ProductsScreen } from "./screens/products";
import { ProductsInContactScreen } from "./screens/products-in-contact";

const Stack = createNativeStackNavigator();
export const ProductStack = () => {
    return (<>
        <Stack.Screen
            name="ProductSelectionScreen" component={ProductSelectionScreen}
            options={{
                headerShown: false,
            }}
        />

        <Stack.Screen
            name="ProductDetailScreen" component={ProductDetailScreen}
            options={{
                headerShown: false,
            }}
        />
        <Stack.Screen
            name="ProductsScreen" component={ProductsScreen}
            options={{
                headerShown: false,
            }}
        />

        <Stack.Screen
            name="ProductsInContactScreen" component={ProductsInContactScreen}
            options={{
                headerShown: false,
            }}
        />

    </>)
}