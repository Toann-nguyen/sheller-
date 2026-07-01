import { Default } from "app-component";
import { observer } from "mobx-react";
import * as React from 'react';
import { ScrollView, Text, View } from "react-native";
import Icon from "react-native-vector-icons/Ionicons";
import { BookingTestContainer } from "../../../containers/detail-contact/call-contact-detail/booking-test-container";
import styles from "./styles/detail-contact-call";

interface IProps {
    navigation: any;
    route: any;
}
export const DetailContactTestScreen = observer(({ navigation, route }: IProps) => {
    let data = route.params?.infoContact;
    let level = route.param?.level;
    return (
        <View style={styles.container}>
            <Default title="Kiểm tra" leftButton />
            <View style={styles.header}>
                <View style={{ paddingVertical: 8, }}>
                    <Text style={styles.txtTitle}>{data?.fullname}</Text>
                    <View style={styles.viewSubHeader}>
                        <Icon name="cube-outline" />
                        <Text style={{ marginLeft: 4 }}>{data?.product_name}</Text>
                    </View>
                </View>
            </View>
            <ScrollView>
                <BookingTestContainer detail={data} />
            </ScrollView>
        </View>
    );
})