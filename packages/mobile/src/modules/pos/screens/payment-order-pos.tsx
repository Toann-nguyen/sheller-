import Clipboard from "@react-native-clipboard/clipboard";
import { Colors, fontStyles, Images } from "app-assets";
import { currencyFormat } from "app-common";
import { ButtonBase, Default } from "app-component";
import { useStores } from "app-store";
import { CURRENCY_MONEY } from "core-assets";
import { CreateOrderPosProvider } from "core-modules";
import { bagMultiRealm, bagRealm } from "core-realm";
import { cacheService } from "core-service";
import { observer } from "mobx-react";
import { Stack, Toast } from "native-base";
import * as React from 'react';
import { Alert, Image, LayoutAnimation, Text, TouchableOpacity, View } from "react-native";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import Icon from 'react-native-vector-icons/Ionicons';
import styles from "./styles/payment-order-pos";
interface IProps {
    navigation: any;
    route: any;
}
export const PaymentOrderPOSScreen = observer(({ navigation, route }: IProps) => {
    let provider: CreateOrderPosProvider = route.params.provider;
    let callBack = route.params?.callBack;
    const { uiStore } = useStores();

    React.useEffect(() => {
        if (cacheService.listPaymentMethods.length > 0) {
            provider.paymentMethod = cacheService.listPaymentMethods[0];
            if (cacheService.listPaymentMethods[0].money_accounts.length > 0) {
                provider.money_account_id = cacheService.listPaymentMethods[0].money_accounts[0].id;
            }
        }
    }, [])

    const onSelectPaymentMethod = (item) => {
        LayoutAnimation.easeInEaseOut();
        provider.paymentMethod = item;
        provider.money_account_id = undefined;
        if (item.money_accounts.length > 0) {

            provider.money_account_id = item.money_accounts[0].id
        }
    }

    const copyToClipboard = (money) => {
        let stringCopy = `STK: ${money.number}\n Chủ tài khoản: ${money.owner} \n Ngân hàng: ${money.bank_name}`
        Clipboard.setString(stringCopy);
        Toast.show({ title: "Copy thành công", placement: "top", backgroundColor: Colors.primary[1], duration: 3000 })
    };

    const onPayment = async () => {
        await uiStore.showLoading()
        let res = await provider.createOrder();
        uiStore.hideLoading()

        if (res.status) {
            let bagMultiInstance = bagMultiRealm.getInstance();
            let bagInstance = bagRealm.getInstance();
            bagMultiInstance.deleteWithIdPOS(provider.id);
            bagInstance.deleteWithBagIdPOS([provider.id]);
            Toast.show({ title: "Thanh toán thành công", placement: "top", backgroundColor: Colors.primary[1], duration: 3000 })
            callBack(true);
            navigation.goBack();
        } else {
            Alert.alert('Thông báo', res.message)
        }
    }


    return (
        <View style={styles.container}>
            <Default title="Thanh toán" leftButton />
            <KeyboardAwareScrollView bounces={false}>
                <Stack justifyContent={"center"} mt={10} alignItems="center" space={3}>
                    <Text style={fontStyles.txtNormal}>Tổng khách cần trả</Text>
                    <Text style={fontStyles.titleVeryLarge}>{currencyFormat(provider.total_payment_price)} {CURRENCY_MONEY.VND}</Text>
                </Stack>
                <Stack mt={10} px={3} space={3}>
                    <Text style={fontStyles.titleLarge}>Phương thức thanh toán</Text>
                    <Stack space={3}>
                        {cacheService.listPaymentMethods.map((item, index) =>
                            <View key={index}>
                                <TouchableOpacity style={styles.btnSelect} onPress={() => { onSelectPaymentMethod(item) }}>
                                    <Icon name={provider.paymentMethod?.id === item.id ? 'radio-button-on-outline' : "ellipse-outline"} size={14}
                                        color={Colors.neutral[2]}
                                        style={{ marginRight: 8 }} />
                                    <Text style={fontStyles.title}>{item.name}</Text>
                                </TouchableOpacity>
                                {provider.paymentMethod?.id === item.id && item.money_accounts && item.money_accounts.length > 0 &&
                                    <Stack space={3} marginTop={3}>
                                        {item.money_accounts.map((money, j) =>
                                            <TouchableOpacity key={j}
                                                onPress={() => {
                                                    LayoutAnimation.easeInEaseOut();
                                                    provider.money_account_id = money.id;
                                                }}
                                                style={[styles.btnMenu, { backgroundColor: money.id === provider.money_account_id ? Colors.primary[2] : "#fff" }]}>
                                                <Stack flexDirection={"row"} alignItems="center">
                                                    <Image style={styles.img}
                                                        source={Images.iconBank} />
                                                    <Stack marginLeft={3} space={1.5}>
                                                        <Text style={fontStyles.title}>{money.owner}</Text>
                                                        <Stack>
                                                            <Text style={fontStyles.subBase}>{money.number} - {money.bank_name}</Text>
                                                            <Text style={fontStyles.sub}>{money.account_type.text}</Text>
                                                        </Stack>
                                                    </Stack>
                                                </Stack>
                                                <TouchableOpacity onPress={() => copyToClipboard(money)}>
                                                    <Icon name="copy-outline" size={18} color={Colors.neutral[2]} />
                                                </TouchableOpacity>
                                            </TouchableOpacity>
                                        )}
                                    </Stack>
                                }
                            </View>
                        )}
                    </Stack>
                </Stack>
            </KeyboardAwareScrollView>
            <Stack position={"absolute"} bottom={0} left={0} right={0} padding={3} paddingBottom={5} backgroundColor="#fff" shadow={3}>
                <ButtonBase style={{ width: '100%' }} label="Thanh toán" onPress={onPayment} template="PRIMARY" />
            </Stack>
        </View>
    );
})