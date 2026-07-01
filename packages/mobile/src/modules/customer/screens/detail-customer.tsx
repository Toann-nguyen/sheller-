import { Colors, fontStyles } from "app-assets";
import { DV_HEIGHT, DV_WIDTH } from "app-common";
import { HeaderCustomer, IconBase } from "app-component";
import { useStores } from "app-store";
import { CustomerModel } from "core-model";
import { ListCustomerProvider, ListOrderProvider } from "core-modules";
import { bagMultiRealm } from "core-realm";
import { CARE_FOR_TYPE, ORDER_PAYMENT_STATUS } from "core-server";
import { useCoreStores } from "core-store";
import { observer } from "mobx-react";
import { Box, Toast } from "native-base";
import * as React from 'react';
import { useState } from "react";
import { Alert, Animated, DeviceEventEmitter, RefreshControl, ScrollView, Text, TouchableOpacity, View } from "react-native";
import { TabView } from 'react-native-tab-view';
import { ModalCustomerSocialCareDetail } from "../../../containers/customer/modal-customer-care";
import { ListHistorySupportOfContact } from "../../../containers/detail-contact/list-history-support-of-contact";
import { SelectSendEmailUC } from "../../../containers/selection/select-send-email";
import { UpdatePhoneContactUC } from "../../../containers/selection/update-phone";
import styles from "./styles/detail-customer";

const data_menu = [
    {
        icon: 'call-outline',
        title: 'Gọi điện',
        route: 'DetailContactCallScreen'
    },
    {
        icon: 'icon-global',
        title: 'Mạng XH',
        route: 'SocialCare'
    },
    {
        icon: 'mail-outline',
        title: 'SMS',
        route: 'DetailContactSendSMSScreen'
    },
    {
        icon: 'mail-outline',
        title: 'Gửi Email',
        route: 'DetailContactSendEmailScreen'
    },
    {
        icon: 'cart-outline',
        title: 'Giỏ hàng',
        route: 'BagInContactScreen'
    },
    {
        icon: 'bill-outline',
        title: 'Đơn hàng',
        route: 'DetailContactOrdersScreen'
    },
    {
        icon: 'card-outline',
        title: 'Thanh toán',
        route: 'DetailContactPaymentsScreen'
    },
    {
        icon: 'vat-outline',
        title: 'VAT',
        route: 'VATScreen'
    },
    {
        icon: 'bill-outline',
        title: 'Kiểm tra',
        route: 'DetailContactTestScreen'
    },
]

