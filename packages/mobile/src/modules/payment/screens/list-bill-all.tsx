import { Colors, fontStyles } from "app-assets";
import { DV_WIDTH } from "app-common";
import { IconBase } from "app-component";
import { BillPaymentStatus, hitSlop } from "core-assets";
import { observer } from "mobx-react";
import { Stack } from "native-base";
import * as React from 'react';
import { Animated, Text, TouchableOpacity, View } from "react-native";
import { TabBar } from "react-native-tab-view";
import { ListBillContainer } from "../../../containers/payment/list-bill";
import styles from "./styles/bills-all";
let dataTab = [
    { key: BillPaymentStatus.ALL, title: 'Tất cả' },
    { key: BillPaymentStatus.ABOUT_TO_EXPIRE, title: 'Sắp quá hạn' },
    { key: BillPaymentStatus.OUT_OF_DATE, title: 'Quá hạn' },
    { key: BillPaymentStatus.DONE, title: 'Đã thu' },
]

interface IProps {
    navigation: any;
    route: any;
}
export const BillsAllScreen = observer(({ navigation, route }: IProps) => {
    const [index, setIndex] = React.useState(0);

    const renderTabBar = props => {
        return <TabBar {...props}
            style={{ backgroundColor: '#fff', height: 40 }}
            indicatorStyle={{ backgroundColor: 'transparent' }}
            renderTabBarItem={(props) => {
                let index = dataTab.findIndex(x => x.key === props.key as any)
                return <TouchableOpacity
                    style={{
                        width: DV_WIDTH / 4,
                        // paddingHorizontal: 12,
                        height: 40,
                        justifyContent: 'center',
                        alignItems: 'center',
                        borderBottomWidth: props.navigationState.index === index ? 2 : 0,
                        borderBottomColor: Colors.primary[1]
                    }}
                    onPress={() => {
                        // LayoutAnimation.easeInEaseOut();
                        setIndex(index)
                    }}
                >
                    <Animated.Text style={[fontStyles.title, {
                        color: props.navigationState.index === index ? Colors.primary[1] : Colors.neutral[2],
                    }]}>{props.route.title}</Animated.Text>
                </TouchableOpacity>
            }
            }
        />
    };

    return (
        <View style={styles.container}>
            <Stack style={styles.header}>
                <View style={{ width: 40 }} />
                <View style={{ alignItems: 'center' }}>
                    <Text style={styles.txtTitle}>Thanh toán</Text>
                </View>
                <View style={{ width: 40, justifyContent: 'flex-end', alignItems: 'center' }}>
                    <TouchableOpacity onPress={() => navigation.navigate('BottomTabHome')}
                        hitSlop={hitSlop}>
                        <IconBase name="home-outline" size={20} color={Colors.primary[1]} />
                    </TouchableOpacity>
                </View>
            </Stack >
            <ListBillContainer navigation={navigation} />
        </View>
    );
})