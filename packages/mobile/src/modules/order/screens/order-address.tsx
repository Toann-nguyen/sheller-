
import { Colors } from "app-assets";
import { tronLog } from "app-common";
import { Default } from "app-component";
import { useStores } from "app-store";
import { ContactAPI } from "core-server";
import { observer } from "mobx-react";
import { HStack, Pressable, Stack } from "native-base";
import * as React from 'react';
import { DeviceEventEmitter, Text, TouchableOpacity, View } from "react-native";
import { SwipeListView } from 'react-native-swipe-list-view';
import Icon from "react-native-vector-icons/Ionicons";
import styles from "./styles/order-address";

interface IProps {
    navigation: any;
    route: any;
}
export const OrderAddressScreen = observer(({ navigation, route }: IProps) => {
    let infoContact = route.params?.infoContact;
    let customer = route.params?.customer;
    const [data, setData] = React.useState([]);

    const getData = async () => {
        let param: any = {};
        if (infoContact) {
            param.lead_id = infoContact?.id
        }
        if (customer) {
            param.customer_id = customer?.id
        }
        let res = await ContactAPI.listAddress(param)
        if (res.Status) {
            let newData: any = res.Data.data.map((item: any, index: any) => {
                return {
                    key: index,
                    item: item
                }
            })
            setData(newData)
        }
    }

    React.useMemo(async () => {
        getData()
    }, [customer, infoContact])


    React.useEffect(() => {
        let eventRefreshAddress = DeviceEventEmitter.addListener("refreshAddress", getData)
        return () => {
            eventRefreshAddress.remove()
        }

    }, [])

    return (
        <View style={styles.container}>
            <Default leftButton title="Địa chỉ giao hàng" />

            {/* <View> */}
            <Basic navigation={navigation} data={data} infoContact={infoContact} customer={customer} />
            {/* </View>
            <TouchableOpacity style={styles.btnCreate} onPress={() => navigation.navigate('OrderCreateEditAddressScreen', { infoContact: infoContact })}>
                <Icon name="add-circle-outline" size={20} color={Colors.primary[1]} />
                <Text style={styles.txtCreate}>Thêm địa chỉ mới</Text>
            </TouchableOpacity> */}
        </View>
    );
})

const Basic = ({ navigation, data, infoContact, customer }) => {
    const { orderStore } = useStores();
    const [listData, setListData] = React.useState(data);

    React.useEffect(() => {
        setListData(data)
    }, [JSON.stringify(data)])


    const closeRow = (rowMap: { [x: string]: { closeRow: () => void; }; }, rowKey: string | number) => {
        if (rowMap[rowKey]) {
            rowMap[rowKey].closeRow();
        }
    };

    const openRow = (rowMap: { [x: string]: any; }, key: string | number) => {
        try {
            const row = rowMap[key];
            if (row && !row.isOpen) {
                row.manuallySwipeRow(-130);
            }
        } catch (e) {
            tronLog('e')
        }
    };


    const deleteRow = async (rowMap: any, rowKey: number) => {
        closeRow(rowMap, rowKey);
        const newData = [...listData];
        const prevIndex = listData.findIndex(item => item.key === rowKey);
        await ContactAPI.deleteAddress(listData[prevIndex].item.id)
        newData.splice(prevIndex, 1);
        setListData(newData);
    };

    const onRowDidOpen = (rowKey: any) => {
        console.log('This row opened', rowKey);
    };

    const onEdit = (data: any, rowMap: any, rowKey: any) => {
        navigation.navigate('OrderCreateEditAddressScreen', { infoContact: infoContact, data: data })
        closeRow(rowMap, rowKey)
    }

    const onSelect = (item) => {

        orderStore.address_shipping = item;
        navigation.goBack();
    }

    const renderItem = (data: { item }, rowMap: any) => {
        return <TouchableOpacity onPress={() => onSelect(data.item.item)} activeOpacity={1} style={styles.itemAddress}>
            <Icon name={orderStore?.address_shipping?.id === data.item.item.id ? "radio-button-on" : "ellipse-outline"} size={18} style={{ marginRight: 12 }} color={Colors.neutral[2]} />
            <Stack space={1} flex={1}>
                <Stack flexDirection={"row"} alignItems="center">
                    <Text style={styles.txtItemName}>{data.item.item?.name}</Text>
                    <Text style={{ marginHorizontal: 12, color: Colors.neutral[2] }}>|</Text>
                    <Text style={styles.txtItemName}>{data.item.item?.phone_number}</Text>
                </Stack>
                <Text style={styles.txtSub}>{data.item.item?.address}, {data.item.item?.ward}, {data.item.item?.district}, {data.item.item?.province}</Text>
                {/* <Stack flexDirection={'row'} flexWrap="wrap">
                <Text style={styles.txtLocation}>Nhà riêng</Text>
            </Stack> */}
                {data.item.item?.is_default === 1 &&
                    <Stack flexDirection={'row'} alignItems="center">
                        <Icon name="flag-outline" size={16} color={Colors.semantic[5]} />
                        <Text style={styles.txtAddressDefault}>Địa chỉ mặc định</Text>
                    </Stack>
                }
            </Stack>
            <TouchableOpacity style={{ zIndex: 100, }} onPress={() => { openRow(rowMap, data.item.key) }}>
                <Icon name="md-ellipsis-vertical" size={18} color={Colors.neutral[2]} />
            </TouchableOpacity>
        </TouchableOpacity>
    }

    const renderHiddenItem = (data: { item }, rowMap: any) => <HStack flex={1} pl={2}>
        <Pressable px={4} ml="auto" bg="dark.500" justifyContent="center"
            onPress={() => onEdit(data.item.item, rowMap, data.item.key)}
            _pressed={{
                opacity: 0.5
            }}>
            <Icon name="create" color={"#fff"} size={20} />
        </Pressable>
        <Pressable px={4} bg="red.500" justifyContent="center" onPress={() => deleteRow(rowMap, data.item.key)} _pressed={{
            opacity: 0.5
        }}>
            <Icon name="trash" color={"#fff"} size={20} />
        </Pressable>
    </HStack>;

    return <SwipeListView data={listData}
        bounces={false}
        showsVerticalScrollIndicator={false}
        renderItem={renderItem}
        keyExtractor={(item) => String(item.key)}
        extraData={JSON.stringify(listData)}
        renderHiddenItem={renderHiddenItem}
        rightOpenValue={-130}
        previewRowKey={'0'}
        useNativeDriver
        previewOpenValue={-40}
        previewOpenDelay={3000}
        onRowDidOpen={onRowDidOpen}
        contentContainerStyle={{ paddingBottom: 200 }}
        ListFooterComponent={() => {
            return <TouchableOpacity style={styles.btnCreate} onPress={() => navigation.navigate('OrderCreateEditAddressScreen', { infoContact: infoContact, customer })}>
                <Icon name="add-circle-outline" size={20} color={Colors.primary[1]} />
                <Text style={styles.txtCreate}>Thêm địa chỉ mới</Text>
            </TouchableOpacity>
        }
        }
    />
}