import { Colors, fontStyles } from "app-assets";
import { currencyFormat } from "app-common";
import { useStores } from "app-store";
import { CURRENCY_MONEY, hitSlop } from "core-assets";
import { OrderAPI } from "core-server";
import { observer } from "mobx-react";
import moment from "moment";
import { Menu, Pressable, Stack } from "native-base";
import * as React from 'react';
import { Alert, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import Icon from "react-native-vector-icons/Ionicons";
import { Hr, IconBase } from "../common";
interface IProps {
    item: any;
    navigation: any;
}
export const ItemBillPaymentOfContact = observer(({ item, navigation }: IProps) => {
    const { uiStore } = useStores()
    const onCancel = async () => {
        Alert.alert('Cảnh báo', 'Bạn có chắc chắn hủy phiếu thu',
            [
                {
                    text: 'Hủy bỏ',
                    onPress: () => console.log('Cancel Pressed'),
                    style: 'cancel',
                },
                {
                    text: 'Xác nhận', onPress: () => submitCancel(),
                    style: 'destructive',
                },
            ],
            { cancelable: false })

    }

    const submitCancel = async () => {
        uiStore.showLoading();
        let param = {
            id: item.id,
            status: 3
        }
        let res = await OrderAPI.updateBills(param)
        if (res.Status) {
            item.status = res.Data.data.status
        }
        uiStore.hideLoading()
    }

    const onPayment = () => {
        navigation.navigate('SelectBillPaymentScreen', { bills: [item] })
    }

    let status;
    let color = "";
    let backgroudColor = "#fff";
    if (item.status === 1 && moment(item.payment_date, 'YYYY-MM-DD HH:mm:ss').valueOf() < moment().startOf('day').valueOf()) {
        status = 'Quá hạn';
        color = Colors.semantic[1];
        backgroudColor = Colors.semantic[2];
    }
    if (item.status === 1 && moment(item.payment_date, 'YYYY-MM-DD HH:mm:ss').valueOf() > moment().valueOf() && moment(item.payment_date, 'YYYY-MM-DD HH:mm:ss').valueOf() < moment().add('days', 7).valueOf()) {
        status = 'Sắp đến hạn';
        color = Colors.semantic[6];
        backgroudColor = Colors.primary[2];
    }
    if (item.status === 1 && moment(item.payment_date, 'YYYY-MM-DD HH:mm:ss').format('DD/MM/YYYY') === moment().format('DD/MM/YYYY')) {
        status = 'Sắp quá hạn';
        color = Colors.semantic[6];
        backgroudColor = Colors.primary[2];
    }

    const renderRightMenu = () => {
        return <Menu
            backgroundColor={'#393C41'}
            p={0}
            trigger={triggerProps => {
                return <Pressable hitSlop={hitSlop}
                    accessibilityLabel="More options menu" {...triggerProps}>
                    <Icon name='ios-ellipsis-vertical' size={16} />
                </Pressable>
            }}>
            <Menu.Item flexDirection={'row'}
                disabled={item.status !== 1}
                px={0}
            >
                <Icon name="time-outline" size={16} color="#fff" />
                <Text style={fontStyles.txtWhiteSub}>Đổi lịch thanh toán</Text>
            </Menu.Item>
            <Hr style={{ backgroundColor: '#fff', marginHorizontal: 8, }} />
            {item.status === 1 &&
                <>
                    <Menu.Item flexDirection={'row'}
                        px={0}
                        disabled
                    >
                        <Icon name="notifications-outline" size={16} color="#fff" />
                        <Text style={fontStyles.txtWhiteSub}>Nhắc nợ</Text>
                    </Menu.Item>
                    <Hr style={{ backgroundColor: '#fff', marginHorizontal: 8, }} />
                </>
            }
            <Menu.Item flexDirection={'row'}
                px={0}
                disabled={item.status !== 1}
                onPress={() => onCancel()}
            >
                <Icon name="trash" size={16} color="#fff" />
                <Text style={fontStyles.txtWhiteSub}>Hủy phiếu thu</Text>
            </Menu.Item>
        </Menu>
    }


    return (
        <Stack
            backgroundColor={backgroudColor}
        >
            <TouchableOpacity
                disabled
            // onPress={() => {
            //     navigation.navigate('BillDetailScreen', { id: item.id, orderId: item.order.id })
            // }}
            >
                <Stack paddingX={3} paddingY={2}
                    flexDirection="row"
                    flex={1}
                    alignItems="center"
                >
                    <Stack alignItems="center" justifyContent={'center'} marginRight={3} width={16}>
                        <IconBase name="bill-outline" size={24} />
                        {item.created_at &&
                            <Text style={fontStyles.verySmall}>{moment(item.created_at).format('DD/MM/YYYY')}</Text>
                        }
                        {/*  {item.payment_date && item.confirmation_status !== 2 &&
                            <Text style={fontStyles.verySmall}>{moment(item.payment_date).format('DD/MM/YYYY')}</Text>
                        }
                        {item.payment_date_by_acc && item.confirmation_status === 2 &&
                            <Text style={fontStyles.verySmall}>{moment(item.payment_date_by_acc).format('DD/MM/YYYY')}</Text>
                        }
                        {moment(item.payment_date).format('DD/MM/YYYY') === moment().format('DD/MM/YYYY') && item.confirmation_status !== 2 &&
                            <Text style={fontStyles.verySmall}>(Hôm nay)</Text>
                        }
                        {moment(item.payment_date_by_acc).format('DD/MM/YYYY') === moment().format('DD/MM/YYYY') && item.confirmation_status === 2 &&
                            <Text style={fontStyles.verySmall}>(Hôm nay)</Text>
                        } */}
                    </Stack>
                    <Stack flex={1}>
                        <Stack flexDirection={"row"} justifyContent="space-between" alignItems={"center"} paddingRight={3}>
                            <View>
                                <Text style={fontStyles.title2}>{item.code}</Text>
                                {/* {item.status === 3 && !status &&
                                    <Text style={fontStyles.txtError}>Đã hủy</Text>
                                }
                                {item.status !== 3 && !status &&
                                    <Text style={fontStyles.primary}>{item.status === 2 ? item.confirmation_status_title : item.status_title}</Text>
                                }
                                {status &&
                                    <Text style={fontStyles.txtError}>{status}</Text>
                                } */}
                            </View>
                            <Text style={fontStyles.titleLarge}>{currencyFormat(Number(item.amount))} {CURRENCY_MONEY.VND}</Text>
                        </Stack>
                        {/* <Stack flex={1} flexDirection={"row"} justifyContent="space-between" alignItems={"flex-end"}>
                            <Text style={[fontStyles.subBase, { maxWidth: DV_WIDTH * 0.6 }]}>{item.title}</Text>
                            {item.status === 1 &&
                                <TouchableOpacity
                                    onPress={onPayment}
                                    style={{ backgroundColor: Colors.neutral[3], borderRadius: 4, paddingHorizontal: 4, paddingVertical: 2 }}>
                                    <Text style={fontStyles.primarySmall}>Thu tiền</Text>
                                </TouchableOpacity>
                            }
                        </Stack> */}
                    </Stack>
                </Stack>
            </TouchableOpacity>

        </Stack>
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