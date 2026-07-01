import { CommonActions } from "@react-navigation/native";
import { Colors, fontStyles } from "app-assets";
import { Default } from "app-component";
import { useStores } from "app-store";
import { useCoreStores } from "core-store";
import { observer } from "mobx-react";
import { Pressable, Row, Stack, Text } from "native-base";
import * as React from 'react';
import { Alert, ScrollView, TouchableOpacity, View } from "react-native";
import { SwipeListView } from "react-native-swipe-list-view";
import Icon from "react-native-vector-icons/Ionicons";
import styles from "./styles/settings";


interface IProps {
    navigation: any
}
export const SwitchAccountScreen = observer(({ navigation }: IProps) => {
    const { callStore } = useStores();
    const { sessionStore, userStore } = useCoreStores();
    let [data, setData] = React.useState<any>([])

    React.useEffect(() => {
        let lst = userStore.listUserLogin.map((item: any, index: any) => {
            return {
                key: index,
                item: item
            }
        });
        setData(lst);
    }, [userStore.listUserLogin])

    const closeRow = (rowMap, rowKey) => {
        if (rowMap[rowKey]) {
            rowMap[rowKey].closeRow();
        }
    };
    const onSwitchAccount = (item) => {
        sessionStore.onSwitchAccount(item);
        Alert.alert('Thông báo', `Bạn đã chuyển đổi tài khoản thành công`)
        navigation.dispatch(
            CommonActions.reset({
                index: 1,
                routes: [
                    {
                        name: 'BottomTabHome',
                    }]
            }))
    }

    const onLoginMore = () => {
        navigation.navigate('LoginMoreScreen')
    }

    const renderItem = (data: { item }, rowMap) => {
        return <TouchableOpacity
            activeOpacity={1}>
            <Row
                backgroundColor={"#fff"}
                alignItems={"center"}
                justifyContent="space-between"
                borderBottomWidth={1}
                height={16}
                px={3}
                borderBottomColor={Colors.neutral[3]}>
                <Stack flex={1}>
                    <Text style={fontStyles.txtNormal}>{data.item?.item?.fullname}</Text>
                    <Text style={fontStyles.sub}>{data.item?.item?.companyInfo?.name}</Text>
                </Stack>
                {sessionStore.session?.username === data.item.item.username && sessionStore.companyCode === data.item.item.companyCode ?
                    <Text style={fontStyles.primarySmall}>Đã đăng nhập</Text>
                    :
                    <TouchableOpacity
                        onPress={() => onSwitchAccount(data.item?.item)}
                        style={{ height: 32, paddingHorizontal: 12, justifyContent: 'center', backgroundColor: Colors.primary[1], borderRadius: 16, }}>
                        <Text style={fontStyles.txtWhiteSub}>Đăng nhập</Text>
                    </TouchableOpacity>
                }
            </Row>
        </TouchableOpacity>
    }

    const renderHiddenItem = (data: { item }, rowMap) => <Stack
        flex={1}
        alignItems="flex-end"
        justifyContent={"flex-end"}
        height={16}
    >
        <Pressable px={10} bg="red.500"
            height={16}
            justifyContent="center" onPress={() => deleteRow(rowMap, data.item.key)}
            _pressed={{
                opacity: 0.5
            }}>
            {sessionStore.session?.username === data.item.item.username && sessionStore.companyCode === data.item.item.companyCode ?
                <Text style={fontStyles.txtWhite}>Đăng xuất</Text>
                :
                <Text style={fontStyles.txtWhite}>Xóa</Text>
            }
        </Pressable>
    </Stack>;

    const deleteRow = async (rowMap, rowKey) => {
        closeRow(rowMap, rowKey);
        const prevIndex = data.findIndex(item => item.key === rowKey);
        if (sessionStore.session?.username === data[prevIndex].item.username) {
            onLogout()
        }
        else {
            onRemove(data[prevIndex].item)
        }
    }

    const onLogout = () => {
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

    const onRemove = (item) => {
        userStore.onRemoveUser(item)
    }

    return (
        <View style={styles.container}>
            <Default title="Chuyển tài khoản" leftButton />
            <Stack alignSelf={"center"} backgroundColor={Colors.background2[2]} width="100%" py={2} alignItems="center">
                <Text style={fontStyles.txtNormal}>Bấm đăng nhập để chuyển tài khoản nhanh</Text>
            </Stack>
            <ScrollView>
                <Stack mb={4}>
                    <SwipeListView
                        data={data}
                        bounces={false}
                        showsVerticalScrollIndicator={false}
                        renderItem={renderItem}
                        keyExtractor={(item) => String(item.username)}
                        renderHiddenItem={renderHiddenItem}
                        rightOpenValue={-130}
                        previewRowKey={'0'}
                        useNativeDriver
                        previewOpenValue={-40}
                        previewOpenDelay={3000}
                    />
                </Stack>
                <TouchableOpacity
                    onPress={() => onLoginMore()}
                >
                    <Row alignItems={"center"} space={2} borderWidth={1}
                        borderRadius={8}
                        borderColor={Colors.primary[1]}
                        p={3}
                        mx={3}
                        justifyContent="center"
                    >
                        <Icon name="add" size={20} color={Colors.primary[1]} />
                        <Text style={fontStyles.primary}>Thêm tài khoản</Text>
                    </Row>
                </TouchableOpacity>
            </ScrollView>
        </View>
    );
})