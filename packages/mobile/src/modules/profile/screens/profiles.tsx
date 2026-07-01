import { CommonActions } from "@react-navigation/native";
import { Colors, fontStyles, Images } from "app-assets";
import { IconBase } from "app-component";
import { useStores } from "app-store";
import { hitSlop } from "core-assets";
import { useCoreStores } from "core-store";
import { observer } from "mobx-react";
import { Row, Stack } from "native-base";
import * as React from 'react';
import { Image, ScrollView, Text, TouchableOpacity, View } from "react-native";
import Icon from "react-native-vector-icons/Ionicons";
import { tronLog } from "../../../common";
import styles from "./styles/profiles";

interface IProps {
    navigation: any
}
export const ProfilesScreen = observer(({ navigation }: IProps) => {
    const { callStore } = useStores();
    const { sessionStore } = useCoreStores();
    const onLogout = (item) => {
        sessionStore.onLogout();
        callStore.phone_default = undefined;
        navigation.dispatch(
            CommonActions.reset({
                index: 1,
                routes: [
                    {
                        name: 'LoginScreen',
                    }]
            }))
    }

    tronLog('sessionStore.profile', sessionStore.profile)

    return (
        <View style={styles.container}>
            <Stack flexDirection={'row'} borderBottomWidth={1} borderBottomColor={Colors.neutral[3]} py={2} paddingX={3} alignItems="center" justifyContent={"space-between"}>
                <Text style={fontStyles.titleVeryLarge}>Ores của tôi</Text>
                <Stack flexDirection={'row'} alignItems="center" hitSlop={hitSlop}>
                    <TouchableOpacity onPress={() => navigation.navigate('SettingsScreen')} style={{ marginRight: 16 }}>
                        <Icon name="settings-outline" size={20} />
                    </TouchableOpacity>
                    <TouchableOpacity style={{ marginRight: 16 }}>
                        <Icon name="notifications-outline" size={20} />
                    </TouchableOpacity>
                    <TouchableOpacity>
                        <IconBase name="sendemail-outline" size={24} />
                    </TouchableOpacity>
                    {/* <TouchableOpacity onPress={onLogout} hitSlop={hitSlop}>
                        <Icon name="power" size={20} color={Colors.semantic[1]} />
                    </TouchableOpacity> */}
                </Stack>
            </Stack>
            <ScrollView>
                <Row alignItems={"center"} justifyContent="space-between" pr={3}
                    borderBottomColor={Colors.neutral[3]} borderBottomWidth={1}
                >
                    <Stack flexDirection={"row"} p={3}>
                        <Image source={sessionStore.profile?.avatar ? { uri: sessionStore.profile?.avatar } : Images.defaultAvatar} style={{ width: 38, height: 38, borderRadius: 19, resizeMode: 'cover' }} />
                        <Stack style={{ marginLeft: 8 }}>
                            <Text style={fontStyles.title}>{sessionStore.profile?.fullname}</Text>
                            <Text style={fontStyles.sub}>Đang hoạt động</Text>
                        </Stack>
                    </Stack>
                    <TouchableOpacity hitSlop={hitSlop}
                        onPress={() => navigation.navigate('SwitchAccountScreen')}
                    >
                        <Icon name="sync" size={24} color={Colors.primary[1]} />
                    </TouchableOpacity>
                </Row>
                {/* <Stack p={3} borderBottomColor={Colors.neutral[3]} borderBottomWidth={1} space={3}>
                    <Stack flexDirection={'row'} justifyContent="space-between" alignItems={"center"}>
                        <Text style={fontStyles.title}>Đơn hàng (tháng này)</Text>
                        <Stack flexDirection={"row"} alignItems="center">
                            <Text style={fontStyles.sub}>Xem lịch sử đơn hàng</Text>
                            <Icon name="chevron-forward" size={16} color={Colors.neutral[2]} />
                        </Stack>
                    </Stack>
                    <Stack flexDirection={"row"} justifyContent="space-between">
                        <Stack width={DV_WIDTH / 5} height={DV_WIDTH / 6} backgroundColor={Colors.background2[1]} borderRadius={4} justifyContent="center" alignItems={'center'}>
                            <Text style={fontStyles.titleLarge}>50</Text>
                            <Stack position={"absolute"} bottom={1}>
                                <Text style={fontStyles.sub}>Hoàn thành</Text>
                            </Stack>
                        </Stack>
                        <Stack width={DV_WIDTH / 5} height={DV_WIDTH / 6} backgroundColor={Colors.background2[1]} borderRadius={4} justifyContent="center" alignItems={'center'}>
                            <Text style={fontStyles.titleLarge}>10</Text>
                            <Stack position={"absolute"} bottom={1}>
                                <Text style={fontStyles.sub}>Đơn hủy</Text>
                            </Stack>
                        </Stack>
                        <Stack width={DV_WIDTH / 5} height={DV_WIDTH / 6} backgroundColor={Colors.background2[1]} borderRadius={4} justifyContent="center" alignItems={'center'}>
                            <Text style={fontStyles.titleLarge}>10</Text>
                            <Stack position={"absolute"} bottom={1}>
                                <Text style={fontStyles.sub}>Hoàn tiền</Text>
                            </Stack>
                        </Stack>
                        <Stack width={DV_WIDTH / 5} height={DV_WIDTH / 6} backgroundColor={Colors.background2[1]} borderRadius={4} justifyContent="center" alignItems={'center'}>
                            <Text style={fontStyles.titleLarge}>50</Text>
                            <Stack position={"absolute"} bottom={1}>
                                <Text style={fontStyles.sub}>Đang xử lý</Text>
                            </Stack>
                        </Stack>
                    </Stack>
                </Stack> */}
                {/* <Stack p={3} borderBottomColor={Colors.neutral[3]} borderBottomWidth={1} space={3}>
                    <Stack flexDirection={'row'} justifyContent="space-between" alignItems={"center"}>
                        <Text style={fontStyles.title}>Cuộc gọi (tháng này)</Text>
                        <Stack flexDirection={"row"} alignItems="center">
                            <Text style={fontStyles.sub}>Xem lịch sử cuộc gọi</Text>
                            <Icon name="chevron-forward" size={16} color={Colors.neutral[2]} />
                        </Stack>
                    </Stack>
                    <Stack flexDirection={"row"} justifyContent="space-between">
                        <Stack width={DV_WIDTH / 5} height={DV_WIDTH / 6} backgroundColor={Colors.background2[1]} borderRadius={4} justifyContent="center" alignItems={'center'}>
                            <Text style={fontStyles.titleLarge}>50</Text>
                            <Stack position={"absolute"} bottom={1}>
                                <Text style={fontStyles.sub}>Hoàn thành</Text>
                            </Stack>
                        </Stack>
                        <Stack width={DV_WIDTH / 5} height={DV_WIDTH / 6} backgroundColor={Colors.background2[1]} borderRadius={4} justifyContent="center" alignItems={'center'}>
                            <Text style={fontStyles.titleLarge}>10</Text>
                            <Stack position={"absolute"} bottom={1}>
                                <Text style={fontStyles.sub}>K gọi được</Text>
                            </Stack>
                        </Stack>
                        <Stack width={DV_WIDTH / 5} height={DV_WIDTH / 6} backgroundColor={Colors.background2[1]} borderRadius={4} justifyContent="center" alignItems={'center'}>
                            <Text style={fontStyles.titleLarge}>1099</Text>
                            <Stack position={"absolute"} bottom={1}>
                                <Text style={fontStyles.sub}>Phút gọi</Text>
                            </Stack>
                        </Stack>
                        <Stack width={DV_WIDTH / 5} height={DV_WIDTH / 6} backgroundColor={Colors.background2[1]} borderRadius={4} justifyContent="center" alignItems={'center'}>
                            <Text style={fontStyles.titleLarge}>50</Text>
                            <Stack position={"absolute"} bottom={1}>
                                <Text style={fontStyles.sub}>Contact</Text>
                            </Stack>
                        </Stack>
                    </Stack>
                </Stack> */}
                {/* <TouchableOpacity>
                    <Stack flexDirection={"row"} p={3} justifyContent="space-between" alignItems={"center"}>
                        <Stack flexDirection={"row"}>
                            <IconBase name="pricing-outline" size={18} />
                            <Text style={[fontStyles.txtNormal, { marginLeft: 8 }]}>Thu nhập của tôi</Text>
                        </Stack>
                        <Icon name="chevron-forward" size={16} color={Colors.neutral[2]} />
                    </Stack>
                </TouchableOpacity> */}
                <TouchableOpacity onPress={() => navigation.navigate('PrivacyScreen')}>
                    <Stack flexDirection={"row"} p={3} justifyContent="space-between" alignItems={"center"}>
                        <Stack flexDirection={"row"}>
                            <Icon name="ios-shield-checkmark-outline" size={18} />
                            <Text style={[fontStyles.txtNormal, { marginLeft: 8 }]}>Quyền riêng tư</Text>
                        </Stack>
                        <Icon name="chevron-forward" size={16} color={Colors.neutral[2]} />
                    </Stack>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => navigation.navigate('ConfigScreen')}>
                    <Stack flexDirection={"row"} p={3} justifyContent="space-between" alignItems={"center"}>
                        <Stack flexDirection={"row"}>
                            <Icon name="construct-outline" size={18} />
                            <Text style={[fontStyles.txtNormal, { marginLeft: 8 }]}>Thiết lập</Text>
                        </Stack>
                        <Icon name="chevron-forward" size={16} color={Colors.neutral[2]} />
                    </Stack>
                </TouchableOpacity>
                <TouchableOpacity onPress={onLogout}>
                    <Stack flexDirection={"row"} p={3} alignItems={"center"}>
                        <Icon name="exit-outline" size={18} color={Colors.semantic[1]} />
                        <Text style={[fontStyles.txtError, { marginLeft: 8 }]}>Đăng xuất</Text>
                    </Stack>
                </TouchableOpacity>
            </ScrollView>
        </View>
    );
})
