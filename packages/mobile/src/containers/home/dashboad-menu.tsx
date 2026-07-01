import { NavigationContext } from "@react-navigation/native";
import { Colors, fontStyles } from "app-assets";
import { DV_WIDTH } from "app-common";
import { IconBase } from "app-component";
import { ROLE } from 'core-assets';
import { checkPermission } from "core-common";
import { useCoreStores } from "core-store";
import { observer } from "mobx-react";
import { Stack } from "native-base";
import * as React from 'react';
import { Text, TouchableOpacity } from "react-native";
import Icon from "react-native-vector-icons/Ionicons";

let dataMenu = [
    {
        key: 0,
        route: 'CreateOrderOptionScreen',
        title: 'Tạo đơn',
        icon: 'bill-outline',
        color: Colors.primary[1],
    },
    // {
    //     key: 1,
    //     route: 'CreateOrderPosScreen',
    //     title: 'POS',
    //     icon: 'pos-outline',
    //     color: Colors.semantic[1],
    // },
    {
        key: 2,
        route: 'BottomTabCare',
        title: 'Chăm sóc',
        icon: 'listcontact-outline',
        color: Colors.semantic[7],
    },
    {
        key: 3,
        route: 'BillsAllScreen',
        parentRoute: "BottomTabCare",
        title: 'Thu tiền',
        icon: 'collectmoney-outline',
        color: Colors.semantic[6],
    },
    {
        key: 4,
        route: 'CategoriesScreen',
        title: 'Danh mục',
        icon: 'product',
        color: Colors.semantic[7],
    },
    {
        key: 5,
        route: 'OrdersAllScreen',
        parentRoute: "BottomTabCare",
        title: 'Đơn hàng',
        icon: 'task-outline',
        color: Colors.primary[1],
    },
    {
        key: 2,
        route: 'CustomersScreen',
        title: 'Khách hàng',
        icon: 'listcontact-outline',
        color: Colors.semantic[1],
    },
]

interface IProps {
}
export const DashboardMenu = observer(({ }: IProps) => {
    const navigation = React.useContext(NavigationContext);
    const onNavigate = (item) => {
        if (item?.parentRoute) {
            navigation?.navigate(item.parentRoute, {
                screen: item.route
            });
        } else {
            navigation?.navigate(item.route)
        }
    }

    const { sessionStore } = useCoreStores();

    return (
        <Stack style={{ flexDirection: 'row', flexWrap: 'wrap', marginTop: 12, }}>
            {dataMenu.map((item, index) =>
                <TouchableOpacity key={index}
                    onPress={() => onNavigate(item)}
                    style={{
                        paddingVertical: 8,
                        alignItems: 'center',
                        justifyContent: 'center',
                        marginBottom: 12,
                        width: (DV_WIDTH - 24 - 12 * 3) / 4,
                        // backgroundColor: Colors.background2[2],
                        marginLeft: 12,
                        borderRadius: 8,
                        height: 60,
                    }}
                >
                    <IconBase name={item.icon} size={30} color={item.color} />
                    <Text style={[fontStyles.sub, { width: (DV_WIDTH - 24) / 5, textAlign: 'center', marginTop: 4 }]}>{item.title}</Text>
                </TouchableOpacity>
            )}
            {sessionStore.profile?.role_info && sessionStore.profile?.role_info[0].role_id === ROLE.ROLE_TYPE_OWS_ACCOUNTANT &&
                <TouchableOpacity
                    onPress={() => navigation?.navigate("BillsAccountantScreen")}
                    style={{
                        paddingVertical: 8,
                        alignItems: 'center',
                        justifyContent: 'center',
                        marginBottom: 12,
                        width: (DV_WIDTH - 24 - 12 * 3) / 4,
                        // backgroundColor: Colors.background2[2],
                        marginLeft: 12,
                        borderRadius: 8,
                        height: 60,
                    }}
                >
                    <IconBase name='collectmoney-outline' size={30} color={Colors.primary[1]} />
                    <Text style={[fontStyles.sub, { width: (DV_WIDTH - 24) / 5, textAlign: 'center', marginTop: 4 }]}>Kế toán</Text>
                </TouchableOpacity>
            }
            {(checkPermission(ROLE.ROLE_TYPE_ADMIN) || checkPermission(ROLE.ROLE_TYPE_OWS_SALE_MANAGER)) &&
                <TouchableOpacity
                    onPress={() => navigation?.navigate("MenuReportScreen")}
                    style={{
                        paddingVertical: 8,
                        alignItems: 'center',
                        justifyContent: 'center',
                        marginBottom: 12,
                        width: (DV_WIDTH - 24 - 12 * 3) / 4,
                        // backgroundColor: Colors.background2[2],
                        marginLeft: 12,
                        borderRadius: 8,
                        height: 60,
                    }}
                >
                    <Icon name='stats-chart-outline' size={30} color={Colors.primary[1]} />
                    <Text style={[fontStyles.sub, { width: (DV_WIDTH - 24) / 5, textAlign: 'center', marginTop: 4 }]}>Báo cáo</Text>
                </TouchableOpacity>
            }
        </Stack>
    );
})