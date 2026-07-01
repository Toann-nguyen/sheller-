import { Colors, Fonts, Images } from "app-assets";
import { currencyFormat, DV_WIDTH } from "app-common";
import { CURRENCY_MONEY } from "core-assets";
import { ISaleOrderItem } from "core-server";
import { observer } from "mobx-react";
import { Row, Stack } from "native-base";
import * as React from 'react';
import { Image, StyleSheet, Text, View } from "react-native";
import { Hr, ImageView } from "../common";

interface IProps {
    item: ISaleOrderItem;
}
export const ItemProductInDetailOrder = observer(({ item }: IProps) => {

    let total_amount: number = item.quantity!.map(x => x.qty_ordered! * x.real_price!).reduce((partialSum, a) => partialSum + a, 0);
    let totalTax = item.taxes?.map(x => (x.rate || 0) * total_amount / 100).reduce((partialSum, a) => partialSum + a, 0);
    let totalProducts = item.quantity?.map(x => x.qty_ordered!).reduce((partialSum, a) => partialSum + a, 0);
    
    return (
        <View style={{
            borderWidth: 1,
            borderRadius: 4,
            margin: 12,
            marginTop: 0,
            borderColor: Colors.neutral[3]
        }}>
            <Stack style={{
                flexDirection: 'row', alignItems: 'flex-start', marginHorizontal: 12, paddingVertical: 12,
            }}>
                <Stack flexDirection={'row'} alignItems="center">
                    {item.image_ids && item.image_ids?.length > 0 ?
                        <ImageView id={item.image_ids[0]} style={{ width: 80, height: 80 }} />
                        :
                        <Image source={Images.iconStore} style={{ width: 80, height: 80 }} />
                    }
                </Stack>
                <Stack marginLeft={4} space={1} flex={1}>
                    <Text numberOfLines={2} style={styles.txtName}>{item.name}</Text>
                    <Text style={styles.txtSub1}>SKU: {item.sku}</Text>
                    <Stack flex={1} flexDirection={'row'} justifyContent="space-between" alignItems={"center"}>
                        <View />
                        {item.quantity?.map((qty, i) =>
                            <Row key={i} alignItems={"center"} space={2}>
                                <Text style={styles.txtSub1}>{qty?.counting_unit_name}</Text>
                                <Text style={{ fontSize: 12, color: Colors.neutral[2] }}>x{qty.qty_ordered}</Text>
                                <Text style={styles.txtPrice}>{currencyFormat(Number(qty?.real_price))} {CURRENCY_MONEY.VND}</Text>
                            </Row>
                        )}

                    </Stack>
                </Stack>

            </Stack>
            <View style={{ overflow: 'hidden' }}>
                <View style={{ borderStyle: 'dashed', borderWidth: 2, borderColor: Colors.background2[3], margin: -2, marginBottom: 0, marginHorizontal: 12, }} />
            </View>
            <Stack marginX={3} space={2} paddingY={3}>
                <Stack flexDirection={'row'} justifyContent="space-between" alignItems={"center"}>
                    <Text style={styles.txtSub}>Sản phẩm ({totalProducts})</Text>
                    <Text style={styles.txtSub}>{currencyFormat(0)} {CURRENCY_MONEY.VND}</Text>
                </Stack>
                <Stack flexDirection={'row'} justifyContent="space-between" alignItems={"center"}>
                    <Text style={styles.txtSub}>Thuế</Text>
                    <Text style={styles.txtSub}>{currencyFormat(Math.round(totalTax || 0))} {CURRENCY_MONEY.VND}</Text>
                </Stack>
                <Stack flex={1} flexDirection={'row'} justifyContent="space-between" alignItems={"center"}>
                    <Text style={styles.txtSub}>Chiết khấu</Text>
                    <Text style={styles.txtSub}>{currencyFormat(item.discount)} {CURRENCY_MONEY.VND}</Text>
                </Stack>
                {/* <Stack flexDirection={'row'} justifyContent="space-between">
                    <Text style={styles.txtSub}>Khuyến mãi</Text>
                    <TouchableOpacity onPress={() => { setShowModal(true) }}>
                        <Text style={styles.txtSub}>Chọn khuyến mãi</Text>
                    </TouchableOpacity>
                </Stack> */}
            </Stack>
            <Hr style={{ marginHorizontal: 12 }} />
            <Stack paddingX={3} marginY={3}>
                <Stack flexDirection={'row'} justifyContent="space-between">
                    <Text style={[styles.txtName, { fontSize: 14, fontWeight: '400' }]}>Tổng tiền ({totalProducts} sản phẩm)</Text>
                    <Text style={styles.txtPrice2}>{currencyFormat(total_amount)} {CURRENCY_MONEY.VND}</Text>
                </Stack>
            </Stack>

        </View>
    );
})


const styles = StyleSheet.create({
    container: {
    },
    txtName: {
        fontFamily: Fonts.family.SFProDisplay,
        fontWeight: '500',
    },
    txtSub: {
        fontFamily: Fonts.family.SFProDisplay,
        // fontSize: Fonts.size.Small,
        color: Colors.neutral[2]
    },
    txtSub1: {
        fontFamily: Fonts.family.SFProDisplay,
        fontSize: Fonts.size.Small,
        color: Colors.neutral[2]
    },
    txtPrice: {
        fontFamily: Fonts.family.SFProDisplay,
        fontWeight: '500',
        color: Colors.semantic[1]
    },
    txtPrice2: {
        fontFamily: Fonts.family.SFProDisplay,
        fontWeight: '500',
        color: Colors.semantic[1],
        fontSize: 16
    },
    txtDelete: {
        color: Colors.semantic[5],
        fontFamily: Fonts.family.SFProDisplay,
    },
    input: {
        textAlign: 'right',
        // fontSize: 12,
        fontFamily: Fonts.family.SFProDisplay,
        // backgroundColor: 'red',
        marginRight: -12,
    },
    viewInput: {
        flexDirection: 'row',
        padding: 12,
    },
    inputPromo: {
        fontSize: Fonts.size.Small,
        fontFamily: Fonts.family.SFProDisplay,
    },
    btnApply: {
        height: 32,
        width: (DV_WIDTH - 36) / 6,
        alignItems: 'center',
        justifyContent: 'center',
        marginLeft: 12,
        borderRadius: 4,
    },
    txtApply: {
        fontSize: Fonts.size.Small,
        fontFamily: Fonts.family.SFProDisplay,
        color: '#fff'
    },
    item: {
        alignItems: 'center',
        flexDirection: 'row',
        borderRadius: 4,
        borderWidth: 1,
        borderColor: Colors.background2[3],
        paddingRight: 12,
    },
    viewItemLeft: {
        backgroundColor: Colors.primary[1],
        width: 60,
        height: 60,
        justifyContent: 'center',
        alignItems: 'center',
        margin: 12,
    },
    txtTitle: {
        fontWeight: '500',
        fontFamily: Fonts.family.SFProDisplay,
    },
})