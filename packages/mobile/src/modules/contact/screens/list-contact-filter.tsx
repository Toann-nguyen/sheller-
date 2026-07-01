import { Colors, Fonts, fontStyles } from 'app-assets';
import { getStatusBarHeight } from 'app-common';
import { Hr, IconBase, RadioSelect } from 'app-component';
import { hitSlop } from "core-assets";
import { ListContactProvider } from "core-modules";
import { ContactAPI } from 'core-server';
import { runInAction } from 'mobx';
import { observer, useLocalObservable } from 'mobx-react';
import { Input, Stack } from 'native-base';
import React, { useEffect, useState } from 'react';
import { LayoutAnimation, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { ProductSelection } from '../../../containers/list-contact/product-selection';
class FilterModel {
    products: any = [];
    dataStatus?: string[];
    gender?: "1" | "2" | "3";
    has_email?: "1" | "2";
    age_group?: string;
    fromAge?: number;
    toAge?: number;
}
interface IProps {
    // onClose: () => void;
    // provider: ListContactProvider
    navigation: any;
    route: any
}
export const ListContactFilterScreen = observer(({ navigation, route }: IProps) => {
    const provider: ListContactProvider = route.params?.provider;
    const [statusLevel, setStatusLevel] = React.useState<'short' | 'full'>('short');
    const [openProduct, setOpenSelectProduct] = useState<boolean>(false);
    const [levelStatus, setLevelStatus] = React.useState<any[]>([])

    React.useEffect(() => {
        ContactAPI.listStatusContact({ is_get_all: 1 }).then((res) => {
            if (res.Status)
                setLevelStatus(res.Data.data);
        })
    }, [])
    let filter = useLocalObservable(() => ({
        data: new FilterModel(),
        setData(data: FilterModel) {
            this.data = data
        }
    }))


    useEffect(() => {
        filter.setData({
            products: provider.productSelect,
            dataStatus: provider.filter?.lead_level_id && provider.filter?.lead_level_id.split(','),
            gender: provider.filter?.gender?.toString(),
            has_email: provider.filter?.has_email?.toString(),
            fromAge: provider.filter?.age_group ? provider.filter?.age_group.split(":")[0] : undefined,
            toAge: provider.filter?.age_group ? provider.filter?.age_group.split(":")[1] : undefined,
            age_group: provider.filter?.age_group,
        })

    }, [provider])

    const onSelectProduct = (item) => {
        runInAction(() => {
            if (filter.data.products.find(x => x.id === item.id)) {
                filter.setData({
                    ...filter.data,
                    products: filter.data.products.filter(x => x.id !== item.id)
                })
            }
            else {
                let newItem = item;
                newItem.active = true;
                filter.setData({
                    ...filter.data,
                    products: [...filter.data.products, item]
                })
            }
            provider.productSelect = filter.data.products;
        })
    }

    const onApply = () => {
        provider.productSelect = filter.data.products;
        provider.dataStatus = filter.data.dataStatus;

        let skuProducts = provider.productSelect.filter(x => x.active).map(x => x.sku).join(",")
        let filterTemp: any = {};
        if (skuProducts) {
            filterTemp.interested_products = skuProducts
        }
        if (filter.data?.dataStatus && filter.data?.dataStatus?.length > 0) {
            filterTemp.lead_level_id = filter.data?.dataStatus?.join(',');
        }

        provider.setFilter({
            ...provider.filter,
            has_email: filter.data?.has_email ? Number(filter.data.has_email) : undefined,
            gender: filter.data?.gender ? Number(filter.data.gender) : undefined,
            age_group: filter.data?.fromAge && filter.data.toAge ? `${filter.data?.fromAge}:${filter.data.toAge}` : undefined,
            ...filterTemp
        })
        provider.refreshData();
        navigation.goBack()
    }

    const onReset = () => {
        provider.productSelect = [];
        // provider.dataStatus = [];
        let newModel = new FilterModel();
        filter.setData(new FilterModel());
        provider.setFilter({
            ...provider.filter,
            ...newModel,
            lead_level_id: undefined,
        })
        provider.refreshData();
        navigation.goBack()
    }


    const onNextStatus = () => {
        LayoutAnimation.easeInEaseOut();
        if (statusLevel === 'short') {
            setStatusLevel('full')
        } else
            setStatusLevel('short')
    }

    return (
        <View style={styles.container}>
            <View style={styles.viewHeader}>
                <TouchableOpacity style={{ width: 40 }} hitSlop={hitSlop} onPress={() => navigation.goBack()}>
                    <Icon name='close' size={24} />
                </TouchableOpacity>
                <Text style={fontStyles.titleLarge}>Bộ lọc</Text>
                <View style={{ width: 40 }} />
            </View>
            <View style={styles.viewContent}>
                <ScrollView bounces={false}>
                    <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                            <Text style={fontStyles.title}>Trạng thái</Text>
                        </View>
                        <TouchableOpacity onPress={onNextStatus}>
                            {statusLevel === "short" &&
                                <IconBase name={"detail-1"} size={24} color={Colors.primary[1]} />
                            }
                            {statusLevel === "full" &&
                                <IconBase name={"detail-2"} size={24} color={Colors.primary[1]} />
                            }
                        </TouchableOpacity>
                    </View>
                    <Hr />
                    <View>
                        {levelStatus.map((item, index) =>
                            <View style={{ flex: 1, }} key={index}>
                                <Stack py={2}>
                                    <Text style={fontStyles.title}>{item.name}</Text>
                                </Stack>

                                {/* <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}> */}
                                <ScrollView horizontal
                                    contentContainerStyle={{
                                        flexDirection: 'column',
                                        flexWrap: 'wrap',
                                        maxHeight: 70,
                                    }}
                                >
                                    {item.levels.map((obj, i) =>
                                        <TouchableOpacity key={i} style={filter.data.dataStatus?.find(x => String(x) === String(obj.id)) ? styles.btnSelect : styles.btnStatus}
                                            onPress={() => {
                                                if (filter.data.dataStatus?.find(x => String(x) === String(obj.id))) {
                                                    filter.data.dataStatus = filter.data.dataStatus?.filter(x => x !== obj.id)
                                                } else {
                                                    filter.data.dataStatus = [...filter.data?.dataStatus || [], obj.id]
                                                }
                                            }}>
                                            <Text>
                                                <Text style={filter.data.dataStatus?.find(x => String(x) === String(obj.id)) ? styles.txtSelect : styles.txtStatus}>{statusLevel === "full" ? obj.name : obj.short_name}</Text>

                                            </Text>
                                        </TouchableOpacity>
                                    )}
                                </ScrollView>
                                {/* </View> */}
                            </View>
                        )}
                    </View>

                    <Stack flexDirection={"row"} justifyContent="space-between">
                        <Text style={fontStyles.title}>Quan tâm</Text>
                        <TouchableOpacity hitSlop={hitSlop}
                            onPress={() => setOpenSelectProduct(true)}>
                            <Icon name='search' size={20} color={Colors.primary[1]} />
                        </TouchableOpacity>
                    </Stack>
                    <Hr style={{ marginVertical: 8 }} />
                    <View style={{ flexDirection: 'row', marginBottom: 32, flexWrap: 'wrap' }}>
                        {filter.data.products.length > 0 ?
                            filter.data.products.map((item) =>
                                <TouchableOpacity
                                    onPress={() => item.active = !item.active}
                                    style={[styles.btnStatus, item.active && { borderWidth: 1, backgroundColor: Colors.primary[2], borderColor: Colors.primary[1] }]}>
                                    <Text style={[styles.txtStatus, item.active && { color: Colors.primary[1] }]}>{item.name}</Text>
                                </TouchableOpacity>
                            )
                            :
                            <TouchableOpacity style={[styles.btnStatus, { borderWidth: 1, backgroundColor: Colors.primary[2], borderColor: Colors.primary[1] }]}>
                                <Text style={[styles.txtStatus, { color: Colors.primary[1] }]}>Tất cả</Text>
                            </TouchableOpacity>
                        }

                    </View>
                    <Stack space={2} marginBottom={3}>
                        <Text style={fontStyles.title}>Email</Text>
                        <Stack flexDirection={"row"}>
                            <RadioSelect label="Tất cả"
                                onPress={() => { filter.data.has_email = undefined }}
                                isChecked={!filter.data?.has_email} />
                            <Stack width={6} />
                            <RadioSelect label="Có"
                                onPress={() => { filter.data.has_email = "1" }}
                                isChecked={filter.data?.has_email === "1"}
                            />
                            <Stack width={6} />
                            <RadioSelect label="Không"
                                onPress={() => { filter.data.has_email = "2" }}
                                isChecked={filter.data?.has_email === "2"}
                            />
                        </Stack>
                    </Stack>
                    <Stack space={2} marginBottom={3}>
                        <Text style={fontStyles.title}>Giới tính</Text>
                        <Stack flexDirection={"row"}>
                            <RadioSelect
                                onPress={() => { filter.data.gender = undefined }}
                                isChecked={!filter.data?.gender}
                                label="Tất cả" />
                            <Stack width={6} />
                            <RadioSelect
                                onPress={() => { filter.data.gender = "1" }}
                                isChecked={filter.data?.gender === "1"}
                                label="Nam" />
                            <Stack width={6} />
                            <RadioSelect
                                onPress={() => { filter.data.gender = "2" }}
                                isChecked={filter.data?.gender === "2"}
                                label="Nữ" />
                            <Stack width={6} />
                            <RadioSelect
                                onPress={() => { filter.data.gender = "3" }}
                                isChecked={filter.data?.gender === "3"}
                                label="Khác" />
                        </Stack>
                    </Stack>
                    <Stack space={2} marginBottom={3}>
                        <Text style={fontStyles.title}>Độ tuổi</Text>
                        <Stack flexDirection={"row"} justifyContent="space-between">
                            <Input placeholder='Từ'
                                width={'48%'}
                                marginRight={1}
                                keyboardType="phone-pad"
                                value={filter.data.fromAge?.toString()}
                                onChangeText={(value) => filter.data.fromAge = Number(value)}
                            />
                            <Input placeholder='Đến'
                                width={'48%'}
                                marginLeft={1}
                                keyboardType="phone-pad"
                                value={filter.data.toAge?.toString()}
                                onChangeText={(value) => filter.data.toAge = Number(value)}
                            />
                        </Stack>
                    </Stack>
                    <Stack space={2} marginBottom={3}>
                        <Text style={fontStyles.title}>Nơi sống</Text>
                        <Stack flexDirection={"row"}>
                            <RadioSelect onPress={() => { }} label="Tất cả" />
                            <Stack width={6} />
                            <RadioSelect onPress={() => { }} label="Việt Nam" />
                            <Stack width={6} />
                            <RadioSelect onPress={() => { }} label="Nhật Bản" />
                        </Stack>
                    </Stack>
                </ScrollView>
                <Stack position={"absolute"} backgroundColor="#fff" shadow={3} flexDirection="row" justifyContent={"space-between"} justifyItems={"center"} left={0} right={0} bottom={0} p={3} paddingBottom={5}>
                    <TouchableOpacity style={styles.btnReset} onPress={onReset}>
                        <Text style={fontStyles.titlePrimary}>Thiết lập lại</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.btnApply} onPress={onApply}>
                        <Text style={fontStyles.txtWhite}>Áp dụng</Text>
                    </TouchableOpacity>
                </Stack>
            </View>
            {openProduct &&
                <View style={{ position: 'absolute', width: '100%', height: "100%", zIndex: 999 }}>
                    <ProductSelection onClose={() => setOpenSelectProduct(false)} dataSelect={filter.data.products} onCallBack={onSelectProduct} />
                </View>
            }
        </View>
    );
})



