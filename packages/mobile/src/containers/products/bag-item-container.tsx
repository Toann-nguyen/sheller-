
import { Colors, Fonts, fontStyles, Images } from "app-assets";
import { ContactModel, CustomerModel } from "core-model";
import { CartInContactUseCase, CartInCustomerUseCase } from "core-modules";
import * as React from 'react';
import { Animated, DeviceEventEmitter, Image, PanResponder, StyleSheet, Text, TouchableOpacity, View } from "react-native";
interface IProps {
    data: ContactModel;
    navigation: any;
    customer?: CustomerModel;
}
export const BagItemContainer = ({ data, navigation, customer }: IProps) => {
    const [totalProductInBag, setTotalProduct] = React.useState(0);
    let pan: any = new Animated.ValueXY();
    let panResponder = PanResponder.create({
        onMoveShouldSetPanResponder: () => true,
        onPanResponderGrant: () => {
            pan.setOffset({
                x: pan.x._value,
                y: pan.y._value,
            });
        },
        onPanResponderMove: Animated.event([
            null,
            { dx: pan.x, dy: pan.y },
        ]),
        onPanResponderRelease: () => {
            pan.flattenOffset();
        },
    });
    React.useEffect(() => {
        getCart()
        let eventRefresh = DeviceEventEmitter.addListener("refreshCart", getCart)
        return () => {
            eventRefresh.remove()
        }
    }, [])

    const getCart = async () => {
        if (data) {
            let uc = new CartInContactUseCase(data?.id!);
            let res = await uc.process();
            if (res.Status && res.Data.data.length > 0) {
                let dataTemp = res.Data.data[0];
                setTotalProduct(dataTemp.items_qty)
            }
        }
        if (customer) {
            let uc = new CartInCustomerUseCase(customer?.id!);
            let res = await uc.process();
            if (res.Status && res.Data.data.length > 0) {
                let dataTemp = res.Data.data[0];
                setTotalProduct(dataTemp.items_qty)

            }
        }
    }

    const onNaviBag = () => {
        navigation.navigate('BagInContactScreen', { infoContact: data, customer })
    }

    return (
        <Animated.View
            style={[
                styles.container,
                {
                    transform: [
                        { translateX: pan.x },
                        { translateY: pan.y },
                    ],
                },
            ]}
            {...panResponder.panHandlers}
        >
            <TouchableOpacity onPress={onNaviBag} >
                <Image source={Images.iconStore} style={{ width: 52, height: 52 }} />
                {totalProductInBag > 0 &&
                    <View style={{
                        backgroundColor: Colors.semantic[1], width: 24, height: 24,
                        borderRadius: 12, position: 'absolute', justifyContent: 'center', alignItems: 'center',
                        zIndex: 1000,
                        right: 0,
                    }}>
                        <Text style={{ fontSize: 12, color: '#fff', fontFamily: Fonts.family.SFProDisplay }}>{totalProductInBag}</Text>
                    </View>
                }
                <Text style={[fontStyles.verySmallSub, { textAlign: 'center', marginTop: 4 }]}>Giỏ hàng</Text>
            </TouchableOpacity >
        </Animated.View>
    );
}

const styles = StyleSheet.create({
    container: {
        position: 'absolute',
        bottom: 80,
        right: 12,
    }
})