import { Colors, fontStyles } from "app-assets";
import { AlertAsync, currencyFormat, currencyFormatToInt } from "app-common";
import { ButtonBase, ButtonOutline, Hr, IconBase } from "app-component";
import { CURRENCY_MONEY, hitSlop } from "core-assets";
import { CreateOrderPosProvider } from "core-modules";
import { bagMultiRealm, BagMultiSchemaModel, bagRealm } from "core-realm";
import { observer } from "mobx-react";
import { Input, Row, Stack, Toast } from "native-base";
import * as React from 'react';
import { Alert, LayoutAnimation, Text, TouchableOpacity, View } from "react-native";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import Icon from "react-native-vector-icons/Ionicons";
import { ItemProductInPOSBag } from "../../../components/item-list/item-product-in-pos-bag";
import { ModalMultiBag } from "../../../containers/bag/modal-multi-bag";
import { ShowBarcodeScan } from "../../../containers/common/barcode-scan";
import { SelectPricingOptionContainer } from "../../../containers/products/select-pricing-option";
import { SelectContactlUC } from "../../../containers/selection/select-contact";
import { SelectWarehousesUC } from "../../../containers/selection/select-warehouses";
import styles from "./styles/create-order-pos";
interface IProps {
    navigation: any;
    route: any;
}
export const CreateOrderPosScreen = observer(({ navigation, route }: IProps) => {
    let dataPOS = route.params?.dataPOS;
    const refBag = React.useRef<any>(null);
    let bagMultiInstance = bagMultiRealm.getInstance();
    let bagInstance = bagRealm.getInstance();
    const [provider, setProvider] = React.useState<CreateOrderPosProvider>(new CreateOrderPosProvider())
    const [totalOrder, setTotalOrder] = React.useState<number>(0)
    const [selectPriceOption, setSelectPricingOption] = React.useState(false)

    const getDataFromLocal = async () => {
        let res = await bagMultiInstance.getBagsPOS();
        if (res && res.length > 0) {
            setTotalOrder(res.length)
        }
        else {
            setTotalOrder(0)
        }
    }

    const callBackSelect = async (id) => {
        let posMaster = await bagMultiInstance.getDetailPOS(id);
        let dataTemp = JSON.parse(JSON.stringify(posMaster));
        provider.isCreateNew = false;
        provider.id = dataTemp.id;
        provider.contact = dataTemp?.contact;
        let products = await bagInstance.getDataWithBagIdPOS(id)
        provider.dataProduct = [...JSON.parse(JSON.stringify(products))]
    }


    React.useMemo(async () => {
        const realm = await bagMultiInstance.OpenRealm();
        await getDataFromLocal();
        realm.addListener('change', async () => {
            await getDataFromLocal();
        });
        return () => {
            realm.removeListener('change', async () => {
                await getDataFromLocal();
            });
        }
    }, [])

    React.useMemo(async () => {
        if (dataPOS) {
            await callBackSelect(dataPOS.id)
        }
    }, [dataPOS])

    const onSelectProduct = () => {
        navigation.navigate('ProductPOSSelectionScreen', { idBag: provider.id, callback: callBackData });
    }

    const callBackData = (data) => {
        let result = provider.dataProduct.find(x => x.bagId === data[0].bagId
            && JSON.parse(data[0].product).id === JSON.parse(x.product).id
            && x.config?.customer_group_id === data[0].config?.customer_group_id
            && x.config?.counting_unit_id === data[0].config?.counting_unit_id
            && x.config?.sku === data[0].config?.sku
        )
        if (result) {
            result.config!.qty += data[0].config.qty
        } else {
            provider.dataProduct = [...provider.dataProduct, ...data]
        }
    }

    const onScan = async () => {
        const scanUC = new ShowBarcodeScan();
        const res = await scanUC.process();
        if (res) {
            navigation.navigate('ProductPOSSelectionScreen', { idBag: provider.id, callback: callBackData, code: res, });
        }
    }

    const onSelectContact = async () => {
        const uc = new SelectContactlUC(true);
        let res = await uc.process();
        if (res) {
            provider.contact = res;
            provider.is_anonymous = false
        }
    }

    const onSaveDarft = async () => {
        if (provider.dataProduct.length === 0 || !provider.contact) {
            Alert.alert("Thông báo", 'Vui lòng chọn sản phẩm hoặc khách hàng để lưu')
            return;
        }
        let param: BagMultiSchemaModel = {
            id: provider.id,
            contact: provider.contact,
        }
        await bagMultiInstance.insertOrUpdatePOS(param)
        await bagInstance.insertsPOS(provider.id, provider.dataProduct)
        Toast.show({ title: "Lưu đơn hàng nháp thành công", placement: "top", backgroundColor: Colors.primary[1], duration: 3000 })
        setProvider(new CreateOrderPosProvider())
    }

    const onNavigateToListDarft = async () => {
        if (provider.dataProduct.length > 0) {
            const choice = await AlertAsync(
                'Thông báo',
                'Bạn có muốn lưu tạm đơn hàng trên thiết bị',
                [
                    { text: 'Hủy bỏ', style: 'destructive', onPress: () => Promise.resolve('no') },
                    { text: 'Đồng ý', style: 'cancel', onPress: () => 'yes' },
                ],
                {
                    cancelable: true,
                    onDismiss: () => 'no',
                },
            );

            if (choice === 'yes') {
                await onSaveDarft();
                // navigation.navigate('ListOrderDarftPOSScreen', { callback: callBackSelect });
                refBag.current.open()
            }
            else {

            }
        } else {
            // navigation.navigate('ListOrderDarftPOSScreen', { callback: callBackSelect });
            refBag.current.open()
        }

    }

    const onPressLeft = () => {
        if (provider.dataProduct.length > 0) {
            Alert.alert('Thông báo', 'Đơn hàng đang thanh toán. Bạn có chắc chắn thoát?',
                [
                    {
                        text: 'Hủy bỏ',
                        onPress: () => console.log('Cancel Pressed'),
                        style: 'destructive',
                    },
                    {
                        text: 'Đồng ý', onPress: () => navigation.goBack(),
                        style: 'cancel',
                    },
                ],
                { cancelable: false })
        } else {
            navigation.goBack()
        }
    }

    const onChangeDiscount = (value) => {
        let newValue = value.length === 0 ? 0 : value;
        if (currencyFormatToInt(newValue) > Number(provider.total_amount) + Number(provider.totalTax)) {
            provider.discount = provider.total_amount + provider.totalTax;
        } else {
            provider.discount = currencyFormatToInt(newValue)
        }
    }

    const onPayment = () => {
        if (!provider.dataProduct || provider.dataProduct.length === 0) {
            Alert.alert('Thông báo', 'Vui lòng chọn sản phẩm')
            return;
        }
        if (!provider.warehouse) {
            Alert.alert('Thông báo', 'Vui lòng chọn kho')
            return;
        }
        navigation.navigate("PaymentOrderPOSScreen", { provider, callBack: onCallBackNew })
    }

    const onCallBackNew = (isCreateNew) => {
        if (isCreateNew) {
            setProvider(new CreateOrderPosProvider())
        }
    }

    const onRemoveItem = (item) => {
        provider.dataProduct = provider.dataProduct.filter(x => x.id !== item.id);
    }

    const onSelectWareHouse = async () => {
        let uc = new SelectWarehousesUC()
        let res = await uc.process();
        if (res) {
            provider.warehouse = res;
        }
    }

    return (
        <View style={styles.container}>

            <Stack style={styles.header}>
                <TouchableOpacity hitSlop={hitSlop} onPress={onPressLeft}>
                    <Icon name="close" size={24} color={Colors.neutral[2]} />
                </TouchableOpacity>
                <Stack
                    px={2}
                    borderRadius={16}
                    borderWidth={1}
                    borderColor={Colors.neutral[3]}
                    flexDirection={"row"}
                    alignItems="center"
                    marginX={2}
                    flex={1}>
                    <Icon name="search" size={16} color={Colors.neutral[2]} />
                    <TouchableOpacity onPress={onSelectProduct} style={{ flex: 1, paddingVertical: 8, marginLeft: 4 }}>
                        <Text style={fontStyles.sub}>Tìm và thêm sản phẩm vào đơn</Text>
                    </TouchableOpacity>
                    <TouchableOpacity hitSlop={hitSlop} onPress={() => onScan()}>
                        <Icon name="qr-code-outline" size={20} color={Colors.neutral[2]} />
                    </TouchableOpacity>
                </Stack>
                <TouchableOpacity
                    onPress={onNavigateToListDarft}
                    hitSlop={hitSlop} style={{ marginRight: 16 }}>
                    <IconBase name="multicart-outline" size={20} />
                    {totalOrder > 0 &&
                        <View style={{ justifyContent: 'center', alignItems: 'center', position: 'absolute', right: -6, top: -6, borderRadius: 10, width: 20, height: 20, backgroundColor: Colors.semantic[1] }}>
                            <Text style={{ fontSize: 10, color: '#fff' }}>{String(totalOrder)}</Text>
                        </View>
                    }
                </TouchableOpacity>
                <TouchableOpacity onPress={() => setSelectPricingOption(true)} hitSlop={hitSlop}>
                    <Icon name="pricetags-outline" size={18} color={Colors.primary[1]} />
                </TouchableOpacity>
            </Stack>
            <KeyboardAwareScrollView showsVerticalScrollIndicator={false} bounces={false} contentContainerStyle={{ paddingBottom: 200 }}>
                <Stack paddingX={3} paddingTop={3}>
                    <Text style={fontStyles.title}>Sản phẩm</Text>
                </Stack>
                {provider.dataProduct && provider.dataProduct.map((item, index) =>
                    <ItemProductInPOSBag key={index} item={item} product={JSON.parse(item.product)} onRemove={() => onRemoveItem(item)} />
                )}
                {!provider.dataProduct || provider.dataProduct.length === 0 &&
                    <Stack justifyContent={'center'} alignItems="center" py={10} space={2}>
                        <IconBase name="task-outline" size={30} color={Colors.primary[1]} />
                        <Stack justifyContent={'center'} alignItems="center">
                            <Text style={fontStyles.sub}>Đơn hàng của bạn chưa có sản phẩm nào</Text>
                            <TouchableOpacity hitSlop={hitSlop} onPress={onSelectProduct}>
                                <Text style={fontStyles.txtLink}>Chọn sản phẩm</Text>
                            </TouchableOpacity>
                        </Stack>
                    </Stack>
                }
                <Stack borderRadius={4} shadow={3} backgroundColor="#fff" margin={3} p={3} space={2}>
                    <Row justifyContent={"space-between"} alignItems="center">
                        <Text style={fontStyles.txtNormal}>Tổng tiền hàng</Text>
                        <Text style={fontStyles.txtNormal}>{currencyFormat(provider.total_price)} {CURRENCY_MONEY.VND}</Text>
                    </Row>
                    <Row justifyContent={"space-between"} alignItems="center">
                        <Text style={fontStyles.txtNormal}>Thuế & phí</Text>
                        <Text style={fontStyles.txtNormal}>{currencyFormat(provider.totalTax)} {CURRENCY_MONEY.VND}</Text>
                    </Row>
                    <Row justifyContent={"space-between"} alignItems="center">
                        <Text style={fontStyles.txtNormal}>Chiết khấu đơn hàng</Text>
                        <Row flex={1} alignItems="center" space={1}>
                            <Input
                                flex={1}
                                placeholderTextColor={Colors.neutral[5]}
                                style={[fontStyles.txtNormal, {
                                    textAlign: 'right', fontSize: 14,
                                    paddingRight: 0,
                                    paddingTop: 0, marginRight: 0,
                                    paddingBottom: 0,
                                }]}

                                variant={'unstyled'}
                                placeholder="Nhập tiền chiết khấu"
                                underlineColorAndroid="transparent"
                                keyboardType="number-pad"
                                onChangeText={onChangeDiscount}
                                value={String(provider.discount) !== "0" ?
                                    currencyFormat(provider.discount) : ""}
                            >
                            </Input>
                            {String(provider.discount) !== "0" &&
                                <Text style={fontStyles.txtNormal}>
                                    {CURRENCY_MONEY.VND}
                                </Text>
                            }
                        </Row>
                    </Row>
                </Stack>

                <Stack space={2} borderRadius={4} shadow={3} backgroundColor="#fff" margin={3} p={3}>
                    <Text style={fontStyles.title}>Khách hàng</Text>
                    <Row space={2} alignItems="center">
                        <Icon name="person-outline" size={18} />
                        {provider.contact &&
                            <TouchableOpacity style={{ flex: 1 }} onPress={onSelectContact} hitSlop={hitSlop}>
                                <Row justifyContent={"space-between"} flex={1}>
                                    <Stack space={1}>
                                        <Text style={fontStyles.title}>{provider.contact.firstname} - {provider.contact.level?.short_name}</Text>
                                        {provider.contact.phone_number &&
                                            <Row space={1}>
                                                <Icon name="call-outline" size={12} color={Colors.neutral[2]} />
                                                <Text style={fontStyles.sub}>{provider.contact.phone_number}</Text>
                                            </Row>
                                        }

                                    </Stack>
                                    {!provider.is_anonymous &&
                                        <Icon name="checkmark-outline" size={20} color={Colors.primary[1]} />
                                    }
                                </Row>
                            </TouchableOpacity>
                        }
                        {!provider.contact &&
                            <TouchableOpacity onPress={onSelectContact}>
                                <Text style={fontStyles.txtLink}>Chọn khách hàng</Text>
                            </TouchableOpacity>
                        }
                    </Row>
                    <Hr />
                    <TouchableOpacity onPress={() => {
                        LayoutAnimation.easeInEaseOut();
                        provider.is_anonymous = true
                        provider.contact = undefined
                    }}>
                        <Row justifyContent={"space-between"}>
                            <Row space={2} alignItems="center">
                                <Icon name="pricetags-outline" size={18} />
                                <Text style={fontStyles.txtLink}>Khách lẻ</Text>
                            </Row>
                            {provider.is_anonymous &&
                                <Icon name="checkmark-outline" size={20} color={Colors.primary[1]} />
                            }
                        </Row>
                    </TouchableOpacity>
                </Stack>
                <Stack space={2} borderRadius={4} shadow={3} backgroundColor="#fff" margin={3} p={3}>
                    <TouchableOpacity onPress={onSelectWareHouse}>
                        <Row justifyContent={"space-between"} alignItems="center">
                            <Row space={1} alignItems="center">
                                <IconBase name="product" size={18} color={Colors.neutral[2]} />
                                {provider.warehouse ?
                                    <Stack>
                                        <Text style={fontStyles.title}>{provider.warehouse.name}</Text>
                                        <Text style={fontStyles.sub}>{provider.warehouse.address}</Text>
                                    </Stack>
                                    :
                                    <Text style={fontStyles.txtLink}>Chọn kho</Text>
                                }
                            </Row>
                            {provider.warehouse &&
                                <Icon name="checkmark-outline" size={20} color={Colors.primary[1]} />
                            }
                        </Row>
                    </TouchableOpacity>
                </Stack>
            </KeyboardAwareScrollView>
            <Stack position={"absolute"} bottom={0} left={0} right={0} padding={3} paddingBottom={5} backgroundColor="#fff" shadow={3}>
                {provider.dataProduct && provider.dataProduct.length > 0 &&
                    <Row justifyContent={"space-between"} alignItems="center">
                        <Text style={fontStyles.titleLarge}>Tổng</Text>
                        <Text style={fontStyles.txtPriceXL}>{currencyFormat(provider.total_payment_price)} {CURRENCY_MONEY.VND}</Text>
                    </Row>
                }

                <Row flex={1} justifyContent="space-between" marginTop={2}>
                    <ButtonOutline style={{ width: '30%' }} label={provider.isCreateNew ? "Thêm giỏ" : 'Lưu giỏ'} onPress={onSaveDarft} template="PRIMARY" />
                    <ButtonBase style={{ width: '65%' }} label="Thanh toán" onPress={onPayment} template="PRIMARY" />
                </Row>
            </Stack>
            <SelectPricingOptionContainer isVisible={selectPriceOption} onClose={() => setSelectPricingOption(false)} contact={undefined} />
            <ModalMultiBag ref={refBag} isPOS />
        </View>
    );
})