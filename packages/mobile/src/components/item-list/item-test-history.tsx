import { Colors } from "app-assets";
import { observer } from "mobx-react";
import moment from "moment";
import * as React from 'react';
import { Dimensions, StyleSheet, Text, View } from "react-native";
import Icon from "react-native-vector-icons/Ionicons";
const width = Dimensions.get('window').width;

interface IProps {
    item: any;
}
export const ItemTestHistory = observer(({ item }: IProps) => {

    return (
        <View style={styles.container}>
            <Text style={{ textAlignVertical: 'center' }}>
                <Icon name="md-easel" size={20} color={Colors.background.Base} /> Đã đặt lịch kiểm tra vào khung giờ : <Text style={{ fontWeight: "600" }}>{moment(item?.care_data?.test.start_time,'YYYY-MM-DD HH:mm').format('HH:mm DD/MM/YYYY')} </Text>
                vào lúc
                <Text style={{ fontWeight: "600" }}> {moment(item?.created_at,'YYYY-MM-DD HH:mm:ss').format('HH:mm DD/MM/YYYY')} </Text>

            </Text>
            <Text>Thông tin cơ bản của khách hàng: <Text style={{ fontWeight: "600" }}>{item.care_data.test.notes}</Text></Text>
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