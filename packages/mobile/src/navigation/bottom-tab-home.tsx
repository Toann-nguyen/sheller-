
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import * as React from 'react';

import { Colors, fontStyles } from 'app-assets';
import { IconBase } from 'app-component';
import { Platform, Text, TouchableOpacity } from 'react-native';
import { HomeScreen } from '../modules/home/screens/home';
import { CategoriesScreen } from '../modules/product/screens/categories';
import { ProfilesScreen } from '../modules/profile/screens/profiles';
import { BottomTabCare } from './bottom-tab-care';
const Tab = createBottomTabNavigator();
export const BottomTabHome = () => {
    return <Tab.Navigator
        initialRouteName='HomeScreen'
        screenOptions={({ route, navigation }) => ({
            tabBarIcon: ({ focused, color, size }) => {
                let iconName: any;
                if (route.name === 'HomeScreen') {
                    iconName = focused ? 'home-outline' : 'home-outline';
                }
                if (route.name === 'BottomTabCareScreen') {
                    iconName = focused ? 'listcontact-outline' : 'listcontact-outline';
                }
                if (route.name === 'CreateOrderPosTab') {
                    iconName = focused ? 'pos-outline' : 'pos-outline';
                }
                if (route.name === 'CategoriesScreen') {
                    iconName = focused ? 'product' : 'product';
                }
                if (route.name === 'ProfilesScreen') {
                    iconName = focused ? 'more-outline' : 'more-outline';
                }
                return <IconBase name={iconName} size={20} color={color} />
            },
            tabBarLabel: ({ focused, color }) => {
                let tabName: any;

                if (route.name === 'HomeScreen') {
                    tabName = "Tổng quan"
                }
                if (route.name === 'BottomTabCareScreen') {
                    tabName = "Chăm sóc"
                }
                if (route.name === 'CreateOrderPosTab') {
                    tabName = "POS"
                }
                if (route.name === 'CategoriesScreen')
                    tabName = "Sản phẩm"
                if (route.name === 'ProfilesScreen') {
                    tabName = "Tài khoản"
                }

                return <Text style={[fontStyles.verySmall, { color }]}>{tabName}</Text>
            },
            tabBarButton: props => {
                if (route.name === "BottomTabCareScreen")
                    return <TouchableOpacity {...props} onPress={() => {
                        navigation.navigate('BottomTabCare')
                    }}>
                        {props.children}
                    </TouchableOpacity>
                if (route.name === "CreateOrderPosTab")
                    return <TouchableOpacity {...props} onPress={() => {
                        navigation.navigate('CreateOrderPosScreen')
                    }}>
                        {props.children}
                    </TouchableOpacity>

                return <TouchableOpacity {...props} />
            },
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
        <Tab.Screen name="HomeScreen" component={HomeScreen}
            options={{
                headerShown: false,
                title: 'Trang chủ'
            }} />
        <Tab.Screen name="BottomTabCareScreen" component={BottomTabCare}
            options={{
                headerShown: false,
                title: 'Trang chủ'
            }} />
        {/* <Tab.Screen name="CreateOrderPosTab" component={CreateOrderPosScreen}
            options={{
                headerShown: false,
                title: 'Trang chủ'
            }} /> */}
        <Tab.Screen name="CategoriesScreen" component={CategoriesScreen}
            options={{
                headerShown: false,
                title: 'Trang chủ'
            }} />
        <Tab.Screen name="ProfilesScreen" component={ProfilesScreen}
            options={{
                headerShown: false,
                title: 'Trang chủ'
            }} />

    </Tab.Navigator>
}