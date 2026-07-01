import { Colors } from "app-assets";
import { hitSlop } from "core-assets";
import { BagSchemaModel } from "core-realm";
import { IProductPriceConfig } from "core-server";
import { observer } from "mobx-react";
import * as React from 'react';
import { Image, StyleSheet, Text, View } from "react-native";
import { TouchableOpacity } from "react-native-gesture-handler";
import { OptionAddBagPOSContainer } from "../../containers/products/option-add-bag-pos";
import { IconBase } from "../common";
interface IProps {
    item: any;
    callBack: (data) => void;
}
export const ItemProductSelection = observer(({ item, callBack }: IProps) => {
    const [isSelectType, setSelectType] = React.useState<boolean>(false);
    let priceTarget = 0

    const onAddToBag = async (config: IProductPriceConfig, product) => {
        setSelectType(false)
        await addToCallBack(config, product);
        // uiStore.showMessage('Đã thêm vào giỏ hàng')
    }

    const addToCallBack = async (config, product) => {
        let newData: BagSchemaModel = {
            bagId: undefined,
            product: JSON.stringify(product),
            config: {
                qty: config.qty,
                customer_group_id: 0,
                counting_unit_id: config.counting_unit_id,
                counting_unit_name: config.counting_unit_name,
                price: config.price,
                taxes: config.taxes,
                configurable_attribute: config.configurable_attribute,
                sku: config.sku,
            }
        }
        callBack(newData);

    }

    return (
        <>
            {item && isSelectType &&
                <OptionAddBagPOSContainer
                    priceTarget={priceTarget}
                    isVisible={isSelectType}
                    onAddToBag={onAddToBag}
                    onClose={() => setSelectType(false)}
                    detail={item}
                />
            }
            <TouchableOpacity onPress={() => setSelectType(true)} style={styles.container}>
                <Image style={styles.image}
                    source={{ uri: item.logo }} />
                <View style={styles.viewContent}>
                    <Text style={{ marginBottom: 4, fontWeight: '700' }}>{item.name}</Text>
                    <Text style={{ marginBottom: 4, fontSize: 12, }}>SKU: {item.sku}</Text>
                </View>
                <TouchableOpacity onPress={() => setSelectType(true)} hitSlop={hitSlop} >
                    <IconBase name="add-to-cart-outline1" size={20} color={Colors.primary[1]} />
                </TouchableOpacity>
                {/* <View style={styles.viewAction}>
                    {type === 1 ?
                        <Stack flexDirection={"row"} alignItems="center">
                            <TouchableOpacity style={styles.btn} hitSlop={hitSlop} onPress={() => onRemove(item)}>
                                <Icon name="remove-outline" size={16} />
                            </TouchableOpacity>
                            <Input width={10} textAlign="center" variant={"unstyled"} keyboardType="number-pad" value={String(qty)}
                                onChangeText={(value) => onChangeQty(item, value)} />
                            <TouchableOpacity style={styles.btn} hitSlop={hitSlop} onPress={() => onAdd(item)}>
                                <Icon name="md-add-outline" size={16} />
                            </TouchableOpacity>
                        </Stack>
                        :
                        <TouchableOpacity style={styles.btn} hitSlop={hitSlop} onPress={() => onAdd(item)}>
                            <Icon name="md-add-outline" size={16} />
                        </TouchableOpacity>
                    }
                </View> */}
            </TouchableOpacity>
        </>
    );
})


const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 8,
        borderBottomWidth: 1,
        borderColor: Colors.border.Gray,
        paddingHorizontal: 16,
    },
    viewContent: {
        marginLeft: 16,
        flex: 1,
    },
    image: {
        width: 50,
        height: 50,
        resizeMode: 'cover'
    },
    viewAction: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        position: 'absolute',
        right: 12,
        bottom: 0,
    },
    btn: {
        width: 20,
        height: 20,
        backgroundColor: Colors.background2[2],
        borderRadius: 4,
        justifyContent: 'center',
        alignItems: 'center',
    }
})