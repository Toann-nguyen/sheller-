import { Colors } from "app-assets";
import { currencyFormat } from "app-common";
import { CURRENCY_MONEY } from "core-assets";
import { observer } from "mobx-react";
import * as React from 'react';
import { StyleSheet, Text, View } from "react-native";
import Icon from "react-native-vector-icons/Ionicons";

interface IProps {
    item: any;
}
export const ItemBillProductHistory = observer(({ item }: IProps) => {

    return (
        <View style={styles.container}>
            <Text style={{ textAlignVertical: 'center' }}>
                <Icon name="ios-document-text-outline" size={20} color={Colors.background.Base} /> Đã tạo phiếu thu: <Text style={{ fontWeight: "600" }}>{item?.care_data?.bill_code} </Text>
                {item.care_data.bill_amount && <Text>(số tiền <Text style={{ fontWeight: "600" }}>{currencyFormat(item.care_data.bill_amount)} {CURRENCY_MONEY.VND})</Text> </Text>}
                vào lúc
                <Text style={{ fontWeight: "600" }}> {item?.created_at} </Text>

            </Text>
            <Text>Trạng thái phiếu thu: <Text style={{ fontWeight: "600" }}>{item.care_data.bill_status === 2 ? "Đã thu" : 'Chưa thu'}</Text></Text>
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