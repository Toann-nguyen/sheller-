import { Colors } from "app-assets";
import { currencyFormat } from "app-common";
import { CURRENCY_MONEY } from "core-assets";
import { ORDER_PAY_TYPE } from "core-server";
import { observer } from "mobx-react";
import * as React from 'react';
import { Dimensions, StyleSheet, Text, View } from "react-native";
import Icon from "react-native-vector-icons/Ionicons";
const width = Dimensions.get('window').width;

interface IProps {
    item: any;
}
export const ItemSellProductHistory = observer(({ item }: IProps) => {

    return (
        <View style={styles.container}>
            <Text style={{ textAlignVertical: 'center' }}>
                <Icon name="ios-document-text-outline" size={20} color={Colors.background.Base} /> Đã mua đơn hàng: <Text style={{ fontWeight: "600" }}>{item?.care_data?.order_code}</Text> vào lúc
                <Text style={{ fontWeight: "600" }}> {item?.created_at} </Text>
                {item?.care_data.pay_type === 'PAY_OFF' &&
                    <Text> đơn hàng đã thanh toán hết <Text style={{ fontWeight: "600" }}>{currencyFormat(item.care_data.grand_total)} {CURRENCY_MONEY.VND} </Text></Text>
                }
                {item?.care_data.pay_type === ORDER_PAY_TYPE.MULTIPLE &&
                    <Text> đơn hàng đặt cọc <Text style={{ fontWeight: "600" }}>{currencyFormat(parseFloat(item.care_data.deposit_amount))} {CURRENCY_MONEY.VND} </Text></Text>
                }

            </Text>
            {(item?.care_data.pay_type === 'NO_PAY' || item?.care_data.pay_type === ORDER_PAY_TYPE.MULTIPLE) &&
                <Text style={{ fontWeight: "600" }}>Hẹn lịch thanh toán: </Text>
            }
            {item.care_data.payment_plans && item.care_data.payment_plans.map((obj) =>
                <Text style={{ marginLeft: 16 }}> * {obj.amount} {CURRENCY_MONEY.VND} vào ngày {obj.date}</Text>
            )}
        </View>
    );
})


const styles = StyleSheet.create({
    container: {
        paddingVertical: 8,
        borderBottomWidth: 1,
        borderColor: Colors.border.Gray,
        paddingHorizontal: 16,
    },
    viewContent: {
        marginLeft: 16,
        flex: 1,
    },
    image: {
        width: 50,
        height: 50,
        resizeMode: 'cover'
    },
    viewAction: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
    }
})