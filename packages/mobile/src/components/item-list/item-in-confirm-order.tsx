import { Colors, Fonts, Images, fontStyles } from "app-assets";
import { DV_HEIGHT, DV_WIDTH, currencyFormat, currencyFormatToInt } from "app-common";
import { CURRENCY_MONEY } from "core-assets";
import { currencyFormatRound } from "core-common";
import { ProductOrderModel } from "core-model";
import { observer } from "mobx-react";
import { Icon, Input, Row, ScrollView, Stack, Text } from "native-base";
import * as React from 'react';
import { Image, StyleSheet, TouchableOpacity, View } from "react-native";
import ReactNativeModal from "react-native-modal";
import { Hr } from "../common";
import { ImageView } from "../common/ImageView";

interface IProps {
    item: ProductOrderModel;
    caculatorDiscount?: () => void;
    is_view?: boolean;
}
export const ItemProductInConfirm = observer(({ is_view, item, caculatorDiscount }: IProps) => {
    const [showModal, setShowModal] = React.useState(false)

    // let product = item.product;

    let typeString = "";
    if (item.product?.children && item.product?.children.length > 0) {
        item.config?.configurable_attribute?.forEach((obj, index) => {
            typeString += item.product?.configurable_attributes![index].values![obj];
            if (index !== item.config!.configurable_attribute!.length - 1) {
                typeString += ", ";
            }
        });
    }

    let totalPrice = 0;
    let totalQuantity = 0;

    item.config?.quantity?.forEach((temp) => {
        totalPrice += temp.price! * temp.quantity!;
        totalQuantity += temp.quantity!;
    })
    let totalTax = item.product!.taxes!.map(x => Number(x.rate!) * Number(totalPrice) / 100).reduce((partialSum, a) => partialSum + a, 0);


    const onChangeDiscount = (value) => {
        let newValue = value.length === 0 ? 0 : value;
        let lastPrice = totalPrice;
        if (currencyFormatToInt(newValue) > Number(lastPrice) + totalTax) {
            item.config!.discount = lastPrice + totalTax;
        } else
            item.config!.discount = currencyFormatToInt(newValue)
        caculatorDiscount && caculatorDiscount()
    }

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

                    {item.config?.image_ids && item.config?.image_ids?.length > 0 ?
                        <ImageView id={item.config?.image_ids[0]} style={{ width: 60, height: 60, resizeMode: 'cover', borderRadius: 4 }} />
                        :
                        <Image source={{ uri: Images.logo }} style={{ width: 60, height: 60, resizeMode: 'cover', borderRadius: 4 }} />
                    }
                </Stack>
                <Stack marginLeft={4} space={1} flex={1}>
                    <Text numberOfLines={2} style={fontStyles.title}>{item.product?.name}</Text>
                    <Stack flex={1}>
                        <Stack>
                            <Text style={styles.txtSub1}>SKU: {item.config?.sku}</Text>
                            <Text style={styles.txtSub1}>{typeString}</Text>
                        </Stack>
                        <Stack>
                            {item.config?.quantity?.map((obj, i) =>
                                <View key={i}>
                                    <Row justifyContent={"space-between"}>
                                        <Text style={{ fontSize: 12, color: Colors.neutral[2] }}>{obj.quantity} {obj.counting_unit_name}</Text>
                                        <Text style={{ fontSize: 12, color: Colors.neutral[2] }}>x</Text>
                                        <Text style={{ fontSize: 12, color: Colors.neutral[2] }}>{currencyFormat(obj.price)} {CURRENCY_MONEY.VND}</Text>
                                        <Text style={{ fontSize: 12, color: Colors.neutral[2] }}>=</Text>
                                        <Text style={{ fontSize: 12, color: Colors.neutral[2] }}>{currencyFormat(obj.price! * obj.quantity!)} {CURRENCY_MONEY.VND}</Text>
                                    </Row>
                                </View>
                            )}
                        </Stack>
                    </Stack>
                </Stack>
            </Stack>
            <View style={{ overflow: 'hidden' }}>
                <View style={{ borderStyle: 'dashed', borderWidth: 2, borderColor: Colors.background2[3], margin: -2, marginBottom: 0, marginHorizontal: 12, }} />
            </View>
            <Stack marginX={3} space={2} paddingY={3}>
                <Stack flexDirection={'row'} justifyContent="space-between" alignItems={"center"}>
                    <Text style={styles.txtSub}>Sản phẩm ({totalQuantity})</Text>
                    <Text style={styles.txtSub}>{currencyFormat(totalPrice)} {CURRENCY_MONEY.VND}</Text>
                </Stack>
                {item.config?.taxes?.map((tax, i) =>
                    <Stack flexDirection={'row'} justifyContent="space-between" alignItems={"center"}>
                        <Text style={styles.txtSub}>{tax.name}</Text>
                        <Text style={styles.txtSub}>{currencyFormat((tax.rate || 0) * totalPrice / 100)} {CURRENCY_MONEY.VND}</Text>
                    </Stack>
                )}

                {item.product?.taxes?.map((tax, index) =>
                    <Stack flexDirection={'row'} justifyContent="space-between" alignItems={"center"}>
                        <Text style={styles.txtSub}>{tax.name}</Text>
                        <Text style={styles.txtSub}>{currencyFormatRound(tax.rate! * totalPrice / 100)} {CURRENCY_MONEY.VND}</Text>
                    </Stack>
                )}

                <View style={{ flexDirection: 'row', alignItems: 'center', width: '100%' }}>
                    <Text style={[styles.txtSub, { flex: 1 }]}>Chiết khấu</Text>
                    {is_view ?
                        <Text style={styles.txtSub}>{currencyFormat(item.config?.discount || 0)} {CURRENCY_MONEY.VND}</Text>
                        :
                        <View style={{ flex: 1, flexDirection: 'row', alignItems: 'center' }}>
                            <Input
                                flex={1}
                                placeholderTextColor={Colors.neutral[5]}
                                style={styles.input}
                                variant={'unstyled'}
                                placeholder="Nhập tiền chiết khấu"
                                underlineColorAndroid="transparent"
                                keyboardType="number-pad"
                                onChangeText={onChangeDiscount}
                                value={item.config?.discount && !isNaN(item.config?.discount) && String(item.config?.discount) !== "0" ?
                                    currencyFormat(item.config?.discount) : ""}
                            />
                            {item.config?.discount.toString() !== "0" &&
                                <Text style={styles.txtSub}>{CURRENCY_MONEY.VND}</Text>
                            }
                        </View>

                    }
                </View>
            </Stack>
            <Hr style={{ marginHorizontal: 12 }} />
            <Stack paddingX={3} marginY={3}>
                <Stack flexDirection={'row'} justifyContent="space-between">
                    <Text style={[styles.txtName, { fontSize: 14, fontWeight: '400' }]}>Tổng ({totalQuantity} sản phẩm)</Text>
                    <Text style={fontStyles.titleLarge}>{currencyFormatRound(totalPrice + totalTax - Number(item.config?.discount || 0))} {CURRENCY_MONEY.VND}</Text>
                </Stack>
            </Stack>
            <ReactNativeModal isVisible={showModal} style={{ margin: 0, justifyContent: 'flex-end', }}
                onBackdropPress={() => setShowModal(false)}
                onBackButtonPress={() => setShowModal(false)}
            >
                <View style={{ backgroundColor: '#fff', height: DV_HEIGHT * 0.6 }}>
                    <View style={{ alignItems: 'center', flexDirection: 'row', justifyContent: 'space-between', padding: 12 }}>
                        <TouchableOpacity onPress={() => { setShowModal(false) }} style={{ width: 50 }}>
                            <Icon name="close" size={20} />
                        </TouchableOpacity>
                        <Text style={styles.txtTitle}>Voucher</Text>
                        <View style={{ width: 50 }} />
                    </View>
                    <Stack style={{
                        flexDirection: 'row', alignItems: 'flex-start', marginHorizontal: 12, paddingVertical: 12,
                    }}>
                        {item.config?.image_ids && item.config?.image_ids?.length > 0 ?
                            <ImageView id={item.config?.image_ids[0]} style={{ width: 40, height: 40, resizeMode: 'cover', borderRadius: 4 }} />
                            :
                            <Image source={{ uri: Images.logo }} style={{ width: 40, height: 40, resizeMode: 'cover', borderRadius: 4 }} />
                        }
                        <Stack marginLeft={4} space={1} flex={1}>
                            <Text numberOfLines={1} style={styles.txtName}>{item.product?.name}</Text>
                            <Text style={styles.txtSub}>SKU: {item.config?.sku}</Text>
                            <Stack>
                                {item.config?.quantity?.map((obj, i) =>
                                    <View key={i}>
                                        <Row justifyContent={"space-between"}>
                                            <Text style={{ fontSize: 12, color: Colors.neutral[2] }}>{obj.quantity} {obj.counting_unit_name}</Text>
                                            <Text style={{ fontSize: 12, color: Colors.neutral[2] }}>x</Text>
                                            <Text style={{ fontSize: 12, color: Colors.neutral[2] }}>{currencyFormat(obj.price)} {CURRENCY_MONEY.VND}</Text>
                                            <Text style={{ fontSize: 12, color: Colors.neutral[2] }}>=</Text>
                                            <Text style={{ fontSize: 12, color: Colors.neutral[2] }}>{currencyFormat(obj.price! * obj.quantity!)} {CURRENCY_MONEY.VND}</Text>
                                        </Row>
                                    </View>
                                )}
                            </Stack>
                        </Stack>
                    </Stack>
                    <Stack style={styles.viewInput}>
                        <Input style={styles.inputPromo} width={(DV_WIDTH - 36) * 5 / 6} onChangeText={(value) => { }}
                            placeholder="Nhập mã khuyến mãi" placeholderTextColor={Colors.neutral[2]}
                        />
                        <TouchableOpacity style={[styles.btnApply, { backgroundColor: false ? Colors.primary[1] : Colors.neutral[3] }]}>
                            <Text style={styles.txtApply}>Áp dụng</Text >
                        </TouchableOpacity>
                    </Stack>
                    <ScrollView showsVerticalScrollIndicator={false}>
                        <Stack space={3} padding={3}>
                            {[1, 2, 3, 4, 5, 6].map((item, index) =>
                                <Stack style={styles.item}>
                                    <View style={styles.viewItemLeft}>
                                        <Text style={styles.txtApply}>ORes</Text>
                                    </View>
                                    <View style={{ borderWidth: 1, height: '100%', borderStyle: 'dashed', borderColor: Colors.background2[3] }} />
                                    <Stack justifyContent={"space-between"} margin={3} flex={1}>
                                        <View>
                                            <Text style={styles.txtTitle}>Mã ABC1 - Giảm 100k</Text>
                                            <Text style={styles.txtSub}>Cho đơn từ 1tr</Text>
                                        </View>
                                        <Text style={styles.txtSub}>HSD: 30/10/2022</Text>
                                    </Stack>
                                    <Icon name="ellipse-outline" size={20} color={Colors.neutral[2]} />
                                </Stack>
                            )}
                        </Stack>
                    </ScrollView>
                </View>

            </ReactNativeModal>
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
        // color: Colors.semantic[1]
    },
    txtPrice2: {
        fontFamily: Fonts.family.SFProDisplay,
        fontWeight: '500',
        // color: Colors.semantic[1],
        fontSize: 16
    },
    txtDelete: {
        color: Colors.semantic[5],
        fontFamily: Fonts.family.SFProDisplay,
    },
    input: {
        textAlign: 'right',
        paddingHorizontal: 0,
        // fontSize: 12,
        fontFamily: Fonts.family.SFProDisplay,
        // backgroundColor: 'red',
        // marginRight: -12,
        borderBottomWidth: 1,
        borderBottomColor: Colors.border.Gray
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