const styles = StyleSheet.create({
    container: {
        height: '100%',
        width: '100%',
        padding: 0,
        flex: 1,
        backgroundColor: '#fff',
        paddingTop: getStatusBarHeight(),
    },
    viewHeader: {
        paddingHorizontal: 12,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        height: 40,
    },
    viewContent: {
        padding: 12,
        flex: 1,
    },
    viewDate: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 16,
    },
    btnDate: {
        borderWidth: 1,
        borderRadius: 16,
        paddingHorizontal: 8,
        paddingVertical: 4,
        marginRight: 16,
    },
    btnStatus: {
        borderWidth: 1,
        borderRadius: 4,
        paddingHorizontal: 8,
        paddingVertical: 4,
        marginRight: 8,
        marginBottom: 8,
        borderColor: Colors.neutral[3]
    },
    btnSelect: {
        backgroundColor: Colors.primary[2],
        borderRadius: 4,
        paddingHorizontal: 8,
        paddingVertical: 4,
        marginRight: 8,
        marginBottom: 8,
        borderWidth: 1,
        borderColor: Colors.primary[1]
    },
    txtSelect: {
        fontSize: 12,
        color: Colors.primary[1],
        fontFamily: Fonts.family.SFProDisplay,
    },
    viewSelectTime: {
        alignItems: 'center',
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: 16,
        marginBottom: 32,
    },
    txtStatus: {
        fontSize: 12,
        fontFamily: Fonts.family.SFProDisplay,
        color: Colors.neutral[2]
    },
    footer: {
        width: '100%',
        position: 'absolute',
        bottom: 16,
        height: 40,
        flexDirection: 'row',
        alignItems: 'center', justifyContent: 'flex-end'
    },
    btnReset: {
        borderWidth: 1,
        borderColor: Colors.primary[1],
        borderRadius: 4,
        paddingHorizontal: 8,
        paddingVertical: 4,
        width: '35%',
        height: 48,
        alignItems: 'center',
        justifyContent: 'center'
    },
    btnApply: {
        alignItems: 'center',
        justifyContent: 'center',
        width: '60%',
        height: 48,
        marginLeft: 8,
        borderRadius: 4,
        paddingHorizontal: 8,
        paddingVertical: 4,
        backgroundColor: Colors.primary[1],
    }
})