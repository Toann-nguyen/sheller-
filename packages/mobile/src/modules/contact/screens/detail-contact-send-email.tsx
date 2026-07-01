import { Default } from "app-component";
import { observer } from "mobx-react";
import * as React from 'react';
import { Dimensions, View } from "react-native";
import styles from "./styles/detail-contact-call";
const width = Dimensions.get('window').width;

interface IProps {
    navigation: any;
    route: any;
}
export const DetailContactSendEmailScreen = observer(({ navigation, route }: IProps) => {
    let data = route.params?.infoContact;
    let level = route.param?.level;
    return (
        <View style={styles.container}>
            <Default title="Gửi email" leftButton />
            {/* <EmailDetailContainer detail={data} /> */}
        </View>
    );
})