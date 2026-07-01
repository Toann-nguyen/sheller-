import { Colors, fontStyles } from "app-assets";
import { Default } from "app-component";
import { hitSlop } from "core-assets";
import { bagMultiRealm } from "core-realm";
import { observer } from "mobx-react";
import moment from "moment";
import { Stack } from "native-base";
import * as React from 'react';
import { Alert, ScrollView, Text, TouchableOpacity, View } from "react-native";
import Icon from "react-native-vector-icons/Ionicons";
import styles from "./styles/list-order-pos";
interface IProps {
    navigation: any;
    route: any
}
export const ListOrderDarftPOSScreen = observer(({ navigation, route }: IProps) => {
    let bagMultiInstance = bagMultiRealm.getInstance();
    let callback = route.params.callback;
    const [data, setData] = React.useState<any[]>([])
    const getDataFromLocal = async () => {
        let res = await bagMultiInstance.getBags();
        setData(res);
    }

    React.useMemo(async () => {
        const realm = await bagMultiInstance.OpenRealm();
        await getDataFromLocal();
        realm.addListener('change', async () => {
            await getDataFromLocal();
        });
        return () => {
            realm.removeListener('change', async () => {
                await getDataFromLocal();
            });
        }
    }, [])

    const convertTime = (time) => {
        if (moment().format('ddMMyyyy') === moment(time).format('ddMMyyyy')) {
            return moment(time).format('HH:mm')
        } else {
            return moment(time).format('HH:mm DD/MM/YYYY')
        }
    }

    const onSelect = (item) => {
        callback(item.id);
        navigation.goBack();
    }

    const removeAll = () => {
        Alert.alert('Cảnh báo', 'Bạn có chắc chắn xóa toàn bộ đơn hàng',
            [
                {
                    text: 'Hủy bỏ',
                    onPress: () => console.log('Cancel Pressed'),
                    style: 'cancel',
                },
                {
                    text: 'Đồng ý', onPress: () => onDelete(),
                    style: 'destructive',
                },
            ],
            { cancelable: false })
    }

    const onDelete = async () => {
        await bagMultiInstance.deleteAllPOS()
    }

    const renderRight = () => {
        return <TouchableOpacity onPress={removeAll} hitSlop={hitSlop}>
            <Icon name="trash" size={20} color={Colors.neutral[2]} />
        </TouchableOpacity>
    }

    return (
        <View style={styles.container}>
            <Default title="Đơn hàng nháp" leftButton rightButton={renderRight} />
            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 100, paddingHorizontal: 12 }}>
                {data.map((item, index) =>
                    <TouchableOpacity onPress={() => onSelect(item)}>
                        <Stack paddingY={2} borderBottomWidth={1} borderBottomColor={Colors.background2[3]}>
                            <Text style={fontStyles.title}>Đơn hàng {index + 1}</Text>
                            <Text style={fontStyles.sub}>{convertTime(item.insertDate)}</Text>
                        </Stack>
                    </TouchableOpacity>
                )}
            </ScrollView>
        </View>
    );
})