interface IProps {
    navigation: any;
    route: any
}
export const DetailCustomerScreen = observer(({ navigation, route }: IProps) => {
    const [index, setIndex] = React.useState(0);
    const [routes] = React.useState([
        { key: 'first', title: 'Chăm sóc' },
        { key: 'second', title: 'Lịch sử chăm sóc' },
    ]);
    const { uiStore, callStore } = useStores();
    const { sessionStore } = useCoreStores();
    const [provider] = useState(new ListCustomerProvider())
    const [customer, setCustomers] = useState<CustomerModel>();
    const refSocialCare = React.useRef<any>(null)
    let id = route.params?.id;

    let multiBagRealm = bagMultiRealm.getInstance();

    React.useMemo(async () => {
        if (customer) {
            multiBagRealm.insertCustomer(customer);
        }
    }, [customer])

    const getDetail = async () => {
        if (id) {
            uiStore.showLoading();
            const resCus = await provider.fetchDetail(id);
            uiStore.hideLoading();
            setCustomers(resCus);
        }
    }

    React.useMemo(async () => {
        getDetail()
    }, [id, provider])

    let providerOrders = React.useMemo(() => {
        let p = new ListOrderProvider();
        p.setFilter({ lead_ids: id })
        return p;
    }, [customer?.id])

    React.useEffect(() => {
        providerOrders.refreshData();
    }, [providerOrders])

    React.useEffect(() => {
        let eventRefresh = DeviceEventEmitter.addListener("refreshDetail", getDetail)
        return () => {
            eventRefresh.remove()
        }
    }, [])

    const onNavigate = async (item) => {
        if (item.route === 'DetailContactSendSMSScreen' || item.route === 'VATScreen') {
            Alert.alert('Thông báo', 'Tính năng chưa hoạt động')
            return;
        }

        if (item.route === 'DetailContactCallScreen') {
            if (sessionStore.profile?.call_accounts?.length === 0) {
                Alert.alert('Thông báo', 'Bạn chưa được cấu hình số máy nhánh. Vui lòng liên hệ quản lý của bạn để được cấp số')
                return;
            }
            if (!customer?.phone_number && !customer?.phone_number2 && !customer?.phone_number3) {
                const uc = new UpdatePhoneContactUC(customer, true);
                let res = await uc.process();
                if (!res)
                    return;
                else {
                    await getDetail();
                    callStore.openDetailCustomer(res)
                }
            }
            callStore.openDetailCustomer(customer)
            return;
        }

        if (item.route === 'DetailContactSendEmailScreen') {
            if (!customer?.email && !customer?.email2 && !customer?.email3) {
                Alert.alert('Thông báo', 'Vui lòng cập nhật email contact để thực hiện hành động này')
                return;
            }
            // LayoutAnimation.easeInEaseOut();
            const uc = new SelectSendEmailUC(customer, true);
            await uc.process();
            return;
        }

        if (item.route === 'SocialCare') {
            refSocialCare.current.open()
            return;
        }

        if (providerOrders.data.find(x => x.payment_status === ORDER_PAYMENT_STATUS.IN_PROGRESS) && item.route === 'DetailContactCreateOrderScreen') {
            Toast.show({ title: "Có một đơn hàng đang đợi thanh toán. Vui lòng thanh toán trước khi tạo đơn hàng mới", placement: "top", backgroundColor: "red.500", duration: 3000 })
            return;
        } else
            navigation.navigate(item.route, { customer: customer })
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
        DeviceEventEmitter.emit('refreshDetail')
    }

    const firstRoute = () => (
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', padding: 12, }}>
            {data_menu.map((item) =>
                <TouchableOpacity
                    onPress={() => { onNavigate(item) }}
                    style={{ alignItems: 'center', marginBottom: 16, width: (DV_WIDTH - 24) / 4, }}>
                    <IconBase name={item.icon} size={28} />
                    <Text style={{ color: Colors.neutral[2] }}>{item.title}</Text>
                </TouchableOpacity>
            )}
        </View>
    );

    const SecondRoute = () => {
        return <ListHistorySupportOfContact id={customer?.id} care_for_type={CARE_FOR_TYPE.CUSTOMER} />
    }

    const renderTabBar = props => {
        return <Box flexDirection="row">
            {props.navigationState.routes.map((route, i) => {
                const color = index === i ? Colors.primary[1] : Colors.neutral[2];
                const borderColor = index === i ? Colors.primary[1] : Colors.neutral[3];
                return <Box borderBottomWidth="1" borderColor={borderColor} flex={1} alignItems="center">
                    <TouchableOpacity
                        style={{ width: '100%', justifyContent: 'center', alignItems: 'center', padding: 8 }}
                        onPress={() => {
                            setIndex(i);
                        }}>
                        <Animated.Text style={[fontStyles.title, {
                            color,
                        }]}>{route.title}</Animated.Text>
                    </TouchableOpacity>
                </Box>;
            })}
        </Box>;
    };

    return (
        <View style={styles.container}>
            <HeaderCustomer leftButton customerData={customer} />
            <ScrollView
                refreshControl={refreshControl()}
                showsVerticalScrollIndicator={false}
                // bounces={false} 
                style={{ height: DV_HEIGHT + DV_HEIGHT * 0.5, }}>
                <TabView
                    swipeEnabled={false}
                    style={{ height: DV_HEIGHT }}
                    navigationState={{ index: index, routes: routes }}
                    renderScene={({ route, }) => {
                        switch (route.key) {
                            case 'first':
                                return firstRoute();
                            case 'second':
                                return SecondRoute();
                            default:
                                return null;
                        }
                    }}
                    onIndexChange={index => {
                        setIndex(index)
                    }}
                    renderTabBar={renderTabBar}
                    // sceneContainerStyle={{
                    //     width: Dimensions.get('window').width,
                    //     height: Dimensions.get('window').height,
                    // }}
                />
            </ScrollView>
            <ModalCustomerSocialCareDetail ref={refSocialCare} customer={customer} />
        </View>

    );
})