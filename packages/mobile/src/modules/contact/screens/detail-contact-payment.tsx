import { Colors } from "app-assets";
import { Default } from "app-component";
import { observer } from "mobx-react";
import * as React from 'react';
import { TouchableOpacity, View } from "react-native";
import Icon from "react-native-vector-icons/Ionicons";
import { ListBillsOfContact } from "../../../containers/detail-contact/list-bills-of-contact";
import styles from "./styles/detail-contact-call";

interface IProps {
    navigation: any;
    route: any;
}
export const DetailContactPaymentsScreen = observer(({ navigation, route }: IProps) => {
    let data = route.params?.infoContact;
    let customer = route.params?.customer;
    return (
        <View style={styles.container}>
            <Default title="Thanh toán" leftButton
                rightButton={() =>
                    <TouchableOpacity onPress={() => navigation.navigate('AddBillListScreen', { customerId: customer?.id, contactId: data?.id })}>
                        <Icon name="add-circle-outline" color={Colors.primary[1]} size={24} />
                    </TouchableOpacity>
                }
            />
            <ListBillsOfContact customer_id={customer?.id} lead_id={data?.id} navigation={navigation} />
        </View>
    );
})