import { Colors, Fonts } from "app-assets";
import { DV_WIDTH, currencyFormat } from "app-common";
import { Default, Hr, IconBase } from "app-component";
import { useStores } from "app-store";
import { CURRENCY_MONEY } from "core-assets";
import { CreateOrderProductData } from "core-model";
import { ListProductProvider } from "core-modules";
import { bagRealm } from "core-realm";
import { CartAPI, IAddProductCart, IProduct, IProductCart, IProductPriceConfig } from "core-server";
import { useCoreStores } from "core-store";
import { observer } from "mobx-react";
import { Menu, Pressable, Stack } from "native-base";
import * as React from 'react';
import { DeviceEventEmitter, Image, ScrollView, Text, TouchableOpacity, View } from "react-native";
import Carousel from "react-native-snap-carousel";
import Icon from "react-native-vector-icons/Ionicons";
import { ImageView } from "../../../components/common/ImageView";
import { ModalMultiBag } from "../../../containers/bag/modal-multi-bag";
import { BagItemContainer } from "../../../containers/products/bag-item-container";
import { OptionAddBagContainer } from "../../../containers/products/option-add-bag";
import { SelectPricingOptionContainer } from "../../../containers/products/select-pricing-option";
import styles from "./styles/products-detail";


interface IProps {
    navigation: any
    route: any;
}
export const ProductDetailScreen = observer(({ navigation, route }: IProps) => {
    const { uiStore } = useStores();
    const { userStore } = useCoreStores()
    const data = route.params?.item;
    const id = route.params?.id;
    const infoContact = route.params?.infoContact;
    const customer = route.params?.customer;
    let bagRealmInstance = bagRealm.getInstance();
    const [selectPriceOption, setSelectPricingOption] = React.useState(false)
    const [detail, setDetail] = React.useState<IProduct>();
    const [isSelectType, setSelectType] = React.useState<boolean>(false);
    const refBag = React.useRef<any>(null);
    const [config, setConfig] = React.useState<IProductPriceConfig>();
    const [product, setProduct] = React.useState();

    React.useMemo(async () => {
        let p = new ListProductProvider();
        uiStore.showLoading()
        const res = await p.fetchDetail(id || data.id);
        uiStore.hideLoading();
        setDetail(res)
    }, [data, id])

    const _renderItem = ({ item, index }) => {
        return <ImageView key={index} id={item} style={{ width: '100%', height: DV_WIDTH, resizeMode: 'cover' }} />
    }

    const renderRightMenu = () => {
        return <Menu
            backgroundColor={'#393C41'}
            p={1}
            trigger={triggerProps => {
                return <Pressable style={{ marginLeft: 12 }} accessibilityLabel="More options menu" {...triggerProps}>
                    <Icon name='ios-ellipsis-horizontal' size={24} />
                </Pressable>
            }}>
            <Menu.Item flexDirection={'row'} borderBottomWidth="1" marginX={2} borderColor="white"
                onPress={() => navigation.navigate('DetailContactScreen')}
            >
                <IconBase name="listcontact-outline" size={16} color="#fff" />
                <Text style={{ fontSize: 12, marginLeft: 8, color: '#fff' }}>Trở về danh sách contact</Text>
            </Menu.Item>
            <Menu.Item flexDirection={'row'} marginX={2}>
                <IconBase name="share-outline" size={16} color="#fff" />
                <Text style={{ fontSize: 12, marginLeft: 8, color: '#fff' }}>Chia sẻ</Text>
            </Menu.Item>
        </Menu>
    }

    const priceOption = () => {
        return <TouchableOpacity onPress={() => setSelectPricingOption(true)}>
            <IconBase name="pricing-outline" size={24} color={Colors.primary[1]} />
        </TouchableOpacity>
    }

    // const onAddToSelectBag = (param: { id?: number, type?: "lead" | "customer" } | null) => {
    //     addToDatabase(config, product, param)
    //     uiStore.showMessage('Đã thêm vào giỏ hàng')
    // }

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
        if (!infoContact && !customer) {
            setTimeout(() => {
                refBag.current.open()
            }, 200)
            return;
        }
        if (infoContact) {
            param.lead_id = infoContact.id;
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

    const onBuyNow = (item) => {
        try {
            setSelectType(false)
            let newData = new CreateOrderProductData();
            newData.products = [item];
            navigation.navigate('ConfirmOrderNewScreen', {
                data: newData, contact: infoContact, customer: customer
            })
        } catch (error) {
        }
    }


    let priceTarget = 0
    if (infoContact && userStore.users_price_settings.has(infoContact.id!) && detail?.price_settings && detail?.price_settings?.length > 0 && detail?.price_settings?.filter(x => x.customer_group_id === userStore.users_price_settings.get(infoContact.id!)).length > 0)
        priceTarget = userStore.users_price_settings.get(infoContact.id!)!
    let maxPrice = detail?.price_settings && detail?.price_settings.length > 0 ? detail?.price_settings?.filter(x => x.customer_group_id === priceTarget).reduce(function (prev, curr) {
        return prev.price! > curr.price! ? prev : curr;
    }) : {
        price: 0,
    };
    let minPrice = detail?.price_settings && detail?.price_settings.length > 0 ? detail?.price_settings?.filter(x => x.customer_group_id === priceTarget).reduce(function (prev, curr) {
        return prev.price! < curr.price! ? prev : curr;
    }) : {
        price: 0,
    };

    return (
        <View style={styles.container}>
            {selectPriceOption &&
                <SelectPricingOptionContainer isVisible={selectPriceOption} onClose={() => setSelectPricingOption(false)} contact={infoContact} />
            }
            <Default title="Chi tiết sản phẩm" leftButton
                priceOption={infoContact ? priceOption : undefined} rightButton={renderRightMenu}
            />
            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{ paddingBottom: 70, }}>
                {detail?.image_ids && detail?.image_ids?.length > 0 ?
                    <Carousel
                        layout={'default'}
                        data={detail?.image_ids}
                        renderItem={_renderItem}
                        sliderWidth={DV_WIDTH}
                        itemWidth={DV_WIDTH}
                        autoplay
                        autoplayDelay={3000}
                    />
                    :
                    <Image source={{ uri: detail?.cover }} style={{ width: DV_WIDTH, height: DV_WIDTH, resizeMode: 'cover' }} />
                }

                <Hr />
                <Stack padding={3} space={1}>
                    <Text style={styles.txtTitle}>{detail?.name}</Text>
                    <Text style={styles.txtSKU}>SKU: {detail?.sku}</Text>
                    {detail?.price_settings && detail?.price_settings.filter(x => x.customer_group_id === priceTarget).length > 1 ?
                        <Text style={styles.txtPrice}>{currencyFormat(minPrice?.price)} {CURRENCY_MONEY.VND} - {currencyFormat(maxPrice?.price)} {CURRENCY_MONEY.VND}</Text>
                        :
                        <Text style={styles.txtPrice}>{currencyFormat(maxPrice?.price)} {CURRENCY_MONEY.VND}</Text>
                    }


                </Stack>
                <Hr />
                {/* <Stack padding={3} space={1}>
                    <Stack flexDirection={'row'} alignItems="center">
                        <IconBase name='promotion-outline' size={20} color={Colors.primary[1]} />
                        <Text style={[styles.txtTitle, { marginLeft: 4 }]}>Chương trình khuyến mãi</Text>
                    </Stack>
                    <Stack>
                        <Text style={styles.txtSKU}>Sản phẩm đang được sale 10% đến hết ngày 30/09/2022</Text>
                    </Stack>
                </Stack>
                <Hr /> */}
                <TouchableOpacity onPress={() => setSelectType(true)}>
                    <Stack padding={3} space={1}>
                        <Stack flexDirection={'row'} alignItems="center">
                            <IconBase name='type-outline' size={20} color={Colors.primary[1]} />
                            <Text style={[styles.txtTitle, { marginLeft: 4 }]}>Các loại thuộc tính</Text>
                        </Stack>
                        <Stack>
                            <Text style={styles.txtSKU}>Thuộc tính của sản phẩm</Text>
                        </Stack>
                    </Stack>
                </TouchableOpacity>
                {/* <Hr />
                <Stack padding={3} space={3}>
                    <Stack flexDirection={'row'} alignItems="center">
                        <IconBase name='sameproduct-outline' size={20} color={Colors.primary[1]} />
                        <Text style={[styles.txtTitle, { marginLeft: 4 }]}>Sản phẩm tương tự</Text>
                    </Stack>
                    <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                        {[1, 2, 3, 4].map((item, index) =>
                            <ItemSuggestProduct key={index} />
                        )}
                    </ScrollView>
                </Stack>
                <Hr /> */}
                {/* <Stack padding={3} space={3}>
                    <Stack flexDirection={'row'} alignItems="center">
                        <IconBase name='infor-outline' size={20} color={Colors.primary[1]} />
                        <Text style={[styles.txtTitle, { marginLeft: 4 }]}>Thông tin chi tiết</Text>
                    </Stack>
                    <Stack style={styles.viewDetail}>
                        <Text style={styles.txtDetail}>Danh mục</Text>
                        <Stack>
                            <Text numberOfLines={2} style={styles.txtContentDetail}>{"Khóa học > Khóa học tiếng anh > Khóa học tiếng anh cơ bản"}</Text>
                        </Stack>
                    </Stack>
                    <Stack style={styles.viewDetail}>
                        <Text style={styles.txtDetail}>Xuất xứ</Text>
                        <Stack>
                            <Text numberOfLines={2} style={styles.txtContentDetail}>{"Trung tâm ngoại ngữ EDURA"}</Text>
                        </Stack>
                    </Stack>
                    <Stack style={styles.viewDetail}>
                        <Text numberOfLines={2} style={styles.txtDetail}>Ngày phát hành khóa học</Text>
                        <Stack>
                            <Text numberOfLines={2} style={styles.txtContentDetail}>{"20/09/2022"}</Text>
                        </Stack>
                    </Stack>
                    <Stack style={styles.viewDetail}>
                        <Text style={styles.txtDetail}>Thời gian</Text>
                        <Stack>
                            <Text numberOfLines={2} style={styles.txtContentDetail}>{"3 tháng"}</Text>
                        </Stack>
                    </Stack>
                </Stack>
                <Hr /> */}
                {/* <Stack padding={3} space={3}>
                    <Stack flexDirection={'row'} alignItems="center">
                        <IconBase name='like-outline' size={20} color={Colors.primary[1]} />
                        <Text style={[styles.txtTitle, { marginLeft: 4 }]}>Đánh giá</Text>
                    </Stack>
                    <Stack style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                        <Stack style={{ flexDirection: 'row', alignItems: 'center' }}>
                            <Text style={styles.txtRating}>4.0</Text>
                            <Rating
                                ratingColor='#3498db'
                                ratingCount={5}
                                imageSize={15}
                                startingValue={4}
                                readonly
                                ratingTextColor="#F8DB42"
                            />
                        </Stack>
                        <Text style={styles.txtSKU}>100 đánh giá</Text>
                    </Stack>
                </Stack>
                <Hr />*/}
                <Stack padding={3} space={3}>
                    <Stack flexDirection={'row'} alignItems="center">
                        <IconBase name='describe-outline' size={20} color={Colors.primary[1]} />
                        <Text style={[styles.txtTitle, { marginLeft: 4 }]}>Mô tả sản phẩm</Text>
                    </Stack>
                    <Text style={styles.txtSKU}>
                        {detail?.description || "Không có mô tả"}
                    </Text>
                </Stack>
                <Hr />
            </ScrollView>
            <Stack style={styles.viewBottom}>
                <TouchableOpacity
                    onPress={() => setSelectType(true)}
                    style={styles.btnAddBag}>
                    <Text style={{ color: Colors.primary[1], fontSize: 16, fontFamily: Fonts.family.SFProDisplay }}>Thêm vào giỏ hàng</Text>
                </TouchableOpacity>
                <TouchableOpacity
                    style={styles.btnBuyNow}
                    onPress={() => setSelectType(true)}
                >
                    <Text style={{ color: '#fff', fontSize: 16 }}>Mua ngay</Text>
                </TouchableOpacity>
            </Stack>
            {detail && isSelectType &&
                <OptionAddBagContainer
                    isVisible={isSelectType}
                    onAddToBag={addToCard}
                    onBuyNow={onBuyNow}
                    onClose={() => setSelectType(false)}
                    detail={detail}
                    priceTarget={priceTarget}
                />
            }
            {detail &&
                <ModalMultiBag
                    ref={refBag}
                    isAddBag
                    // onAddToSelectBag={onAddToSelectBag}
                />
            }

            <BagItemContainer data={infoContact} navigation={navigation} />
        </View>
    );
})