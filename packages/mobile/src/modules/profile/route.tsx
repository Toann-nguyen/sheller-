import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { ConfigScreen } from "./screens/config";
import { SwitchAccountScreen } from "./screens/list-account";
import { PreviewBillPrintingScreen } from "./screens/preview-bill-printing";
import { PrinterDetailScreen } from "./screens/printer-detail";
import { PrinterManagerScreen } from "./screens/printer-manager";
import { PrintingScreen } from "./screens/printing-setting";
import { PrivacyScreen } from "./screens/privacy";
import { SettingBillPrinterScreen } from "./screens/setting-bill-printer";
import { SettingPhoneScreen } from "./screens/setting-phone-default";
import { SettingsScreen } from "./screens/settings";
import { UpdateProfileScreen } from "./screens/update-profile";

const Stack = createNativeStackNavigator();
export const ProfileStack = () => {
    return (<>
        <Stack.Screen
            name="SettingPhoneScreen" component={SettingPhoneScreen}
            options={{
                headerShown: false,
            }}
        />
        <Stack.Screen
            name="SettingsScreen" component={SettingsScreen}
            options={{
                headerShown: false,
            }}
        />

        <Stack.Screen
            name="UpdateProfileScreen" component={UpdateProfileScreen}
            options={{
                headerShown: false,
            }}
        />
        <Stack.Screen
            name="PrintingScreen" component={PrintingScreen}
            options={{
                headerShown: false,
            }}
        />

        <Stack.Screen
            name="ConfigScreen" component={ConfigScreen}
            options={{
                headerShown: false,
            }}
        />
        <Stack.Screen
            name="SettingBillPrinterScreen" component={SettingBillPrinterScreen}
            options={{
                headerShown: false,
            }}
        />

        <Stack.Screen
            name="PreviewBillPrintingScreen" component={PreviewBillPrintingScreen}
            options={{
                headerShown: false,
            }}
        />

        <Stack.Screen
            name="PrinterManagerScreen" component={PrinterManagerScreen}
            options={{
                headerShown: false,
            }}
        />

        <Stack.Screen
            name="PrinterDetailScreen" component={PrinterDetailScreen}
            options={{
                headerShown: false,
            }}
        />
        <Stack.Screen
            name="PrivacyScreen" component={PrivacyScreen}
            options={{
                headerShown: false,
            }}
        />
        <Stack.Screen
            name="SwitchAccountScreen" component={SwitchAccountScreen}
            options={{
                headerShown: false,
            }}
        />
    </>)
}