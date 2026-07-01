
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import * as React from 'react';

import { Colors, fontStyles } from 'app-assets';
import { IconBase } from 'app-component';
import { Platform, Text } from 'react-native';
import { ListContactScreen } from '../modules/contact/screens/list-contact';
import { OrdersAllScreen } from '../modules/order/screens/orders-all';
import { BillsAllScreen } from '../modules/payment/screens/list-bill-all';
const Tab = createBottomTabNavigator();
export const BottomTabCare = () => {
    return <Tab.Navigator
        initialRouteName='ListContactScreen'
        screenOptions={({ route }) => ({
            tabBarIcon: ({ focused, color, size }) => {
                let iconName: any;
                if (route.name === 'ListContactScreen') {
                    iconName = focused ? 'listcontact' : 'listcontact-outline';
                }
                if (route.name === 'OrdersAllScreen') {
                    iconName = focused ? 'task-outline' : 'task-outline';
                }
                if (route.name === 'BillsAllScreen') {
                    iconName = focused ? 'bill-outline' : 'bill-outline';
                }

                // if (route.name === 'ProfilesScreen') {
                //     iconName = focused ? 'more-outline' : 'more-outline';
                // }
                return <IconBase name={iconName} size={size} color={color} />
                // return <IconI name={iconName} size={size} color={color} />;
            },
            tabBarLabel: ({ focused, color }) => {
                let tabName: any;

                if (route.name === 'ListContactScreen') {
                    tabName = "Chăm sóc contact"
                }
                if (route.name === 'OrdersAllScreen') {
                    tabName = "Đơn hàng"
                }
                if (route.name === 'BillsAllScreen')
                    tabName = "Phiếu thu"
                return <Text style={[fontStyles.verySmall, { color }]}>{tabName}</Text>
            },
            // tabBarButton: ({ onPress }) => {
            //     if (route.name === 'CreateOrderPosScreen') {
            //         return null;
            //     }
            //     return onPress;
            // },
            tabBarLabelPosition:'below-icon',
            tabBarActiveTintColor: Colors.text.Base,
            tabBarInactiveTintColor: 'gray',
            tabBarStyle: {
                shadowColor: "#000",
                shadowOffset: {
                    width: 0,
                    height: 2,
                },
                shadowOpacity: 0.25,
                shadowRadius: 3.84,
                elevation: 5,
                backgroundColor: "#fff",
                paddingTop: Platform.OS === 'ios' ? 7 : 0,
                // borderTopLeftRadius: 16,
                // borderTopRightRadius: 16,
            },
        })}
    >
        {/* <Tab.Screen name="HomeScreen" component={HomeScreen}
            options={{
                headerShown: false,
                title: 'Trang chủ'
            }} /> */}
        <Tab.Screen name="ListContactScreen" component={ListContactScreen}
            options={{
                headerShown: false,
                title: 'Trang chủ'
            }} />
        <Tab.Screen name="OrdersAllScreen" component={OrdersAllScreen}
            options={{
                headerShown: false,
                title: 'Trang chủ'
            }} />

        {/* <Tab.Screen name="CategoriesScreen" component={CategoriesScreen}
            options={{
                headerShown: false,
                title: 'Trang chủ'
            }} /> */}

        <Tab.Screen name="BillsAllScreen" component={BillsAllScreen}
            options={{
                headerShown: false,
                title: 'Trang chủ'
            }} />
        {/* <Tab.Screen name="ProfilesScreen" component={ProfilesScreen}
            options={{
                headerShown: false,
                title: 'Trang chủ'
            }} /> */}

    </Tab.Navigator>
}