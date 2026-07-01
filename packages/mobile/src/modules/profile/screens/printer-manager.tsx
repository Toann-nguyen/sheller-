import { Colors, fontStyles, Images } from 'app-assets';
import { ButtonOutline, Default } from 'app-component';
import { useStores } from 'app-store';
import { hitSlop } from "core-assets";
import { observer } from 'mobx-react';
import { Row, Stack } from 'native-base';
import React, { useState } from 'react';
import { Alert, Image, ScrollView, Text, TouchableOpacity } from 'react-native';
import ReactNativeModal from 'react-native-modal';
import Icon from 'react-native-vector-icons/Ionicons';
import AddPrinterContainer from '../../../containers/printer/add-printer-container';
import { PrinterModel } from '../../../mobx-store/stores/PrinterStore';
interface IProps {
    navigation: any;
}
export const PrinterManagerScreen = observer(({ navigation }: IProps) => {
    const { printerStore } = useStores()
    const [isVisible, setVisible] = useState<boolean>(false)

    const onConnect = async (item: PrinterModel) => {
        let res = await printerStore.onConnect(item)
        if (!res) {
            Alert.alert("Thông báo", "Có lỗi khi kết nối đến máy in")
        }
    }

    return (
        <Stack width={"100%"} height={"100%"} backgroundColor="#fff">
            <Default title='Cài đặt máy in' leftButton />
            <ScrollView>
                {!printerStore?.printers || printerStore?.printers.length === 0 &&
                    <Stack justifyContent={"center"} alignItems="center" py={6} space={2}>
                        <Image source={Images.emptyPrinter} style={{ width: 68, height: 68 }} />
                        <Text style={fontStyles.sub}>Bạn chưa kết nối với máy in nào</Text>
                    </Stack>
                }
                {printerStore.printers && printerStore.printers?.length > 0 &&
                    <Stack space={2} mx={3}>
                        <Text style={fontStyles.title}>Danh sách máy in</Text>
                        {printerStore?.printers?.map((item, index) =>
                            <TouchableOpacity key={item.id} onPress={() => onConnect(item)}>
                                <Row justifyContent={"space-between"} alignItems={"center"} px={3} borderRadius={4} py={2} backgroundColor={Colors.background2[1]}>
                                    <Stack>
                                        <Text style={fontStyles.title}>{item.name || item.defaultName}</Text>
                                        <Row>
                                            <Text style={fontStyles.sub}>{item.deviceType}, {item.paperSize}mm</Text>
                                            {item.isDefault &&
                                                <Text style={fontStyles.sub}>, mặc định</Text>
                                            }
                                        </Row>
                                    </Stack>
                                    <Row space={1}>
                                        {item.status === "connected" &&
                                            <Text style={fontStyles.primarySmall}>Đã kết nối</Text>
                                        }
                                        <TouchableOpacity
                                            hitSlop={hitSlop}
                                            onPress={() => { navigation.navigate('PrinterDetailScreen', { printer: item }) }}>
                                            <Icon name='alert-circle-outline' color={Colors.primary[1]} size={16} />
                                        </TouchableOpacity>

                                    </Row>
                                </Row>
                            </TouchableOpacity>
                        )}
                    </Stack>
                }
                <Stack px={3} mt={5}>
                    <ButtonOutline
                        onPress={() => setVisible(true)}
                        label='Thêm máy in'
                        template='PRIMARY'
                        leftIcon={<Icon name='add' size={20} style={{ marginRight: 8, color: Colors.primary[1] }} />}
                    />
                </Stack>

            </ScrollView>
            <ReactNativeModal
                style={{ margin: 0, justifyContent: 'flex-end' }}
                onBackdropPress={() => setVisible(false)}
                onBackButtonPress={() => setVisible(false)}
                isVisible={isVisible}>
                {isVisible &&
                    <AddPrinterContainer onClose={() => setVisible(false)} />
                }
            </ReactNativeModal>
        </Stack>
    );
})

