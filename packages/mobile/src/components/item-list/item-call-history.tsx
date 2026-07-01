import { Colors } from "app-assets";
import { observer } from "mobx-react";
import moment from "moment";
import * as React from 'react';
import { Dimensions, StyleSheet, Text, View } from "react-native";
import Icon from "react-native-vector-icons/Feather";
import { TrackPlayerComponent } from "../common/TrackPlayerComponent";

const width = Dimensions.get('window').width;

interface IProps {
    item: any;
}
export const ItemCallHistory = observer(({ item }: IProps) => {
    const renderIcon = () => {
        switch (item.care_data.call_status) {
            case "ERROR":
                return <Icon name="alert-triangle" color={Colors.text.Orange} size={20} />
            case "NOANSWER_BY_P1":
            case "NOANSWER_BY_P2":
                return <Icon name="phone-outgoing" color={Colors.text.Red} size={20} />
            case "CANCELED_BY_P1":
                return <Icon name="phone-missed" color={Colors.text.Red} size={20} />
            case "REJECT_BY_P1":
                return <Icon name="phone-missed" color={Colors.text.Red} size={20} />
            case "REJECT_BY_P2":
                return <Icon name="phone-off" color={Colors.text.BoldRed} size={20} />
            case "OTHER_CALL_ERROR":
                return <Icon name="phone" color={Colors.text.BoldRed} size={20} />
            case "END":
                return <Icon name="phone" color={Colors.text.Base} size={20} />
            default:
                return <View />
        }
    }
    const renderStatus = () => {
        switch (item.care_data.call_status) {
            case "ERROR":
                return <Text>Cuộc gọi bị lỗi</Text>
            case "NOANSWER_BY_P1":
                return <Text>Cuộc gọi nhỡ</Text>
            case "NOANSWER_BY_P2":
                return <Text>Cuộc gọi nhỡ ở máy người nhận</Text>
            case "CANCELED_BY_P1":
                return <Text>Cuộc gọi bị hủy ở máy gọi đi</Text>
            case "REJECT_BY_P1":
                return <Text>Cuộc gọi bị hủy ở máy gọi đi</Text>
            case "REJECT_BY_P2":
                return <Text>Cuộc gọi bị từ chối ở máy người nhận</Text>
            case "OTHER_CALL_ERROR":
                return <Text>Trao đổi không thành công</Text>
            case "END":
                return <Text>Cuộc gọi thành công</Text>
            default:
                return <View />
        }
    }
    return (
        <View style={styles.container}>
            {item.care_data.call_status &&
                <Text> {renderIcon()} <Text> ({renderStatus()}) </Text></Text>
            }
            <Text>Đã thực hiện cuộc gọi: <Text style={{ fontWeight: "700" }}>{item.purpose} </Text>
                vào lúc <Text style={{ fontWeight: "700" }}>{moment(item.created_at, 'YYYY-MM-DD HH:mm:ss').format('HH:mm DD-MM-YYYY')} </Text>, vào số <Text style={{ fontWeight: "700" }}>{item.care_data.call_to_number}</Text>
            </Text>
            {item.care_data.confirmation_result_type === 'CALL_CANCELED' &&
                <Text>Lý do hủy: Không nhấc máy</Text>
            }
            {item.care_data?.care_todo && item.care_data?.care_todo.length > 0 &&
                <Text style={{ fontSize: 12 }}>
                    <Text>Hành động tiếp theo: </Text>
                    {item.care_data.call_again_type === 9 ?
                        <Text>Không làm gì</Text>
                        :
                        <>
                            {(item.care_data.call_status === 'OTHER_CALL_END' || item.care_data.call_status === 'OTHER_CALL_ERROR') ?
                                <Text>Hẹn trao đổi lại vào lúc {item.care_data?.care_todo[0].action_at}</Text>
                                :
                                <Text>Hẹn gọi lại vào lúc {item.care_data?.care_todo[0].action_at}</Text>
                            }
                        </>
                    }
                </Text>
            }

            {item.care_data?.content_in_call &&
                <Text style={{ fontSize: 12 }}>Nội dung trao đổi: {item.care_data?.content_in_call}</Text>
            }
            {item.care_data?.call_record &&
                <TrackPlayerComponent style={{ marginVertical: 12 }} url={item.care_data?.call_record} />
            }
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