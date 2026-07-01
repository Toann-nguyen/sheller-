import { Colors, Fonts, fontStyles } from "app-assets";
import { currencyFormat } from "app-common";
import { CURRENCY_MONEY } from 'core-assets';
import { observer } from "mobx-react";
import moment from "moment";
import { Stack } from "native-base";
import * as React from 'react';
import { LayoutAnimation, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import Icon from "react-native-vector-icons/Ionicons";
import { Hr, IconBase } from "../common";
interface IProps {
    item: any;
    onNavigate?: () => void;
    is_select?: boolean;
    is_not_opacity?: boolean;
}
export const ItemInComePayment = observer(({ is_select, is_not_opacity, item, onNavigate }: IProps) => {
    const [showMore, setShowMore] = React.useState(false);
    return (
        <Stack borderBottomWidth={1}
            borderBottomColor={Colors.neutral[5]}
            backgroundColor={item.amount < 0 ? Colors.background2[1] : "#fff"}
            opacity={(is_select || is_not_opacity || moment(item.payment_date).format('DDMMYYYY') === moment().format('DDMMYYYY')) ? 1 : 0.5}

        >
            <TouchableOpacity onPress={() => {
                if (onNavigate) {
                    onNavigate()
                    return;
                }
                LayoutAnimation.easeInEaseOut();
                setShowMore(!showMore)
            }}
            >

                <Stack paddingX={3} paddingY={2}
                    flexDirection="row"
                    flex={1}
                    alignItems="center"
                >
                    <TouchableOpacity onPress={() => { item.isSelect = !item?.isSelect }}
                        style={{ marginRight: 8 }}
                        hitSlop={{ top: 20, left: 20, right: 100, bottom: 20 }}
                    >
                        <Icon name={item?.isSelect ? 'checkbox' : "ios-square-outline"} size={14} color={item?.isSelect ? Colors.primary[1] : Colors.neutral[2]} />
                    </TouchableOpacity>
                    <Stack alignItems="center" justifyContent={'center'} marginRight={3}>
                        <IconBase name="bill-outline" size={24} />
                        <Text style={fontStyles.sub}>{moment(item.payment_date_by_acc || item.payment_date).format('DD/MM/YYYY')}</Text>
                        {moment(item.payment_date_by_acc || item.payment_date).format('DD/MM/YYYY') === moment().format('DD/MM/YYYY') &&
                            <Text style={fontStyles.sub}>(Hôm nay)</Text>
                        }

                    </Stack>
                    <Stack flex={1}>
                        <Stack flexDirection={"row"} justifyContent="space-between" alignItems={"center"}>
                            <View>
                                <Text style={fontStyles.title2}>{item.code}</Text>
                                <Text style={styles.txtSuccess}>{item.status === 2 ? item.confirmation_status_title : item.status_title}</Text>
                            </View>
                            <Text style={fontStyles.titleLarge}>{currencyFormat(Number(item.amount))} {CURRENCY_MONEY.VND}</Text>
                        </Stack>
                        <Text style={fontStyles.subBase}>{item.title}</Text>
                    </Stack>
                </Stack>
            </TouchableOpacity>
            {showMore &&
                <Stack paddingX={3} paddingY={2} space={2}
                    borderTopWidth={1}
                    backgroundColor="#fff"
                    borderTopColor={Colors.neutral[5]}>
                    <Stack>
                        <Text style={fontStyles.title}>Chi tiết phiếu thu</Text>
                    </Stack>
                    <Stack space={1.5}>
                        <Stack flexDirection="row" justifyContent={"space-between"}>
                            <Text style={fontStyles.subBase}>Nội dung</Text>
                            <Text style={fontStyles.subBase}>Số tiền (VNĐ)</Text>
                        </Stack>
                        {/* {item.detail.map((obj, i) =>
                            <Stack key={i} flexDirection="row" justifyContent={"space-between"} alignItems="flex-start">
                                <Text numberOfLines={2} style={[fontStyles.subBase, { maxWidth: "60%" }]}>{i + 1}. {obj.title}</Text>
                                <Text style={fontStyles.subBase}>{currencyFormat(Number(obj.amount))}</Text>
                            </Stack>
                        )} */}
                    </Stack>
                    <Stack flexDirection="row" justifyContent={"space-between"}>
                        <Text></Text>
                        <View style={{ borderTopWidth: 1, borderColor: Colors.neutral[2], paddingVertical: 8 }}>
                            <Text style={fontStyles.title}>Tổng: {currencyFormat(Number(item.amount))}</Text>
                        </View>
                    </Stack>
                    <Hr />
                    {/* <Stack space={2}>
                        <Stack>
                            <Text style={fontStyles.title}>Thông tin hóa đơn</Text>
                        </Stack>
                        <Text style={fontStyles.txtNormal}>TODO: có lấy hóa đơn/không lấy hóa đơn</Text>
                        <Text style={fontStyles.txtNormal}>Hoá đơn: TODO: số hóa đơn VAT - ngày xuất {moment(item.payment_date).format('DD/MM/YYYY')}</Text>
                    </Stack> */}
                    {/* <Text style={fontStyles.subBase}>Hoá đơn: {item.code} - {moment(item.payment_date).format('DD/MM/YYYY')}</Text> */}
                </Stack>
            }
        </Stack>
    );
})


const styles = StyleSheet.create({
    txtSuccess: {
        fontFamily: Fonts.family.SFProDisplay,
        color: Colors.primary[1],
        fontSize: 12,
        fontWeight: '500'
    }
})