import { Colors, Fonts } from "app-assets";
import { DV_WIDTH } from "app-common";
import { Default, IconBase } from "app-component";
import { Input, Stack } from "native-base";
import * as React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import ReactNativeModal from "react-native-modal";

const data_delivery = [
    {
        id: 0,
        name: 'Giao hàng tiết kiệm',
    },
    {
        id: 1,
        name: 'Giao hàng nhanh',
    },
    {
        id: 2,
        name: 'ViettelPost',
    },
    {
        id: 3,
        name: 'GrabExpress',
    }
]

const data_promo = [
    {
        id: 0,
        name: 'Đang giảm giá',
    },
    {
        id: 1,
        name: 'Miễn phí vận chuyển',
    },
    {
        id: 2,
        name: 'Giảm 50%',
    },
]

const data_rating = [
    {
        id: 0,
        name: '5 sao',
    },
    {
        id: 1,
        name: 'Từ 4 sao',
    },
    {
        id: 2,
        name: 'Từ 3 sao',
    },
    {
        id: 3,
        name: 'Từ 2 sao',
    },
    {
        id: 4,
        name: 'Từ 1 sao',
    },
]

interface IProps {
}
export const SortProductContainer = ({ }: IProps) => {
    const [openFilter, setOpenFilter] = React.useState(false);
    return (
        <>
            <View style={styles.container}>
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                    <TouchableOpacity>
                        <Text style={styles.txt}>Phổ biến</Text>
                    </TouchableOpacity>
                    <View style={{ width: 2, height: 20, backgroundColor: Colors.background2[2], marginHorizontal: 12, }} />
                    <TouchableOpacity>
                        <Text style={styles.txt}>Bán chạy</Text>
                    </TouchableOpacity>
                    <View style={{ width: 2, height: 20, backgroundColor: Colors.background2[2], marginHorizontal: 12, }} />
                    <TouchableOpacity style={{ flexDirection: 'row', alignItems: 'center' }}>
                        <Text style={styles.txt}>Giá</Text>
                        <IconBase name="arowupanddown-outline" size={14} color={Colors.neutral[2]} />
                    </TouchableOpacity>
                </View>
                <TouchableOpacity style={styles.btnAction} onPress={() => { setOpenFilter(true) }}>
                    <IconBase name="filter-outline" size={18} color={Colors.neutral[2]} />
                    <Text style={styles.txtFilter}>Lọc</Text>
                </TouchableOpacity>
            </View>
            <ReactNativeModal animationIn={'slideInRight'} animationOut='slideOutRight' isVisible={openFilter} style={{ margin: 0, backgroundColor: "#fff" }}>
                <View style={{ flex: 1, }}>
                    <Default title="Bộ lọc sản phẩm" leftButton onPressLeft={() => setOpenFilter(false)} leftIcon="close" />
                    <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ padding: 12, }}>
                        <Stack marginBottom={2}>
                            <Text style={styles.txtTitle}>Đơn vị vận chuyển</Text>
                            <Stack style={{ marginHorizontal: -6, flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' }}>
                                {data_delivery.map((item, index) =>
                                    <TouchableOpacity style={styles.btnItem} key={index}>
                                        <Text style={styles.txtItem}>{item.name}</Text>
                                    </TouchableOpacity>
                                )}
                            </Stack>
                        </Stack>
                        <Stack>
                            <Text style={styles.txtTitle}>Khoảng giá</Text>
                            <Stack flexDirection={'row'} style={{ marginHorizontal: -6, marginBottom: 12, }} justifyContent="space-between">
                                <Input width={(DV_WIDTH / 2) - 18} placeholder="Tối thiểu" style={styles.inputPrice} marginX={1.5} />
                                <Input width={(DV_WIDTH / 2) - 18} placeholder="Tối đa" style={styles.inputPrice} marginX={1.5} />
                            </Stack>
                            <Stack flexDirection={'row'} style={{ marginHorizontal: -6 }} justifyContent="space-between">
                                <TouchableOpacity style={styles.btnItemPrice}>
                                    <Text style={styles.txtItem}>Dưới 1 tr</Text>
                                </TouchableOpacity>
                                <TouchableOpacity style={styles.btnItemPrice}>
                                    <Text style={styles.txtItem}>1 tr - 3 tr</Text>
                                </TouchableOpacity>
                                <TouchableOpacity style={styles.btnItemPrice}>
                                    <Text style={styles.txtItem}>Trên 3 tr</Text>
                                </TouchableOpacity>
                            </Stack>
                        </Stack>
                        <Stack>
                            <Text style={styles.txtTitle}>Khuyến mãi</Text>
                            <Stack style={{ marginHorizontal: -6, flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' }}>
                                {data_promo.map((item, index) =>
                                    <TouchableOpacity style={styles.btnItem} key={index}>
                                        <Text style={styles.txtItem}>{item.name}</Text>
                                    </TouchableOpacity>
                                )}
                            </Stack>
                        </Stack>
                        <Stack>
                            <Text style={styles.txtTitle}>Đánh giá</Text>
                            <Stack style={{ marginHorizontal: -6, flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' }}>
                                {data_rating.map((item, index) =>
                                    <TouchableOpacity style={styles.btnItem} key={index}>
                                        <Text style={styles.txtItem}>{item.name}</Text>
                                    </TouchableOpacity>
                                )}
                            </Stack>
                        </Stack>
                    </ScrollView>
                    <Stack position={'absolute'} bottom={0} style={styles.bottom}>
                        <TouchableOpacity style={styles.btnReset}>
                            <Text style={styles.txtReset}>Đặt lại</Text>
                        </TouchableOpacity>
                        <TouchableOpacity style={styles.btnSubmit}>
                            <Text style={styles.txtSubmit}>Hiển thị</Text>
                        </TouchableOpacity>
                    </Stack>

                </View>
            </ReactNativeModal>
        </>
    );
}

const styles = StyleSheet.create({
    container: {
        paddingHorizontal: 12,
        marginBottom: 10,
        // paddingVertical: 8,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    txt: {
        fontFamily: Fonts.family.SFProDisplay,
        color: Colors.neutral[2],
        marginRight: 4,
        marginLeft: 4,
    },
    txtFilter: {
        fontFamily: Fonts.family.SFProDisplay,
        color: Colors.neutral[2],
        marginLeft: 4,
    },

    btnAction: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    txtTitle: {
        fontFamily: Fonts.family.SFProDisplay,
        fontWeight: '500',
        marginBottom: 12,
    },
    btnItem: {
        width: (DV_WIDTH / 2) - 18,
        backgroundColor: Colors.background2[2],
        paddingVertical: 10,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 12,
        marginHorizontal: 6,
        borderRadius: 4,
    },
    btnItemPrice: {
        width: (DV_WIDTH / 3) - 18,
        backgroundColor: Colors.background2[2],
        paddingVertical: 10,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 12,
        marginHorizontal: 6,
        borderRadius: 4,
    },
    txtItem: {
        fontFamily: Fonts.family.SFProDisplay,
        fontSize: Fonts.size.Small
    },
    inputPrice: {
        height: 36,
        justifyContent: 'center',
        alignItems: 'center',
        textAlign: 'center',
        fontFamily: Fonts.family.SFProDisplay,
    },
    bottom: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: 12,
        borderTopWidth: 1,
        borderTopColor: Colors.border.Gray
    },
    btnReset: {
        borderWidth: 1,
        borderColor: Colors.primary[1],
        width: '30%',
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 4,
        height: 40,
    },
    btnSubmit: {
        backgroundColor: Colors.primary[1],
        width: '67%',
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 4,
        height: 40,
    },
    txtReset: {
        fontSize: Fonts.size.Large,
        color: Colors.primary[1],
        fontFamily: Fonts.family.SFProDisplay,
    },
    txtSubmit: {
        fontSize: Fonts.size.Large,
        color: '#fff',
        fontFamily: Fonts.family.SFProDisplay,
    }
})