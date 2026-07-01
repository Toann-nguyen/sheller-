import { Colors } from "app-assets";
import { observer } from "mobx-react";
import { Stack } from "native-base";
import * as React from 'react';
import { StyleSheet, Text, View } from "react-native";
import ReactHTML from "react-native-render-html";
import Icon from "react-native-vector-icons/Ionicons";


interface IProps {
    item: any;
}
export const ItemEmailHistory = observer(({ item }: IProps) => {

    return (
        <View style={styles.container}>

            <Text style={{ textAlignVertical: 'center' }}>
                <Icon name="mail-outline" size={20} color={Colors.background.Base} /> Đã gửi email: <Text style={{ fontWeight: "600" }}>{item.purpose}</Text> vào lúc
                <Text style={{ fontWeight: "600" }}> {item.created_at} </Text>
                vào email <Text style={{ fontWeight: "600" }}>{item.care_data.receiver_emails}</Text>
            </Text>
            <Stack>
                <Text>Mẫu email: {item.care_data.email_template.name}</Text>
                <Text>Tiêu đề: {item.care_data.email_subject}</Text>
                <View>
                    <Text>Nội dung: </Text>
                    <ReactHTML
                        source={{
                            html: item.care_data.email_content
                        }}
                    />
                </View>
            </Stack>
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