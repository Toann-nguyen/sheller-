import { Colors, fontStyles } from "app-assets";
import { DV_HEIGHT, DV_WIDTH } from "app-common";
import { HeaderContact, IconBase } from "app-component";
import { useStores } from "app-store";
import { ContactModel } from "core-model";
import { ContactDetailProvider, ListContactProvider, ListOrderProvider, useContactDetailContext } from "core-modules";
import { bagMultiRealm } from "core-realm";
import { CARE_FOR_TYPE, ContactAPI, ORDER_PAYMENT_STATUS } from "core-server";
import { useCoreStores } from "core-store";
import { observer } from "mobx-react";
import { Box, Toast } from "native-base";
import * as React from 'react';
import { useState } from "react";
import { Alert, Animated, DeviceEventEmitter, LayoutAnimation, RefreshControl, ScrollView, Text, TouchableOpacity, View } from "react-native";
import { TabView } from 'react-native-tab-view';
import Icon from "react-native-vector-icons/Ionicons";
import { LevelContactContainer } from "../../../containers/detail-contact/level-contact-container";
import { ListHistorySupportOfContact } from "../../../containers/detail-contact/list-history-support-of-contact";
import { ModalPeopleSocialCareDetail } from "../../../containers/detail-contact/modal-people-social-care";
import { SelectSendEmailUC } from "../../../containers/selection/select-send-email";
import { UpdatePhoneContactUC } from "../../../containers/selection/update-phone";
import styles from "./styles/detail-contact";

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
    {
        icon: 'note-outline',
        title: 'Ghi chú',
        route: 'DetailContactNoteScreen'
    },
    // {
    //     icon: 'wechat-outline',
    //     title: 'Gặp trực tiếp',
    //     route: 'CareOfflineScreen'
    // },
]

interface IProps {
    navigation: any;
    route: any
}

export const DetailContactScreen = observer(({ navigation, route }: IProps) => {
    let id = route.params?.id;
    return <ContactDetailProvider id={String(id)} type="CONTACT">
        <DetailContactContainer navigation={navigation} route={route} />
    </ContactDetailProvider>
})

export const DetailContactContainer = observer(({ navigation, route }: IProps) => {
    const [index, setIndex] = React.useState(0);
    const [routes] = React.useState([
        { key: 'first', title: 'Chăm sóc' },
        { key: 'second', title: 'Lịch sử chăm sóc' },
    ]);
    const { sessionStore } = useCoreStores();
    const { uiStore, callStore } = useStores();
    const [provider] = useState(new ListContactProvider())
    const [detail, setDetail] = useState<ContactModel>();
    const refSocialCare = React.useRef<any>(null)
    const [level, setLevel] = useState<any>();
    let id = route.params?.id;
    let multiBagRealm = bagMultiRealm.getInstance();
    const { type } = useContactDetailContext();

    React.useMemo(async () => {
        if (detail) {
            multiBagRealm.insert(detail);
        }
    }, [detail])

    const getDetail = async () => {
        if (id) {
            uiStore.showLoading();
            const res = await provider.fetchDetail(id);
            uiStore.hideLoading();
            setDetail(res)
        }
    }
    React.useMemo(async () => {
        getDetail()
    }, [provider, id])

    React.useMemo(async () => {
        if (detail?.interested_products.length > 0) {
            const res = await ContactAPI.listStatusContact({ skus: detail?.interested_products.join(',') })
            setLevel(res.Data.data[0])
        }
    }, [detail])

    let providerOrders = React.useMemo(() => {
        let p = new ListOrderProvider();
        p.setFilter({ lead_ids: id })
        return p;
    }, [detail?.id])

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

        if (item.route === 'CareOfflineScreen') {
            LayoutAnimation.easeInEaseOut();
            uiStore.showOfflineCare(detail)
            return;
        }

        if (item.route === 'DetailContactCallScreen') {
            if (sessionStore.profile?.call_accounts?.length === 0) {
                Alert.alert('Thông báo', 'Bạn chưa được cấu hình số máy nhánh. Vui lòng liên hệ quản lý của bạn để được cấp số')
                return;
            }
            if (!detail?.phone_number && !detail?.phone_number2 && !detail?.phone_number3) {
                const uc = new UpdatePhoneContactUC(detail);
                let res = await uc.process();
                if (!res)
                    return;
                else {
                    await getDetail();
                    callStore.openDetail(res, level)
                }
            }
            callStore.openDetail(detail, level)
            return;
        }

        if (item.route === 'DetailContactSendEmailScreen') {
            if (!detail?.email && !detail?.email2 && !detail?.email3) {
                Alert.alert('Thông báo', 'Vui lòng cập nhật email contact để thực hiện hành động này')
                return;
            }
            // LayoutAnimation.easeInEaseOut();
            const uc = new SelectSendEmailUC(detail);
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
            navigation.navigate(item.route, { level: level, infoContact: detail, type })
    }

    const onInfomationContact = () => {
        navigation.navigate("DetailContactInformationScreen", { infoContact: detail })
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
        return <ListHistorySupportOfContact id={detail?.id} care_for_type={CARE_FOR_TYPE.LEAD} />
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

    const renderRight = () => {
        return <TouchableOpacity
            onPress={onInfomationContact}
        >
            <Icon name="information-circle-outline" size={24} />
        </TouchableOpacity>
    }

    return (
        <View style={styles.container}>
            <HeaderContact leftButton infoContact={detail} level={level}
                renderRight={renderRight}
            />
            <ScrollView
                refreshControl={refreshControl()}
                showsVerticalScrollIndicator={false}
                // bounces={false} 
                style={{ height: DV_HEIGHT + DV_HEIGHT * 0.5, }}>
                <LevelContactContainer detail={detail} />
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
            <ModalPeopleSocialCareDetail ref={refSocialCare} infoContact={detail} />
        </View>
    );
})