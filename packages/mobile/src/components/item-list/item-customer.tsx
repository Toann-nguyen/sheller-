import { Colors, fontStyles } from "app-assets";
import { observer } from "mobx-react";
import moment from "moment";
import { Row, Stack, View } from "native-base";
import * as React from 'react';
import { StyleSheet, Text, TouchableOpacity } from "react-native";
import Icon from "react-native-vector-icons/Ionicons";

interface IProps {
    item: any;
    onNavigate: () => void;
    type?: string
}
export const ItemCustomer = observer(({ type, item, onNavigate }: IProps) => {
    return (
        <View style={{ borderBottomColor: Colors.background2[2], backgroundColor: '#fff' }}>
            <View style={{
                alignItems: 'center',
                flex: 1,
                flexDirection: 'row',
                justifyContent: 'space-between',

            }}>
            </View>
            <Stack style={{
                alignItems: 'center',
                backgroundColor: '#fff',
                justifyContent: 'center',
            }}>
                <TouchableOpacity onPress={onNavigate} style={styles.container}>
                    <Stack space={1} style={styles.viewContent}>
                        <Row space={1}>
                            <Icon name={item.company ? "ios-business-outline" : "person-outline"} size={16} />
                            <Text style={fontStyles.titleLarge}>{item.company ? item.company.company_name : item.name}</Text>
                        </Row>
                        {item.phone_number &&
                            <Text style={fontStyles.sub}>{item.phone_number}</Text>
                        }
                        {item.address !== null && item?.address !== "" &&
                            <Text style={fontStyles.sub}>{item.address}</Text>
                        }
                        <Text style={fontStyles.sub}>NVCS: {item.assign_to_name}</Text>
                        <Text style={fontStyles.sub}>Ngày giao: {item.created_at ? moment(item.created_at, 'YYYY-MM-DD HH:mm:ss').format("DD/MM/YYYY") : "Chưa bàn giao"}</Text>
                    </Stack>
                </TouchableOpacity>
            </Stack>
        </View>
    );
})


const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 6,
        borderBottomWidth: 1,
        borderColor: Colors.background2[2],
        paddingHorizontal: 12,

    },
    viewContent: {
        flex: 1,
        paddingRight: 12,
    },
    image: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: Colors.background.Base,
        justifyContent: 'center',
        alignItems: 'center',
    },
    viewAction: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
    }
})