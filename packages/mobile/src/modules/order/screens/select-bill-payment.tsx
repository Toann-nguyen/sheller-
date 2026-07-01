import Clipboard from '@react-native-clipboard/clipboard';
import { Colors, fontStyles, Images } from "app-assets";
import { Default } from "app-component";
import { useStores } from "app-store";
import { OrderAPI } from "core-server";
import { cacheService } from "core-service";
import { observer } from "mobx-react";
import moment from "moment";
import { Stack, Toast } from "native-base";
import * as React from 'react';
import { DeviceEventEmitter, Image, LayoutAnimation, ScrollView, Text, TouchableOpacity, View } from "react-native";
import Icon from 'react-native-vector-icons/Ionicons';
import { ItemBillInPayment } from "../../../components/item-list/item-bill-in-payment";
import styles from "./styles/select-payment-step";
interface IProps {
    navigation: any;
    route: any;
}
export const SelectBillPaymentScreen = observer(({ navigation, route }: IProps) => {
    const { uiStore } = useStores();
    let [paymentMethod, setPaymentMethod] = React.useState<any>();
    let [money_account_id, setAccountMoneyId] = React.useState<any>();
    let bills = route.params?.bills;

    React.useEffect(() => {
        if (cacheService.listPaymentMethods.length > 0) {
            setPaymentMethod(cacheService.listPaymentMethods[0])
            if (cacheService.listPaymentMethods[0].money_accounts.length > 0) {
                setAccountMoneyId(cacheService.listPaymentMethods[0].money_accounts[0].id)
            }
        }
    }, [])

    const onPayment = async () => {
        uiStore.showLoading()
        for (let i = 0; i < bills.length; i++) {
            let param = {
                id: bills[i].id,
                payment_method_id: paymentMethod.id,
                money_account_id,
                payment_date: moment().format('YYYY-MM-DD'),
                status: 2,
            }
            await OrderAPI.updateBills(param);
        }
        uiStore.hideLoading();
        Toast.show({ title: "Thanh toán thành công", placement: "top", backgroundColor: Colors.primary[1], duration: 3000 })
        DeviceEventEmitter.emit('refreshDetailOrder')
        DeviceEventEmitter.emit('refreshDetailBill')
        navigation.goBack();
    }

    const onSelectPaymentMethod = (item) => {
        LayoutAnimation.easeInEaseOut();
        setPaymentMethod(item);
        if (item.id !== paymentMethod?.id) {
            setAccountMoneyId(undefined);
            if (item.money_accounts.length > 0) {
                setAccountMoneyId(item.money_accounts[0].id)
            }
        }


    }

    const copyToClipboard = (money) => {
        let stringCopy = `STK: ${money.number}\n Chủ tài khoản: ${money.owner} \n Ngân hàng: ${money.bank_name}`
        Clipboard.setString(stringCopy);
        Toast.show({ title: "Copy thành công", placement: "top", backgroundColor: Colors.primary[1], duration: 3000 })
    };

    return (
        <View style={styles.container}>
            <Default leftButton title={'Thanh toán'} />
            <ScrollView contentContainerStyle={{ paddingBottom: 70 }} showsVerticalScrollIndicator={false}>

                <Stack space={0}>
                    <Text style={[styles.txtTitle, { marginHorizontal: 12, marginBottom: 8 }]}>Các phiếu sẽ được thanh toán:</Text>
                    {bills.map((item, index) =>
                        <ItemBillInPayment item={item} key={index} is_not_opacity />
                    )}
                </Stack>

                <Stack padding={3} space={4}>
                    <Stack space={1}>
                        <Text style={styles.txtTitle}>Phương thức thanh toán:</Text>
                        <Text style={fontStyles.subItalic}>(Chọn một trong các phương thức thanh toán ở bên dưới để thanh toán các phiếu thu ở trên)</Text>
                    </Stack>
                    <Stack space={3}>
                        {cacheService.listPaymentMethods.map((item, index) =>
                            <View key={index}>
                                <TouchableOpacity style={styles.btnSelect} onPress={() => { onSelectPaymentMethod(item) }}>
                                    <Icon name={paymentMethod?.id === item.id ? 'radio-button-on-outline' : "ellipse-outline"} size={14}
                                        color={Colors.neutral[2]}
                                        style={{ marginRight: 8 }} />
                                    <Text style={fontStyles.title}>{item.name}</Text>
                                </TouchableOpacity>
                                {paymentMethod?.id === item.id && item.money_accounts && item.money_accounts.length > 0 &&
                                    <Stack space={3} marginTop={3}>
                                        {item.money_accounts.map((money, j) =>
                                            <TouchableOpacity key={j}
                                                onPress={() => {
                                                    LayoutAnimation.easeInEaseOut();
                                                    setAccountMoneyId(money.id)
                                                }}
                                                style={[styles.btnMenu, { backgroundColor: money.id === money_account_id ? Colors.primary[2] : "#fff" }]}>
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

            </ScrollView>
            <Stack style={styles.viewBottom} space={3} shadow={3}>
                <TouchableOpacity style={styles.btnSubmit} onPress={onPayment}>
                    <Text style={fontStyles.txtWhiteLarge}>Thanh toán</Text>
                </TouchableOpacity>
            </Stack>
        </View >
    );
})