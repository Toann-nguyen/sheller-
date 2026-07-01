import { NavigationContext } from "@react-navigation/native";
import { Colors, fontStyles } from "app-assets";
import { dataDateRangeFilter, hitSlop } from "core-assets";
import { AdvanceCustomersContext, AdvanceCustomersContextType, AdvanceCustomersProvider } from "core-context";
import { observer } from "mobx-react";
import moment from "moment";
import { Stack } from "native-base";
import * as React from 'react';
import { Text, TouchableOpacity, View } from "react-native";
import Icon from "react-native-vector-icons/Ionicons";
import { ListCustomerContainer } from "../../../containers/customer/list-customers";
import { ModalAdvanceCustomer } from "../../../containers/customer/modal-advance-customer";
import styles from "./styles/customer";
interface IProps {
    navigation: any;
    route: any;
}
export const CustomersScreen = observer(({ navigation, route }: IProps) => {
    const refAdvance = React.useRef<any>(null);

    return (
        <AdvanceCustomersProvider>
            <View style={styles.container}>
                <TitleCustomer refAdvance={refAdvance} />
                <ListCustomerContainer />
                <ModalAdvanceCustomer ref={refAdvance} />
                <TouchableOpacity
                    onPress={() => navigation.navigate('CustomersCreateScreen')}
                    style={{
                        backgroundColor: Colors.primary[1], position: 'absolute', bottom: 20, right: 16, width: 52, height: 52, borderRadius: 26,
                        justifyContent: 'center', alignItems: 'center'
                    }}>
                    <Icon name="person-add" size={24} color={"#FFF"} />
                </TouchableOpacity>
            </View>
        </AdvanceCustomersProvider>
    );
})

const TitleCustomer = ({ refAdvance }) => {
    const { dateType, startDate, endDate } = React.useContext(AdvanceCustomersContext) as AdvanceCustomersContextType;
    const navigation = React.useContext(NavigationContext);
    let showDateType = dataDateRangeFilter.find(x => x.type === dateType);
    return <Stack style={styles.header}>

        <View style={{ width: 40 }}>
            <TouchableOpacity onPress={() => navigation?.goBack()}
                hitSlop={hitSlop}>
                <Icon name="chevron-back-outline" size={20} />
            </TouchableOpacity>
        </View>
        <View style={{ alignItems: 'center' }}>
            <Text style={styles.txtTitle}>Khách hàng</Text>
            <Text style={fontStyles.sub}>{showDateType ? showDateType.name : `Từ ${moment(startDate, 'DD-MM-YYYY').format('DD/MM/YYYY')} đến ${moment(endDate, 'DD-MM-YYYY').format('DD/MM/YYYY')}`}</Text>
        </View>
        <TouchableOpacity
            hitSlop={hitSlop}
            onPress={() => refAdvance.current.open()}
            style={{ width: 40, justifyContent: 'flex-end', alignItems: 'center' }}>
            <Icon name="settings-outline" size={20} color={Colors.primary[1]} />
        </TouchableOpacity>
    </Stack>
}