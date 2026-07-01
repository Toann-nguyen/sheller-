import { Colors, fontStyles } from "app-assets";
import { currencyFormat, currencyFormatToInt } from "app-common";
import { Hr, IconBase } from "app-component";
import { useStores } from "app-store";
import { CURRENCY_MONEY } from "core-assets";
import { ContactModel, CustomerModel, ProductOrderModel } from "core-model";
import { useCoreStores } from "core-store";
import { observer } from "mobx-react";
import { Input, Stack } from "native-base";
import * as React from 'react';
import { ScrollView, Text, View } from "react-native";
import Icon from 'react-native-vector-icons/Ionicons';
import { ItemProductInConfirm } from "../../../components/item-list/item-in-confirm-order";
import styles from "./styles/confirm-products-step";
interface IProps {
    data: ProductOrderModel[];
    contact: ContactModel;
    customer: CustomerModel;
    navigation: any;
}
export const ConfirmProductsStep = observer(({ data, contact, customer, navigation }: IProps) => {
    const { orderStore } = useStores();
    const { userStore, cacheStore } = useCoreStores()
    let valueType = cacheStore.listCustomerTypes.find(x => x.id === userStore.users_price_settings.get((contact?.id || customer?.id)!))
    const caculatorDiscount = () => {
        if (orderStore.total_discount > Number(orderStore.total_amount))
            orderStore.discount = 0;
    }

    const onChangeDiscount = (value) => {
        let newValue = value.length === 0 ? 0 : value;
        if (currencyFormatToInt(newValue) > Number(orderStore.total_amount) + Number(orderStore.totalTax)) {
            orderStore.discount = orderStore.total_amount + orderStore.totalTax;
        } else {
            orderStore.discount = currencyFormatToInt(newValue)
        }
    }

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Icon name="person" color={Colors.primary[1]} size={16} style={{ marginRight: 8 }} />
                <Text style={fontStyles.titleLarge}>Thông tin khách hàng</Text>
            </View>
            {contact &&
                <Stack paddingX={3} paddingBottom={3} marginTop={1}>
                    <Text style={fontStyles.title}>{contact.firstname} - {contact.level?.short_name}</Text>
                </Stack>
            }
            {customer &&
                <Stack paddingX={3} paddingBottom={3} marginTop={1}>
                    <Text style={fontStyles.title}>{customer.name}</Text>
                </Stack>
            }

            <View style={styles.header}>
                <IconBase name="product" size={16} color={Colors.primary[1]} />
                <Text style={[fontStyles.titleLarge, { marginLeft: 8 }]}>Sản phẩm ({data.length})</Text>
                {valueType &&
                    <>
                        <Text style={{ marginHorizontal: 8 }}>|</Text>
                        <Text style={fontStyles.titleLarge}>{valueType?.name}</Text>
                    </>
                }
            </View>
            <ScrollView contentContainerStyle={{ paddingBottom: 100 }} showsVerticalScrollIndicator={false}>
                {data?.map((item, index) =>
                    <ItemProductInConfirm item={item} key={index} caculatorDiscount={caculatorDiscount} />
                )}
                {/* <View style={styles.viewPromo}>
                    <Text style={styles.txtPromo}>
                        Khuyến mãi của ORes
                    </Text>
                    <TouchableOpacity style={{ flexDirection: 'row', alignItems: 'center' }}
                        onPress={() => navigation.navigate('PromoScreen')}
                    >
                        <Text style={styles.txtPromo2}>
                            Chọn hoặc nhập mã
                        </Text>
                        <Icon name="chevron-forward-outline" size={20} style={styles.iconPromo} />
                    </TouchableOpacity>
                </View> */}
                {/* <Hr style={{ height: 8, backgroundColor: Colors.background2[1] }} /> */}
                <Hr style={{ marginTop: 12 }} />
                <Stack flex={1} padding={3} flexDirection={'row'} justifyContent="space-between" alignItems={"center"}>
                    <Text style={styles.txtSubTitle}>Chiết khấu đơn hàng</Text>
                    <Input
                        flex={1}
                        placeholderTextColor={Colors.neutral[5]}
                        style={styles.inputDiscount}
                        variant={'unstyled'}
                        placeholder="Nhập tiền chiết khấu"
                        underlineColorAndroid="transparent"
                        keyboardType="number-pad"
                        onChangeText={onChangeDiscount}
                        value={orderStore.discount && !isNaN(orderStore?.discount) && String(orderStore?.discount) !== "0" ?
                            currencyFormat(orderStore?.discount) : ""}
                    >
                    </Input>
                </Stack>
                <Hr />
                <Stack padding={3} space={2} marginTop={4}>
                    <Text style={fontStyles.titleLarge}>Chi tiết</Text>
                    <Stack flexDirection={"row"} justifyContent="space-between" alignItems={"center"}>
                        <Text style={styles.txtSubPrice}>Tổng tiền hàng</Text>
                        <Text style={styles.txtSubPrice1}>{currencyFormat(orderStore.total_price)} {CURRENCY_MONEY.VND}</Text>
                    </Stack>
                    <Stack flexDirection={"row"} justifyContent="space-between" alignItems={"center"}>
                        <Text style={styles.txtSubPrice}>Thuế & phí</Text>
                        <Text style={styles.txtSubPrice1}>{currencyFormat(orderStore?.totalTax)} {CURRENCY_MONEY.VND}</Text>
                    </Stack>
                    {/* <Stack flexDirection={"row"} justifyContent="space-between" alignItems={"center"}>
                        <Text style={styles.txtSubPrice}>Khuyến mãi & giảm giá</Text>
                        <Text style={styles.txtSubPrice1}>-{currencyFormat(0)} {CURRENCY_MONEY.VND}</Text>
                    </Stack> */}
                    <Stack flexDirection={"row"} justifyContent="space-between" alignItems={"center"}>
                        <Text style={styles.txtSubPrice}>Chiết khấu</Text>
                        <Text style={styles.txtSubPrice1}>{currencyFormat(orderStore?.total_discount)} {CURRENCY_MONEY.VND}</Text>
                    </Stack>
                    <Hr />
                    <Stack flexDirection={"row"} justifyContent="space-between" alignItems={"center"}>
                        <Text style={fontStyles.titleLarge}>Tổng</Text>
                        <Text style={fontStyles.txtPriceXL}>{currencyFormat(orderStore.total_payment_price)} {CURRENCY_MONEY.VND}</Text>
                    </Stack>
                </Stack>
            </ScrollView>
        </View>
    );
})