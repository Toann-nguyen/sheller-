import { Colors, Fonts, fontStyles } from "app-assets";
import { currencyFormat } from "app-common";
import { CURRENCY_MONEY } from "core-assets";
import { ContactModel } from "core-model";
import { IProduct } from "core-server";
import { observer } from "mobx-react";
import { Stack } from "native-base";
import * as React from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useCoreStores } from "../../../../core/src/stores/useCoreStores";

interface IProps {
    item: IProduct;
    onNavigate: () => void;
    contact?: ContactModel;
    navigation?: any;
}
export const ItemProductAddFavouries = observer(({ item, onNavigate, contact, navigation }: IProps) => {
    const { userStore } = useCoreStores();
    let priceTarget = 0
    if (contact?.id && userStore.users_price_settings.has(contact.id!) && item?.price_settings && item?.price_settings?.length > 0 && item?.price_settings?.filter(x => x.customer_group_id === userStore.users_price_settings.get(contact.id!)).length > 0)
        priceTarget = userStore.users_price_settings.get(contact.id!)!
    let maxPrice = item?.price_settings && item.price_settings.length > 0 ? item?.price_settings?.filter(x => x.customer_group_id === priceTarget).reduce(function (prev, curr) {
        return prev.price! > curr.price! ? prev : curr;
    }) : {
        price: 0,
    };
    let minPrice = item?.price_settings && item.price_settings.length > 0 ? item?.price_settings?.filter(x => x.customer_group_id === priceTarget).reduce(function (prev, curr) {
        return prev.price! < curr.price! ? prev : curr;
    }) : {
        price: 0,
    };

    return (
        <>
            <TouchableOpacity onPress={onNavigate} style={styles.container}>
                <View>
                    <Image style={styles.image}
                        source={{ uri: item.logo }} />
                </View>

                <View style={styles.viewContent}>
                    <Stack>
                        <Text style={fontStyles.title}>{item.name}</Text>
                        <Text style={styles.txt}>SKU: {item.sku}</Text>
                    </Stack>
                    <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: "flex-end", width: '100%' }}>
                        <View>
                            {item?.price_settings && item?.price_settings.filter(x => x.customer_group_id === priceTarget)?.length > 1 ?
                                <Stack flexDirection={"row"} alignItems="center">
                                    <Text style={styles.txtPrice}>{currencyFormat(minPrice?.price)} {CURRENCY_MONEY.VND}</Text>
                                    <Text style={styles.txtPrice}> - </Text>
                                    <Text style={styles.txtPrice}>{currencyFormat(maxPrice?.price)} {CURRENCY_MONEY.VND}</Text>
                                </Stack>
                                :
                                <Text style={styles.txtPrice}>{currencyFormat(maxPrice?.price)} {CURRENCY_MONEY.VND}</Text>
                            }
                            {/* <Text style={styles.txtPriceSale}>{currencyFormat(item.price_settings.find(x => x.customer_group_id === 0)?.price || 0)} {CURRENCY_MONEY.VND}</Text> */}
                        </View>
                    </View>
                </View>
            </TouchableOpacity>
        </>
    );
})


const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        // alignItems: 'center',
        marginBottom: 16,
        // paddingVertical: 8,
        paddingHorizontal: 12,
    },
    viewContent: {
        flexDirection: 'column',
        marginLeft: 12,
        flex: 1,
        justifyContent: 'space-between',
        alignItems: 'flex-start',

    },
    image: {
        width: 98,
        height: 98,
        resizeMode: 'cover',
        borderRadius: 4
    },
    viewAction: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
    },
    txtTitle: {
        fontWeight: '600',
        fontFamily: Fonts.family.SFProDisplay,
        color: Colors.neutral[1],
    },
    txt: {
        fontFamily: Fonts.family.SFProDisplay,
        fontSize: 12,
        color: Colors.neutral[2],
        marginTop: 2,
        lineHeight: 16,
    },
    txtPrice: {
        fontFamily: Fonts.family.SFProDisplay,
        fontSize: 14,
        color: Colors.semantic[1],
        lineHeight: 20,
        fontWeight: '600'
    },
    txtPriceSale: {
        textDecorationLine: 'line-through',
        fontFamily: Fonts.family.SFProDisplay,
        fontSize: 12,
        color: Colors.neutral[2]
    }
})