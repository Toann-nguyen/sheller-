import { Colors, Fonts, fontStyles } from "app-assets";
import { currencyFormat, tronLog } from "app-common";
import { useStores } from "app-store";
import { CURRENCY_MONEY, hitSlop } from "core-assets";
import { ContactModel, CreateOrderProductData, CustomerModel } from "core-model";
import { CartAPI, IAddProductCart, ICountingUnit, IProduct, IProductCart } from "core-server";
import { useCoreStores } from "core-store";
import { observer } from "mobx-react";
import { Stack } from "native-base";
import * as React from 'react';
import { DeviceEventEmitter, Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { ModalMultiBag } from "../../containers/bag/modal-multi-bag";
import { OptionAddBagContainer } from "../../containers/products/option-add-bag";
import { IconBase } from "../common";
import { ImageView } from "../common/ImageView";

interface IProps {
    item: IProduct;
    onNavigate: () => void;
    contact?: ContactModel;
    customer?: CustomerModel;
    navigation?: any;
}
export const ItemProductHome = observer(({ item, onNavigate, contact, customer, navigation }: IProps) => {
    const { uiStore } = useStores();
    const { userStore } = useCoreStores();
    const refBag = React.useRef<any>(null);
    const [isSelectType, setSelectType] = React.useState<boolean>(false);
    const [priceConfig, setPriceConfig] = React.useState<(number | undefined)[]>([]);
    const [unit, setUnit] = React.useState<ICountingUnit>();

    const onAddToSelectBag = (param: { id?: number, type?: "lead" | "customer" } | null) => {
        // addToDatabase(config, product, param)
        uiStore.showMessage('Đã thêm vào giỏ hàng')
    }

    const onBuy = (item) => {
        try {
            setSelectType(false)
            let newData = new CreateOrderProductData();
            newData.products = [item];
            navigation.navigate('ConfirmOrderNewScreen', {
                data: newData, contact: contact, customer: customer
            })
        } catch (error) {
            tronLog('error', error);
        }
    }

    const addToCard = async (item) => {
        setSelectType(false)
        let product: IProductCart = {
            product_id: item.product?.id!,
            product_name: item.product?.name!,
            sku: item.config?.sku!,
            barcode: item.config?.barcode,
            qty: item.config?.quantity,
            image_ids: item.product?.image_ids,
            counting_units: item.product?.counting_units,
            child_id: item.config?.child_id!,
            super_attributes: item.config?.configurable_attribute!,
            customer_group_id: item.config?.customer_group_id
        }
        let param: IAddProductCart = {
            products: [product]
        }
        if (!contact && !customer) {
            setTimeout(() => {
                refBag.current.open()
            }, 200)
            return;
        }
        if (contact) {
            param.lead_id = contact.id;
        }

        if (customer) {
            param.customer_id = customer?.id
        }
        uiStore.showLoading()
        let res = await CartAPI.addToCart(param);
        uiStore.hideLoading();
        if (res.Status) {
            DeviceEventEmitter.emit('refreshCart');
            uiStore.showMessage('Đã thêm vào giỏ hàng')
        } else {

        }
    }

    const onFavories = async () => {
        uiStore.showLoading()
        if (customer) {
            await userStore.onWishListCustomer(customer?.id, item.id)
        }
        if (contact) {
            await userStore.onWishList(contact?.id, item.id)
        }
        uiStore.hideLoading()
    }

    let checkFavouries = false;
    if (contact && contact.id) {
        checkFavouries = !!userStore.users_products_wishlist.get(contact.id)?.find(x => x === item.id)
    }
    if (customer && customer.id) {
        checkFavouries = !!userStore.users_customer_products_wishlist.get(customer.id)?.find(x => x === item.id)
    }
    let priceTarget = 0
    if (contact?.id && userStore.users_price_settings.has(contact.id!) && item?.price_settings && item?.price_settings?.length > 0 && item?.price_settings?.filter(x => x.customer_group_id === userStore.users_price_settings.get(contact.id!)).length > 0)
        priceTarget = userStore.users_price_settings.get(contact.id!)!
    let listPrice = item?.price_settings?.filter(x => x.customer_group_id === priceTarget);
    let listPriceSort = listPrice?.sort((a, b) => a.price! - b.price!);
    let maxPrice = listPriceSort?.[listPriceSort.length - 1];
    let minPrice = listPriceSort?.[0];

    let real_price;
    if (unit) {
        if (item?.children && item?.children?.length > 0) {
            let itemChild = item?.children?.find(x => JSON.stringify(x.options) === JSON.stringify(priceConfig))
            let itemPrice = itemChild?.price_settings?.find(x => x.counting_unit_id === unit.id && x.customer_group_id === priceTarget)
            real_price = itemPrice;
        } else {

        }
    }

    return (
        <>
            {item && isSelectType &&
                <OptionAddBagContainer
                    priceTarget={priceTarget}
                    isVisible={isSelectType}
                    onAddToBag={addToCard}
                    onBuyNow={onBuy}
                    onClose={() => setSelectType(false)}
                    detail={item}
                />
            }
            {item &&
                <ModalMultiBag
                    ref={refBag}
                    isAddBag
                    onAddToSelectBag={onAddToSelectBag}
                />
            }
            <TouchableOpacity onPress={onNavigate} style={styles.container}>
                <View>
                    {item.image_ids && item.image_ids?.length > 0 ?
                        <ImageView id={item.image_ids[0]} style={styles.image} />
                        :
                        <Image style={styles.image}
                            source={{ uri: item.logo }} />
                    }
                    {(contact || customer) &&
                        <TouchableOpacity
                            onPress={() => onFavories()}
                            hitSlop={hitSlop}
                            style={{ position: 'absolute', left: 4, top: 4, backgroundColor: '#fff', width: 24, height: 24, borderRadius: 12, justifyContent: 'center', alignItems: 'center' }}
                        >
                            <IconBase name={checkFavouries ? "favorite" : "favorite-outline"} size={16} color={checkFavouries ? Colors.semantic[1] : Colors.neutral[2]} />
                        </TouchableOpacity>
                    }
                </View>

                <View style={styles.viewContent}>
                    <Stack>
                        <Text style={fontStyles.title}>{item.name}</Text>
                        <Text style={styles.txt}>SKU: {item.sku}</Text>
                    </Stack>
                    <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: "flex-end", width: '100%' }}>
                        <View>
                            {real_price ?
                                <Text>{currencyFormat(real_price.price)} {CURRENCY_MONEY.VND}</Text>
                                :
                                <>
                                    {listPrice && listPrice.length > 1 &&
                                        <Text>{currencyFormat(minPrice?.price)} {CURRENCY_MONEY.VND} - {currencyFormat(maxPrice?.price)} {CURRENCY_MONEY.VND}</Text>
                                    }
                                    {listPrice && listPrice.length === 1 &&
                                        <Text>{currencyFormat(listPrice[0].price)} {CURRENCY_MONEY.VND}</Text>
                                    }
                                </>
                            }
                        </View>
                        <TouchableOpacity onPress={() => setSelectType(true)} hitSlop={hitSlop} >
                            <IconBase name="add-to-cart-outline1" size={20} color={Colors.primary[1]} />
                        </TouchableOpacity>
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