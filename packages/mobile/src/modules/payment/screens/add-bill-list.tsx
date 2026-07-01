

import { fontStyles } from "app-assets";
import { BaseList, Default } from "app-component";
import { ListOrderProvider } from "core-modules";
import { observer } from "mobx-react";
import { Stack } from "native-base";
import * as React from 'react';
import { Text, View } from "react-native";
import { ItemOrderInBill } from "../../../components/item-list/item-order-in-bill";
import styles from "./styles/add-bill-list";

interface IProps {
    navigation: any;
    route: any;
}
export const AddBillListScreen = observer(({ navigation, route }: IProps) => {
    let contactId = route.params?.contactId;
    let customerId = route.params?.customerId;
    let provider = React.useMemo(() => {
        let p = new ListOrderProvider();
        p.setFilter({
            status: "NEW",
            is_payment_done: 0
        })
        if (customerId) {
            p.filter.customer_ids = customerId;
        }
        if (contactId) {
            p.filter.lead_ids = contactId;
        }
        return p;
    }, [contactId, customerId])



    return (
        <View style={styles.container}>
            <Default title="Thanh toán/Thêm phiếu thu" leftButton />
            <Stack p={3} py={1}>
                <Text style={fontStyles.title}>Các đơn hàng cần thanh toán</Text>
            </Stack>
            <BaseList
                contentContainerStyle={{ paddingBottom: 200 }}
                dataProvider={provider}
                renderItem={({ item }) =>
                    <ItemOrderInBill item={item} navigation={navigation} />
                }
            />
        </View>
    );
})