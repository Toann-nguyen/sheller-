import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { DetailContactScreen } from "./screens/detail-contact";
import { DetailContactAddProductsFavouriesScreen } from "./screens/detail-contact-add-product-favouries";
import { DetailContactCreateOrderScreen } from "./screens/detail-contact-create-order";
import { DetailContactInformationScreen } from "./screens/detail-contact-information";
import { DetailContactNoteScreen } from "./screens/detail-contact-note";
import { DetailContactOrdersScreen } from "./screens/detail-contact-oders";
import { DetailContactPaymentsScreen } from "./screens/detail-contact-payment";
import { DetailContactSendEmailScreen } from "./screens/detail-contact-send-email";
import { DetailContactTestScreen } from "./screens/detail-contact-test";
import { DetailContactUpdateInfoScreen } from "./screens/detail-contact-update-info";
import { ListContactFilterScreen } from "./screens/list-contact-filter";

const Stack = createNativeStackNavigator();
export const ContactStack = () => {
    return (<>
        <Stack.Screen
            name="DetailContactScreen" component={DetailContactScreen}
            options={{
                headerShown: false,
            }}
        />

        <Stack.Screen
            name="DetailContactSendEmailScreen" component={DetailContactSendEmailScreen}
            options={{
                headerShown: false,
            }}
        />

        <Stack.Screen
            name="DetailContactCreateOrderScreen" component={DetailContactCreateOrderScreen}
            options={{
                headerShown: false,
            }}
        />

        <Stack.Screen
            name="DetailContactOrdersScreen" component={DetailContactOrdersScreen}
            options={{
                headerShown: false,
            }}
        />
        <Stack.Screen
            name="DetailContactPaymentsScreen" component={DetailContactPaymentsScreen}
            options={{
                headerShown: false,
            }}
        />
        <Stack.Screen
            name="DetailContactTestScreen" component={DetailContactTestScreen}
            options={{
                headerShown: false,
            }}
        />

        <Stack.Screen
            name="DetailContactUpdateInfoScreen" component={DetailContactUpdateInfoScreen}
            options={{
                headerShown: false,
            }}
        />

        <Stack.Screen
            name="ListContactFilterScreen" component={ListContactFilterScreen}
            options={{
                headerShown: false,
                animation: 'slide_from_right',
            }}
        />

        <Stack.Screen
            name="DetailContactAddProductsFavouriesScreen" component={DetailContactAddProductsFavouriesScreen}
            options={{
                headerShown: false,
            }}
        />
        <Stack.Screen
            name="DetailContactNoteScreen" component={DetailContactNoteScreen}
            options={{
                headerShown: false,
            }}
        />
        <Stack.Screen
            name="DetailContactInformationScreen" component={DetailContactInformationScreen}
            options={{
                headerShown: false,
            }}
        />

    </>)
}