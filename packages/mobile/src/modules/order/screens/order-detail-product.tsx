import { Colors } from "app-assets";
import { currencyFormat } from "app-common";
import { Default, Hr, IconBase } from "app-component";
import { useStores } from "app-store";
import { CURRENCY_MONEY } from "core-assets";
import { ContactModel } from "core-model";
import { BagSchemaModel } from "core-realm";
import { cacheService } from "core-service";
import { useCoreStores } from "core-store";
import { observer } from "mobx-react";
import { Stack } from "native-base";
import * as React from 'react';
import { ScrollView, Text, View } from "react-native";
import { ItemProductInConfirm } from "../../../components/item-list/item-in-confirm-order";
import styles from './styles/order-detail-product';
interface IProps {

    route: any;
    navigation: any;
}
export const OrderDetailProducts = observer(({ route, navigation }: IProps) => {
    let contact: ContactModel = route.params?.contact;
    let customer: ContactModel = route.params?.customer;
    let data: BagSchemaModel[] = route.params.data
    const { orderStore } = useStores();
    const { userStore } = useCoreStores();

    let valueType = cacheService.listCustomerTypes.find(x => x.id === userStore.users_price_settings.get((contact?.id || customer?.id)!))
    const total_price = data.map(x => (Number(x.config?.qty) * Number(x.config?.price))).reduce((partialSum, a) => partialSum + a, 0);
    const total_amount = data.map(x => (Number(x.config?.qty) * Number(x.config?.price) - Number(x.config?.discount || 0))).reduce((partialSum, a) => partialSum + a, 0);
    const total_discount = data.map(x => (Number(x.config?.discount || 0))).reduce((partialSum, a) => partialSum + a, 0) + (orderStore?.discount ? Number(orderStore?.discount) : 0);
    let totalTax = data.map(item => (item.config!.taxes!.map(x => x.rate * item.config?.price! / 100).reduce((partialSum, a) => partialSum + a, 0) * item.config?.qty!)).reduce((partialSum, a) => partialSum + a, 0)
    const total_payment_price = total_amount - (orderStore?.discount ? orderStore?.discount : 0) + totalTax;

    return (
        <View style={styles.container}>
            <Default leftButton title="Chi tiết" />
            <View style={styles.header}>
                <IconBase name="product" size={16} color={Colors.primary[1]} />
                <Text style={styles.txtMenu}>Sản phẩm ({data.length})</Text>
                <Text>|</Text>
                <Text style={styles.txtMenu}>{valueType?.name}</Text>
            </View>
            <ScrollView contentContainerStyle={{ paddingBottom: 70 }} showsVerticalScrollIndicator={false}>
                {data.map((item, index) =>
                    <ItemProductInConfirm item={item} key={index} is_view />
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
                <Hr />
                <Stack padding={3} space={2}>
                    <Stack flexDirection={"row"} justifyContent="space-between" alignItems={"center"}>
                        <Text style={styles.txtSubPrice}>Tổng tiền hàng</Text>
                        <Text style={styles.txtSubPrice1}>{currencyFormat(total_price)} {CURRENCY_MONEY.VND}</Text>
                    </Stack>
                    <Stack flexDirection={"row"} justifyContent="space-between" alignItems={"center"}>
                        <Text style={styles.txtSubPrice}>Thuế & phí</Text>
                        <Text style={styles.txtSubPrice1}>{currencyFormat(totalTax)} {CURRENCY_MONEY.VND}</Text>
                    </Stack>
                    {/* <Stack flexDirection={"row"} justifyContent="space-between" alignItems={"center"}>
                        <Text style={styles.txtSubPrice}>Khuyến mãi & giảm giá</Text>
                        <Text style={styles.txtSubPrice}>-{currencyFormat(0)} {CURRENCY_MONEY.VND}</Text>
                    </Stack> */}
                    <Stack flexDirection={"row"} justifyContent="space-between" alignItems={"center"}>
                        <Text style={styles.txtSubPrice}>Tổng chiết khấu</Text>
                        <Text style={styles.txtSubPrice1}>{total_discount > 0 ? `-${currencyFormat(total_discount)}` : 0} {CURRENCY_MONEY.VND}</Text>
                    </Stack>
                    <Hr />
                    <Stack flexDirection={"row"} justifyContent="space-between" alignItems={"center"}>
                        <Text style={styles.txtPrice}>Tổng thanh toán</Text>
                        <Text style={styles.txtPriceNumber}>{currencyFormat(total_payment_price)} {CURRENCY_MONEY.VND}</Text>
                    </Stack>
                </Stack>
            </ScrollView>
        </View>
    );
})