import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { LoginScreen } from "./screens/login";
import { LoginMoreScreen } from "./screens/login-more";

const Stack = createNativeStackNavigator();
export const AuthStack = () => {
    return (<>
        <Stack.Screen
            name="LoginScreen" component={LoginScreen}
            options={{
                headerShown: false,
            }}
        />
        <Stack.Screen
            name="LoginMoreScreen" component={LoginMoreScreen}
            options={{
                headerShown: false,
            }}
        />
    </>)
}