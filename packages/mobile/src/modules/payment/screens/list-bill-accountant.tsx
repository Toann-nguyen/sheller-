import { Colors, fontStyles } from "app-assets";
import { DV_HEIGHT, DV_WIDTH } from "app-common";
import { Default } from "app-component";
import { BillPaymentStatus } from "core-assets";
import { observer } from "mobx-react";
import * as React from 'react';
import { Animated, TouchableOpacity, View } from "react-native";
import { TabBar, TabView } from "react-native-tab-view";
import { ListBillAccountantContainer } from "../../../containers/payment/list-bill-acountant";
import styles from "./styles/bills-all";
let dataTab = [
    { key: BillPaymentStatus.ALL, title: 'Tất cả' },
    { key: BillPaymentStatus.ABOUT_TO_EXPIRE, title: 'Chờ đối soát' },
    { key: BillPaymentStatus.DONE, title: 'Đã đối soát' },
]


interface IProps {
    navigation: any;
    route: any;
}
export const BillsAccountantScreen = observer(({ navigation, route }: IProps) => {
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

    const renderScreen = (route) => {
        return <ListBillAccountantContainer navigation={navigation} type={route.key} />
    }

    return (
        <View style={styles.container}>
            <Default title="Kế toán đối soát phiếu thu" leftButton />
            <TabView
                style={{ height: DV_HEIGHT }}
                navigationState={{ index: index, routes: dataTab as any }}
                renderScene={({ route, }) => {
                    return renderScreen(route)
                }}
                onIndexChange={index => {
                    setIndex(index)
                }}
                swipeEnabled={false}
                renderTabBar={renderTabBar}
                sceneContainerStyle={{
                    width: DV_WIDTH,
                    height: DV_HEIGHT,
                }}
            />
        </View>
    );
})