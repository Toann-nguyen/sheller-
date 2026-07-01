import { Colors, fontStyles } from "app-assets";
import { currencyFormat } from "app-common";
import { CURRENCY_MONEY } from "core-assets";
import { ORDER_PAY_TYPE } from "core-server";
import { observer } from "mobx-react";
import moment from "moment";
import { Stack } from "native-base";
import * as React from 'react';
import { StyleSheet, Text, TouchableOpacity } from "react-native";

interface IProps {
    item: any;
    navigation: any;
}
export const ItemOrder = observer(({ navigation, item }: IProps) => {
    let titlePayment = '';
    if (item.pay_type === 'PAY_OFF')
        titlePayment = 'Một kỳ thanh toán hết'
    if (item.pay_type === ORDER_PAY_TYPE.MULTIPLE)
        titlePayment = 'Thanh toán nhiều kỳ'
    if (item.pay_type === 'NO_PAY')
        titlePayment = 'Chưa thanh toán'

    let status = item.payment_status_title;
    if (item.payment_status === 1) {
        status = "Chưa thanh toán"
    }
    if (item.payment_status === 2) {
        status = "Đang thanh toán"
    }
    if (item.payment_status === 3) {
        status = "Đã thanh toán"
    }

    let statusBill;
    if (item.status !== 'CANCELED' && item.total_bill_amount !== item.value_total) {
        statusBill = 'Chưa đủ phiếu thu';
    }
    if (item.status !== 'CANCELED' && item.total_bill_amount === 0 && item.value_total > 0) {
        statusBill = 'Chưa có phiếu thu';
    }

    return (
        <TouchableOpacity style={styles.container}
            onPress={() => navigation.navigate('DetailOrderScreen', { id: item.id })}
        >
            <Stack flexDirection={'row'} justifyContent="space-between">
                <Stack marginBottom={1} space={1}>
                    <Stack flexDirection={'row'}>
                        <Text style={fontStyles.title}>#{item.code} </Text>
                        {item.status === 'NEW' ?
                            <Text style={[fontStyles.primary, { fontStyle: 'italic' }]}>(Mới)</Text>
                            :
                            <Text style={[fontStyles.txtError, { fontStyle: 'italic' }]}>(Đã hủy)</Text>
                        }
                    </Stack>
                    <Text style={fontStyles.txtNeutral2}>{moment(item.created_at).format('HH:mm DD/MM/YYYY')}</Text>
                </Stack>
                <Stack alignItems="center" space={0.5}>
                    <Text style={fontStyles.txtPrice}>{currencyFormat(item.value_total)} {CURRENCY_MONEY.VND}</Text>
                    {status && item.status === 'NEW' &&
                        <Text style={fontStyles.verySmallSub}>({status})</Text>
                    }
                    {statusBill &&
                        <Text style={fontStyles.txtWarning}>{statusBill}</Text>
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