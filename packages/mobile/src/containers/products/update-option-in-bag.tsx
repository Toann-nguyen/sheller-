import { Colors, Fonts, fontStyles } from "app-assets";
import { DV_WIDTH } from "app-common";
import { IItemCart } from "core-server";
import { observer } from "mobx-react";
import { Stack } from "native-base";
import * as React from 'react';
import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import ReactNativeModal from "react-native-modal";
import { ImageView } from "../../components/common/ImageView";

interface IProps {
    isVisible?: boolean;
    onClose: () => void;
    item: IItemCart;
    onConfirm: (priceConfig?: (number | undefined)[]) => void;
    excludeProduct?: IItemCart[];
}
export const UpdateOptionInBagContainer = observer(({ excludeProduct, onConfirm, onClose, item, isVisible }: IProps) => {
    const [priceConfig, setPriceConfig] = React.useState<(number | undefined)[]>([]);

    React.useEffect(() => {
        if (isVisible) {
            if (item.super_attributes && item.super_attributes.length > 0)
                setPriceConfig(JSON.parse(JSON.stringify(item.super_attributes)));
        }
    }, [isVisible])

    const onSelectConfig = (index, value) => {
        if (priceConfig) {
            let configurable_attributeTemp = priceConfig;
            configurable_attributeTemp[index] = value;
            setPriceConfig([...configurable_attributeTemp]);
        }
    }

    const onSubmit = () => {
        onConfirm(priceConfig);
        onClose();
    }

    let attributeSelected = excludeProduct?.map((x) => x.super_attributes);
    let firstAttribute: number[] = [];
    let lastAttribute: number[] = [];
    item.product?.configurable_attributes?.forEach((item, index) => {
        attributeSelected?.forEach((obj) => {
            if (index === 0) {
                if (obj && obj?.length > 0)
                    firstAttribute.push(obj[0]);
            }
            if (index === 1) {
                if (obj && obj?.length > 0)
                    lastAttribute.push(obj[1]);
            }
        })
    })

    return (
        <ReactNativeModal isVisible={isVisible}
            onBackdropPress={() => onClose()}
            animationOut="slideOutDown"
            animationIn="slideInUp"
            backdropOpacity={0.4}
            style={{ justifyContent: 'flex-end', alignItems: 'flex-end', margin: 0, padding: 0 }}>
            <View style={{ maxHeight: 400, minHeight: 300, width: '100%', backgroundColor: '#fff', padding: 12, }}>
                <Stack flex={1} style={styles.viewInfo}>
                    {item.image_ids && item.image_ids?.length > 0 ?
                        <ImageView id={item.image_ids[0]} style={styles.imgAdd} />
                        :
                        <Image style={styles.imgAdd}
                            source={{ uri: item.product?.cover }} />
                    }
                    <Stack flex={1} marginLeft={3}>
                        <Text style={fontStyles.title}>{item.product?.name}</Text>
                        <Stack>
                            <Text style={fontStyles.sub}>SKU: {item.product?.sku}</Text>
                        </Stack>
                    </Stack>

                </Stack>
                <ScrollView contentContainerStyle={{ paddingBottom: 70 }} style={{ marginTop: 12, height: 200 }} showsVerticalScrollIndicator={false}>
                    {item.product?.configurable_attributes?.map((item, index) =>
                        <Stack key={index}>
                            <Text style={fontStyles.subBase}>{item.name}</Text>
                            <View style={{ flexDirection: 'row', flexWrap: 'wrap', marginTop: 4 }}>
                                {item.values?.map((obj, j) =>
                                    <TouchableOpacity key={j}
                                        onPress={() => {
                                            onSelectConfig(index, j)
                                        }}
                                        disabled={firstAttribute.includes(j)}
                                        style={{
                                            backgroundColor: priceConfig && priceConfig[index] === j ? Colors.primary[2] : '#fff',
                                            borderColor: priceConfig && priceConfig[index] === j ? Colors.primary[1] : 'gray',
                                            minWidth: 70, justifyContent: 'center', alignItems: 'center', borderWidth: 1, paddingHorizontal: 8,
                                            paddingVertical: 4,
                                            borderRadius: 4,
                                            marginRight: 12,
                                            marginBottom: 12,
                                        }}>
                                        <Text style={{
                                            color: priceConfig && priceConfig[index] === j ? Colors.primary[1] : 'black',
                                        }}>{obj}</Text>
                                    </TouchableOpacity>
                                )}
                            </View>
                        </Stack>
                    )}
                </ScrollView>
                <Stack style={styles.viewBottom}>
                    <TouchableOpacity
                        onPress={onSubmit}
                        style={styles.btnAddBag}>
                        <Text style={{ color: '#fff', fontSize: 16, fontFamily: Fonts.family.SFProDisplay }}>Xác nhận</Text>
                    </TouchableOpacity>
                </Stack>
            </View>
        </ReactNativeModal>
    );
})

const styles = StyleSheet.create({
    container: {
        paddingHorizontal: 12,
        marginBottom: 10,
        // paddingVertical: 8,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    viewInfo: {
        flexDirection: 'row',
    },
    txtTitle: {
        fontFamily: Fonts.family.SFProDisplay,
        fontWeight: '600',
    },
    txtSKU: {
        fontFamily: Fonts.family.SFProDisplay,
        color: Colors.neutral[2],
        fontSize: 12,
    },
    txtPrice: {
        fontFamily: Fonts.family.SFProDisplay,
        color: Colors.semantic[1],
        fontWeight: '500',
        marginTop: 4
    },
    imgAdd: {
        height: 84,
        width: 84
    },
    viewBottom: {
        position: 'absolute',
        bottom: 0,
        justifyContent: 'space-between',
        alignItems: 'center',
        right: 0,
        left: 0,
        flexDirection: 'row',
        padding: 12,
        backgroundColor: '#fff',
        borderTopColor: Colors.border.Gray,
        borderTopWidth: 1,
    },
    btnAddBag: {
        width: (DV_WIDTH - 24),
        backgroundColor: Colors.primary[1],
        height: 40,
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 4,
    },
    btnBuyNow: {
        width: (DV_WIDTH - 24) / 2 - 12,
        backgroundColor: Colors.primary[1],
        height: 40,
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 4,
    }
})