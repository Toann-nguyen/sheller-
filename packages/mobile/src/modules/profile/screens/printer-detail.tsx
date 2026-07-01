import { Colors, fontStyles } from 'app-assets';
import { ButtonOutline, Default } from 'app-component';
import { useStores } from 'app-store';
import { observer } from 'mobx-react';
import { Row, Stack, Switch } from 'native-base';
import React from 'react';
import { Alert, ScrollView, Text } from 'react-native';
import { PrinterModel } from '../../../mobx-store/stores/PrinterStore';
interface IProps {
    navigation: any;
    route: any;
}
export const PrinterDetailScreen = observer(({ navigation, route }: IProps) => {
    let printer: PrinterModel = route.params?.printer;
    const { printerStore } = useStores()
    const onConnect = async () => {
        let res = await printerStore.onConnect(printer)
        if (!res) {
            Alert.alert("Thông báo", "Có lỗi khi kết nối đến máy in")
        }
    }

    const onRemove = () => {
        printerStore.onRemove(printer);
        navigation.goBack();
    }

    const onDefault = () => {
        printerStore.setDefault(printer)
    }

    return (
        <Stack width={"100%"} height={"100%"} backgroundColor="#fff">
            <Default title={printer.name || printer.defaultName} leftButton />
            <ScrollView>
                <Stack space={2} mx={3}>
                    <Stack p={3} backgroundColor={Colors.background2[1]} space={2}>
                        <Row justifyContent={"space-between"}>
                            <Text style={fontStyles.txtNormal}>Tên</Text>
                            <Text style={fontStyles.title}>{printer.name || printer.defaultName}</Text>
                        </Row>
                        <Row justifyContent={"space-between"}>
                            <Text style={fontStyles.txtNormal}>Loại</Text>
                            <Text style={fontStyles.title}>{printer.deviceType}</Text>
                        </Row>
                        <Row justifyContent={"space-between"}>
                            <Text style={fontStyles.txtNormal}>Khổ giấy</Text>
                            <Text style={fontStyles.title}>{printer.paperSize}mm</Text>
                        </Row>
                    </Stack>
                    {printer.status === "connected" &&
                        <Row justifyContent={"space-between"} alignItems="center">
                            <Text style={fontStyles.primary}>Đang kết nối</Text>
                        </Row>
                    }
                    {!printer.isDefault &&
                        <Row justifyContent={"space-between"} alignItems="center">
                            <Text style={fontStyles.title}>Đặt làm mặc định</Text>
                            <Switch onValueChange={onDefault} size="sm" colorScheme={"green"} />
                        </Row>
                    }
                    {printer.isDefault &&
                        <Row justifyContent={""} alignItems="center">
                            <Text style={fontStyles.primary}>Máy in mặc định</Text>
                        </Row>
                    }
                    {printer.status === "notconnect" &&
                        <ButtonOutline label='Kết nối' onPress={onConnect} style={{ marginTop: 20 }} />
                    }

                    <ButtonOutline label='Quên thiết bị' onPress={onRemove} style={{ marginTop: 20 }} />
                </Stack>
            </ScrollView>
        </Stack>
    );
})

