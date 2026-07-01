import { currencyFormat } from "app-common";
import { BaseList, Default } from "app-component";
import { CURRENCY_MONEY } from "core-assets";
import { ListOrderProvider } from "core-modules";
import { observer } from "mobx-react";
import { Stack } from "native-base";
import * as React from 'react';
import { Text, TouchableOpacity, View } from "react-native";
import styles from "./styles/orders-history";
interface IProps {
    navigation: any
}
export const OrdersHistoryScreen = observer(({ navigation }: IProps) => {
    const provider = React.useMemo(() => {
        let p = new ListOrderProvider();
        return p;
    }, [])

    const ItemOrderHistory = (item) => {
        return <TouchableOpacity onPress={() => navigation.navigate('DetailOrderScreen', { id: item.id, prev_screen: 'list' })}>
            <Stack style={styles.item} space={1}>
                <Text style={styles.txtCode}>#{item.code}</Text>
                <Text>Tổng tiền: <Text style={styles.txtPrice}>{currencyFormat(item.total_bill_amount)} {CURRENCY_MONEY.VND}</Text></Text>
                <Text style={styles.subTitle}>KH: {item.buyer_name}</Text>
                <Text style={styles.subTitle}>Email: {item.buyer_name}</Text>
                <Text style={styles.subTitle}>Địa chỉ: {item.buyer_address}</Text>
                <Text>Ngày đặt: {item.created_at}</Text>
                <Text>Trạng thái: {item.status}</Text>
            </Stack>
        </TouchableOpacity>
    }

    return (
        <View style={styles.container}>
            <Default leftButton title="Danh sách đơn hàng" />
            <BaseList dataProvider={provider}
                renderItem={({ item }) =>
                    ItemOrderHistory(item)
                }
            />
        </View>
    );
})