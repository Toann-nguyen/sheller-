import { Colors, fontStyles } from "app-assets";
import { DV_HEIGHT } from "app-common";
import { Default } from "app-component";
import { ORDER_PAY_TYPE } from "core-server";
import { observer } from "mobx-react";
import * as React from 'react';
import { Animated, LayoutAnimation, TouchableOpacity, View } from "react-native";
import { TabBar, TabView } from "react-native-tab-view";
import { ListOrderOfContact } from "../../../containers/detail-contact/list-order-of-contact";
import styles from "./styles/detail-contact-call";

let dataTab = [
    { key: 'all', title: 'Tất cả đơn' },
    { key: ORDER_PAY_TYPE.PAYOFF, title: 'Thanh toán một kỳ' },
    { key: ORDER_PAY_TYPE.MULTIPLE, title: 'Thanh toán nhiều kỳ' },
    { key: ORDER_PAY_TYPE.NO_PAY, title: 'Chưa thanh toán' },
]

interface IProps {
    navigation: any;
    route: any;
}
export const DetailContactOrdersScreen = observer(({ navigation, route }: IProps) => {
    const [index, setIndex] = React.useState(0);

    let infoContact = route.params?.infoContact;
    let customer = route.params?.customer;

    let level = route.param?.level;

    const renderTabBar = props => {
        return <TabBar {...props} scrollEnabled
            style={{ backgroundColor: '#fff', height: 40 }}
            indicatorStyle={{ backgroundColor: 'transparent' }}
            renderTabBarItem={(props) => {
                let index = dataTab.findIndex(x => x.key === props.key)
                return <TouchableOpacity
                    style={{
                        paddingHorizontal: 12,
                        height: 40,
                        justifyContent: 'center',
                        alignItems: 'center',
                        borderBottomWidth: props.navigationState.index === index ? 2 : 0,
                        borderBottomColor: Colors.primary[1]
                    }}
                    onPress={() => {
                        LayoutAnimation.easeInEaseOut();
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
        return <ListOrderOfContact customerId={customer?.id} lead_id={infoContact?.id} payType={route.key} navigation={navigation} />
    }

    return (
        <View style={styles.container}>
            {customer &&
                <Default title={customer?.name || customer.firstname} leftButton />
            }
            {infoContact &&
                <Default title={infoContact.firstname} leftButton />
            }
            <TabView
                style={{ height: DV_HEIGHT }}
                navigationState={{ index: index, routes: dataTab }}
                renderScene={({ route, }) => {
                    return renderScreen(route)
                }}
                onIndexChange={index => {
                    setIndex(index)
                }}
                renderTabBar={renderTabBar}
                // sceneContainerStyle={{
                //     width: Dimensions.get('window').width,
                //     height: Dimensions.get('window').height,
                // }}
            />

        </View>
    );
})