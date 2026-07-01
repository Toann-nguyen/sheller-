import { Colors, fontStyles } from "app-assets";
import { currencyFormat } from "app-common";
import { CURRENCY_MONEY } from "core-assets";
import { ORDER_PAY_TYPE } from "core-server";
import { observer } from "mobx-react";
import moment from "moment";
import { Stack } from "native-base";
import * as React from 'react';
import { Dimensions, StyleSheet, Text, TouchableOpacity } from "react-native";
const width = Dimensions.get('window').width;

interface IProps {
    item: any;
    navigation: any;
}
export const ItemOrderInBill = observer(({ navigation, item }: IProps) => {
    let titlePayment = '';
    if (item.pay_type === 'PAY_OFF')
        titlePayment = 'Một kỳ thanh toán hết'
    if (item.pay_type === ORDER_PAY_TYPE.MULTIPLE)
        titlePayment = 'Thanh toán nhiều kỳ'
    if (item.pay_type === 'NO_PAY')
        titlePayment = 'Chưa thanh toán'

    let status = item.payment_status_title;
    if (item.payment_status === 2) {
        status = item.payment_confirmation_status_title;
    }

    return (
        <TouchableOpacity style={styles.container}
            onPress={() => navigation.navigate('DetailOrderScreen', { id: item.id })}
        >
            <Stack flexDirection={'row'} justifyContent="space-between">
                <Stack marginBottom={1} space={1}>
                    <Text style={fontStyles.title}>#{item.code} </Text>
                    <Text style={fontStyles.txtNeutral2}>{moment(item.created_at, 'DD/MM/YYYY HH:mm:ss').format('HH:mm DD/MM/YYYY')}</Text>
                </Stack>
                <Stack alignItems="center" space={0.5}>
                    <Text style={fontStyles.txtPrice}>{currencyFormat(item.value_total)} {CURRENCY_MONEY.VND}</Text>
                    {(item.pay_type === 'NO_PAY' || item.payment_status === 1) &&
                        <Text style={fontStyles.verySmallSub}>(Chưa thanh toán)</Text>
                    }
                    {(item.pay_type === 'NO_PAY' || item.payment_status === 1) &&
                        <TouchableOpacity
                            onPress={() => navigation.navigate('AddBillDetailScreen', { id: item.id })}
                            style={{ backgroundColor: Colors.background2[2], paddingHorizontal: 6, paddingVertical: 2, borderRadius: 4, }}>
                            <Text style={fontStyles.primarySmall}>Thêm phiếu thu</Text>
                        </TouchableOpacity>
                    }
                    {item.pay_type === 'NO_PAY' ?
                        <Text style={fontStyles.verySmallSub}>Chưa có phiếu thu</Text>
                        :
                        <Text style={fontStyles.verySmallSub}>Chưa đủ phiếu thu</Text>
                    }
                </Stack>
            </Stack>
            {item?.shipping_address &&
                <Stack marginTop={1}>
                    <Text style={fontStyles.sub}>Giao đến: {item?.shipping_address?.address}, {item?.shipping_address?.ward}, {item?.shipping_address?.district}, {item?.shipping_address?.province}</Text>
                </Stack>
            }
        </TouchableOpacity>
    );
})


const styles = StyleSheet.create({
    container: {
        paddingVertical: 8,
        borderBottomWidth: 1,
        borderColor: Colors.border.Gray,
        paddingHorizontal: 12,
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