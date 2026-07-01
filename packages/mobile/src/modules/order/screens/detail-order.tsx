import { Colors, fontStyles } from "app-assets";
import { DV_HEIGHT, DV_WIDTH, currencyFormat } from "app-common";
import { Default, Hr } from "app-component";
import { useStores } from "app-store";
import { CURRENCY_MONEY } from "core-assets";
import { InCommingPlanModel } from "core-model";
import { AccountingAPI, ORDER_PAY_TYPE, OrderAPI } from "core-server";
import { observer, useLocalObservable } from "mobx-react";
import moment from "moment";
import { Stack } from "native-base";
import * as React from 'react';
import { Alert, Animated, DeviceEventEmitter, FlatList, LayoutAnimation, RefreshControl, ScrollView, Text, TouchableOpacity, View, useWindowDimensions } from "react-native";
import { TabBar, TabView } from "react-native-tab-view";
import { ItemBillInPayment } from "../../../components/item-list/item-bill-in-payment";
import { ItemInComePlan } from "../../../components/item-list/item-income-plan";
import { ItemProductInDetailOrder } from "../../../components/item-list/item-product-in-detail-order";
import { ModalAddBills } from "../../../containers/payment/modal-add-bill";
import styles from "./styles/detail-order";

let dataTab = [
    { key: 1, title: 'Kế hoạch thu' },
    { key: 2, title: 'Phiếu thu' },
]
interface IProps {
    navigation: any;
    route: any;
}
export const DetailOrderScreen = observer(({ navigation, route }: IProps) => {
    const { uiStore } = useStores();
    const layout = useWindowDimensions();
    const [index, setIndex] = React.useState(0);
    const id = route.params.id;
    const prev_screen = route.params?.prev_screen;
    const addBillRef = React.useRef<any>(null);
    const [incomePlans, setIncomePlans] = React.useState<InCommingPlanModel[]>([]);

    let order = useLocalObservable(() => ({
        data: undefined,
        setData(data: any) {
            this.data = data
        }
    }))
    let detail: any = order?.data;

    let bill = useLocalObservable(() => ({
        data: [],
        setData(data: any) {
            this.data = data
        }
    }))
    let bills: any = bill?.data;

    const getData = async () => {
        uiStore.showLoading();
        let res = await OrderAPI.detailOrders(id);
        uiStore.hideLoading();
        if (res.Status)
            order.setData(res.Data.data)
        let resBill = await OrderAPI.listBills({ order_id: id })
        if (resBill.Status) {
            bill.setData(resBill.Data.data.sort((a, b) => { return moment(a.payment_date).valueOf() - moment(b.payment_date).valueOf() }))
        }
    }

    React.useEffect(() => {
        getDataInComePlan();
    }, [id])

    const getDataInComePlan = async () => {
        let resBill = await AccountingAPI.listIncomePlan({ order_id: +id })
        if (resBill.Status) {
            setIncomePlans(resBill.Data.data.sort((a, b) => { return moment(a.payment_duedate).valueOf() - moment(b.payment_duedate).valueOf() }));
        }
    }

    React.useEffect(() => {
        let eventRefresh = DeviceEventEmitter.addListener("refreshDetailOrder", getData)
        return () => {
            eventRefresh.remove()
        }
    }, [])

    React.useMemo(async () => {
        await getData();
    }, [id])

    const onCancelOrder = async () => {
        uiStore.showLoading();
        await OrderAPI.cancelOrder(id);
        uiStore.hideLoading();
    }

    const onPayment = async () => {
        let lstBill = bills.filter(x => x.isSelect);
        if (lstBill.length === 0) {
            Alert.alert('Thông báo', 'Vui lòng chọn các phiếu thanh toán')
            return;
        }
        navigation.navigate('SelectBillPaymentScreen', { bills: lstBill })
    }

    let titlePayment = '';
    if (detail?.pay_type === 'PAY_OFF')
        titlePayment = 'Một kỳ thanh toán hết'
    if (detail?.pay_type === ORDER_PAY_TYPE.MULTIPLE)
        titlePayment = 'Thanh toán nhiều kỳ'
    if (detail?.pay_type === 'NO_PAY')
        titlePayment = 'Chưa thanh toán'

    let isShowPayment = false;
    if (bills.filter(x => x.status !== 2).length > 0) {
        isShowPayment = true;
    }

    const onBack = () => {
        if (prev_screen) {
            navigation.pop(2)
        } else {
            navigation.goBack();
        }
    }

    React.useEffect(() => {
        if (bills.length === 0) return;
        if (bills.filter(x => x.status === 1).length > 0) {
            setIndex(0)
            return;
        }
        else if (bills.filter(x => x.status === 2 && x.confirmation_status === 1).length > 0) {
            setIndex(1)
            return;
        }
        else if (bills.filter(x => x.status === 2 && x.confirmation_status === 2).length > 0) {
            setIndex(2);
            return;
        }
        else
            setIndex(4);
    }, [bills])

    const renderTabBar = props => {
        return <TabBar {...props}
            scrollEnabled
            bounces={false}
            style={{ backgroundColor: '#fff', height: 40 }}
            indicatorStyle={{ backgroundColor: 'transparent' }}
            renderTabBarItem={(props) => {
                let index = dataTab.findIndex(x => x.key === props.key as any)
                return <TouchableOpacity
                    style={{
                        paddingHorizontal: 20,
                        height: 40,
                        justifyContent: 'center',
                        alignItems: 'center',
                        borderBottomWidth: props.navigationState.index === index ? 2 : 0,
                        borderBottomColor: Colors.primary[1]
                    }}
                    onPress={() => {
                        LayoutAnimation.easeInEaseOut();
                        setIndex(index)
                    }}
                >
                    <Animated.Text style={[fontStyles.title, {
                        color: props.navigationState.index === index ? Colors.primary[1] : Colors.neutral[2],
                    }]}>{props.route.title}</Animated.Text>
                </TouchableOpacity>
            }
            }
        />
    };

    const renderScreen = (route) => {
        if (route.key === 1) {
            return <FlatList
                data={incomePlans}
                keyExtractor={(item) => String(item.id)}
                bounces={false}
                scrollEnabled={false}
                renderItem={({ item }) =>
                    <ItemInComePlan item={item} />
                }
            />
        }
        if (route.key === 2)
            return <FlatList
                data={bills}
                keyExtractor={(item) => String(item.id)}
                bounces={false}
                scrollEnabled={false}
                renderItem={({ item }) =>
                    <ItemBillInPayment item={item} />
                }
            />
        return null;
    }

    const refreshControl = () => {
        return (
            <RefreshControl
                onRefresh={onRefresh}
                refreshing={false}
                progressViewOffset={30}
            />
        );
    }

    const onRefresh = () => {
        DeviceEventEmitter.emit('refreshDetailOrder')
    }

    let totalDiscount = detail?.sales_order_items?.map(x => x.discount).reduce((a, b) => Number(a) + Number(b), 0);

    let isCheckCancel = bills.length === 0;

    return (
        <View style={styles.container}>
            <Default leftButton title="Chi tiết đơn hàng" onPressLeft={() => { onBack() }} />
            <ScrollView
                refreshControl={refreshControl()}
                showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 200 }} style={{ flex: 1, }}>
                <Stack space={2}>
                    <Stack space={1} paddingX={3}>
                        <Stack flexDirection={"row"} justifyContent="space-between" alignItems={"center"}>
                            <Text style={fontStyles.title}>Đơn hàng: {detail?.code}</Text>
                            {detail?.status === "CANCELED" &&
                                <Text style={fontStyles.txtError}>Đã hủy</Text>
                            }
                        </Stack>
                        <Text style={fontStyles.subBlack}>{titlePayment}</Text>
                        <Text style={fontStyles.sub}>Ngày đặt hàng: {moment(detail?.created_at).format('HH:mm DD/MM/YYYY')}</Text>
                    </Stack>
                    <Hr />
                    <Stack space={1} paddingX={3}>
                        <Text style={fontStyles.title}>Thông tin khách hàng</Text>
                        <Text style={fontStyles.sub}>{detail?.buyer_name} | {detail?.buyer_phone_number}</Text>
                    </Stack>
                    {detail?.shipping_address &&
                        <Stack space={1} paddingX={3}>
                            <Text style={fontStyles.title}>Địa chỉ giao hàng</Text>
                            {detail?.shipping_address &&
                                <Text style={fontStyles.sub}>{detail?.shipping_address?.name} | {detail?.shipping_address?.phone_number}</Text>
                            }
                            {detail?.shipping_address &&
                                <Text style={fontStyles.sub}>{detail?.shipping_address?.address}, {detail?.shipping_address?.ward}, {detail?.shipping_address?.district}, {detail?.shipping_address?.province}</Text>
                            }
                        </Stack>
                    }
                    <Stack space={2}>
                        <Text style={[fontStyles.titleLarge, { marginHorizontal: 12 }]}>Sản phẩm</Text>
                        {detail?.sales_order_items && detail?.sales_order_items.map((item, index) =>
                            <ItemProductInDetailOrder item={item} key={index} />
                        )}
                    </Stack>
                    <Stack padding={3} space={2}>
                        <Text style={styles.txtPrice}>Chi tiết thanh toán</Text>
                        <Stack flexDirection={"row"} justifyContent="space-between" alignItems={"center"}>
                            <Text style={styles.txtSubPrice}>Tổng tiền hàng</Text>
                            <Text style={styles.txtSubPrice1}>{currencyFormat(detail?.grand_total)} {CURRENCY_MONEY.VND}</Text>
                        </Stack>
                        <Stack flexDirection={"row"} justifyContent="space-between" alignItems={"center"}>
                            <Text style={styles.txtSubPrice}>Thuế & phí</Text>
                            <Text style={styles.txtSubPrice1}>{currencyFormat(detail?.tax_total)} {CURRENCY_MONEY.VND}</Text>
                        </Stack>
                        <Stack flexDirection={"row"} justifyContent="space-between" alignItems={"center"}>
                            <Text style={styles.txtSubPrice}>Chiết khấu sản phẩm</Text>
                            <Text style={styles.txtSubPrice1}>{totalDiscount > 0 ? `${currencyFormat(totalDiscount)}` : 0} {CURRENCY_MONEY.VND}</Text>
                        </Stack>
                        <Stack flexDirection={"row"} justifyContent="space-between" alignItems={"center"}>
                            <Text style={styles.txtSubPrice}>Chiết khấu đơn hàng</Text>
                            <Text style={styles.txtSubPrice1}>{detail?.discount_amount > 0 ? `${currencyFormat(detail.discount_amount)}` : 0} {CURRENCY_MONEY.VND}</Text>
                        </Stack>
                        <Stack flexDirection={"row"} justifyContent="space-between" alignItems={"center"}>
                            <Text style={styles.txtSubPrice}>Phí vận chuyển</Text>
                            <Text style={styles.txtSubPrice1}>{currencyFormat(0)} {CURRENCY_MONEY.VND}</Text>
                        </Stack>
                        <Hr />
                        <Stack flexDirection={"row"} justifyContent="space-between" alignItems={"center"}>
                            <Text style={styles.txtPrice}>Tổng thanh toán</Text>
                            <Text style={styles.txtPriceNumber}>{currencyFormat(detail?.value_total)} {CURRENCY_MONEY.VND}</Text>
                        </Stack>
                    </Stack>
                    <Hr />
                    {detail?.status === 'NEW' &&
                        <>
                            <Stack paddingX={3}>
                                <Text style={fontStyles.titleLarge}>Phiếu thu</Text>
                            </Stack>
                            {detail?.pay_type !== 'NO_PAY' ?
                                <>
                                    <TabView
                                        style={{ minHeight: DV_HEIGHT * 0.5, flex: 1, }}
                                        navigationState={{ index: index, routes: dataTab as any }}
                                        renderScene={({ route, }) => {
                                            return renderScreen(route)
                                        }}
                                        onIndexChange={index => {
                                            setIndex(index)
                                        }}
                                        renderTabBar={renderTabBar}
                                        sceneContainerStyle={{
                                            width: DV_WIDTH,
                                            height: DV_HEIGHT * 0.5,
                                        }}
                                        initialLayout={{ width: layout.width }}
                                    />
                                </>
                                :
                                <Stack justifyContent={'center'} alignItems="center" space={2}>
                                    <Text>Đơn hàng chưa có phiếu thu</Text>
                                    <TouchableOpacity
                                        onPress={() => { navigation.navigate('AddBillDetailScreen', { id: detail.id }) }}
                                        style={{ borderWidth: 1, borderColor: Colors.primary[1], borderRadius: 4, padding: 8, }}>
                                        <Text style={fontStyles.primary}>Tạo ngay</Text>
                                    </TouchableOpacity>
                                </Stack>
                            }
                        </>
                    }
                </Stack>

            </ScrollView>
            {isShowPayment &&
                <Stack style={styles.viewBottom} space={3} shadow={3}>
                    {/* {detail?.pay_type !== 'NO_PAY' &&
                        detail?.status === 'NEW' && <TouchableOpacity style={styles.btnSubmit} onPress={onPayment}>
                            <Text style={fontStyles.txtWhiteLarge}>Thanh toán</Text>
                        </TouchableOpacity>
                    } */}

                    {detail?.status !== "CANCELED" && isCheckCancel &&
                        <TouchableOpacity style={styles.btnCancel} onPress={onCancelOrder}>
                            <Text style={fontStyles.txtNeutral2}>Hủy đơn hàng</Text>
                        </TouchableOpacity>
                    }
                </Stack>
            }
            {
                detail &&
                <ModalAddBills ref={addBillRef} orderDetail={detail} />
            }
        </View >
    );
})