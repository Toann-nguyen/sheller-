import { Colors } from "app-assets";
import { baseUrl } from "core-server";
import { observer } from "mobx-react";
import moment from "moment";
import { Row, Stack } from "native-base";
import * as React from 'react';
import { Dimensions, ScrollView, StyleSheet, Text, View } from "react-native";
import { dataOfflineAddressType } from "../../containers/detail-contact/modal-care-offline-container";
import { ImageView } from "../common";
import { TrackPlayerComponent } from "../common/TrackPlayerComponent";

const width = Dimensions.get('window').width;

interface IProps {
    item: any;
}
export const ItemCareOfflineHistory = observer(({ item }: IProps) => {

    return (
        <View style={styles.container}>
            <Text>Đã thực hiện cuộc gọi: <Text style={{ fontWeight: "700" }}>{item.purpose} </Text>
                vào lúc <Text style={{ fontWeight: "700" }}>{moment(item.created_at, 'YYYY-MM-DD HH:mm:ss').format('HH:mm DD-MM-YYYY')} </Text>
            </Text>
            <Text>Thời gian: {item?.care_data?.care_offline_data.time} {moment(item?.care_data?.care_offline_data.date).format("DD/MM/YYYY")}</Text>
            <Text>Địa chỉ: {item?.care_data?.care_offline_data?.address?.address}, {item?.care_data?.care_offline_data?.address?.ward}, {item?.care_data?.care_offline_data?.address?.district}, {item?.care_data?.care_offline_data?.address?.province} ({dataOfflineAddressType.find(x => x.id === item?.care_data?.care_offline_data.address_type)?.name})</Text>
            {item.status == 0 &&
                <Text>Không gặp được</Text>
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
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginVertical: 12 }}>
                <Row space={3}>
                    {item?.care_data?.care_offline_data?.media.filter(x => x.type === "image").map((item) =>
                        <ImageView id={item.id} key={item.id} style={{ width: 70, height: 70, borderRadius: 4 }} />
                    )}
                </Row>
            </ScrollView>
            <Stack>
                {item?.care_data?.care_offline_data?.media.filter(x => x.type !== "image").map((item) =>
                    <Row alignItems={"center"} space={2}>
                        <PlayerRecord key={item.id} id={item.id} />
                    </Row>
                )}
            </Stack>
        </View>
    );
})
const PlayerRecord = ({ id }: { id: number }) => {
    let url = baseUrl + "/api/v1/resources/view/" + id;
    return <TrackPlayerComponent style={{ marginVertical: 12 }} url={url} />
}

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