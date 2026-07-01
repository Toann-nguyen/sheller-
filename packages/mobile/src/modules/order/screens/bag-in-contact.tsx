import { Colors, fontStyles, Images } from "app-assets";
import { DV_HEIGHT } from "app-common";
import { Default, IconBase } from "app-component";
import { observer } from "mobx-react";
import { Box } from "native-base";
import * as React from 'react';
import { Animated, Image, Text, TouchableOpacity, View } from "react-native";
import { TabView } from "react-native-tab-view";
import { ListFavouriesProductOrder } from "../../../containers/bag/list-favouries-in-bag";
import { ListHistoryProductOrder } from "../../../containers/bag/list-product-history-in-bag";
import { ListProductInBag } from "../../../containers/bag/list-product-in-bag";
import { SelectPricingOptionContainer } from "../../../containers/products/select-pricing-option";
import styles from "./styles/bag-in-contact";
interface IProps {
    navigation: any;
    route: any;
}
export const BagInContactScreen = observer(({ navigation, route }: IProps) => {
    const [index, setIndex] = React.useState(0);
    const [routes] = React.useState([
        { key: 'first', title: 'Giỏ hàng', icon: "cart-outline", iconActive: 'cart-outline' },
        { key: 'second', title: 'Quan tâm', icon: 'favorite-outline', iconActive: 'favorite' },
        { key: 'three', title: 'Gần đây', icon: 'recent-outline', iconActive: 'recent-outline' },
    ]);
    const infoContact = route.params?.infoContact;
    const customer = route.params?.customer;
    const [selectPriceOption, setSelectPricingOption] = React.useState(false)


    const priceOption = () => {
        return <TouchableOpacity onPress={() => setSelectPricingOption(true)}>
            <IconBase name="pricing-outline" size={24} color={Colors.primary[1]} />
        </TouchableOpacity>
    }

    const firstRoute = () => (
        <ListProductInBag navigation={navigation} infoContact={infoContact} customer={customer} />
    );

    const threeRoute = () => (
        <ListHistoryProductOrder navigation={navigation} infoContact={infoContact} customer={customer} />
    );

    const twoRoute = () => (
        <ListFavouriesProductOrder navigation={navigation} infoContact={infoContact} customer={customer} />
    );

    const renderTabBar = props => {
        return <Box flexDirection="row">
            {props.navigationState.routes.map((route, i) => {
                const color = index === i ? Colors.primary[1] : Colors.neutral[2];
                const borderColor = index === i ? Colors.primary[1] : Colors.neutral[3];
                return <Box borderBottomWidth="1" borderColor={borderColor} flex={1} alignItems="center">
                    <TouchableOpacity
                        style={{ width: '100%', justifyContent: 'center', alignItems: 'center', padding: 8, flexDirection: 'row' }}
                        onPress={() => {
                            setIndex(i);
                        }}>
                        <IconBase name={index === i ? route.iconActive : route.icon} size={16} color={color} />
                        <Animated.Text style={[fontStyles.title, {
                            color,
                            marginLeft: 4
                        }]}>{route.title}</Animated.Text>
                    </TouchableOpacity>
                </Box>;
            })}
        </Box>;
    };

    return (
        <View style={styles.container}>
            <Default leftButton title={customer ? customer.fullname : `${infoContact?.fullname}`} priceOption={priceOption} />
            <TabView
                style={{ height: DV_HEIGHT - 200 }}
                navigationState={{ index: index, routes: routes }}
                renderScene={({ route, }) => {
                    switch (route.key) {
                        case 'first':
                            return firstRoute();
                        case 'second':
                            return twoRoute();
                        case 'three':
                            return threeRoute();
                        default:
                            return null;
                    }
                }}
                onIndexChange={index => {
                    setIndex(index)
                }}
                renderTabBar={renderTabBar}
            />
            <TouchableOpacity
                onPress={() => { navigation.navigate('ProductsInContactScreen', { detail: infoContact, customer: customer }) }}
                style={{ position: 'absolute', right: 12, bottom: 100 }}>
                <Image source={Images.iconStoreHome} style={{ width: 52, height: 52 }} />
                <Text style={[fontStyles.verySmallSub, { textAlign: 'center', marginTop: 4 }]}>Đi chợ</Text>
            </TouchableOpacity>
            <SelectPricingOptionContainer isVisible={selectPriceOption} onClose={() => setSelectPricingOption(false)} contact={infoContact} />
        </View>
    );
})