import { Default } from "app-component";
import { observer } from "mobx-react";
import * as React from 'react';
import { Dimensions, Text, View } from "react-native";
import Icon from "react-native-vector-icons/Ionicons";
import { CreateOrderContainer } from "../../../containers/detail-contact/call-contact-detail/create-order-container";
import styles from "./styles/detail-contact-call";
const width = Dimensions.get('window').width;

interface IProps {
    navigation: any;
    route: any;
}
export const DetailContactCreateOrderScreen = observer(({ navigation, route }: IProps) => {
    let data = route.params?.infoContact;
    let level = route.param?.level;
    return (
        <View style={styles.container}>
            <Default title="Đơn hàng mới" leftButton />
            <View style={styles.header}>
                <View style={{ paddingVertical: 8, }}>
                    <Text style={styles.txtTitle}>{data?.firstname} {data?.level?.short_name ? "- " + data?.level?.short_name : ""}</Text>
                    <View style={styles.viewSubHeader}>
                        <Icon name="cube-outline" />
                        <Text style={{ marginLeft: 4 }}>{data?.product_name}</Text>
                    </View>
                </View>
            </View>

            <CreateOrderContainer detail={data} navigation={navigation} />
        </View>
    );
})