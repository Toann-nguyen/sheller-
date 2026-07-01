import { NavigationContext } from "@react-navigation/native";
import { Colors, fontStyles } from "app-assets";
import { hitSlop } from "core-assets";
import { bagRealm } from "core-realm";
import { observer } from "mobx-react";
import moment from "moment";
import { Row, Stack } from "native-base";
import * as React from 'react';
import { Text, TouchableOpacity, View } from "react-native";
import Icon from "react-native-vector-icons/Ionicons";
import { IconBase } from "../common";

interface IProps {
    item: any;
    isAll?: boolean;
    close: () => void;
    index?: number;
    onRemoveBag?: () => void;
}
export const ItemBagPOS = observer(({ onRemoveBag, index, close, item }: IProps) => {
    const navigation = React.useContext(NavigationContext);
    let bagRealmInstance = bagRealm.getInstance();
    const [totalProductInBag, setTotal] = React.useState<any>();
    // const [data, setData] = React.useState<BagSchemaModel[]>([])

    const getDataFromLocal = async () => {
        let res = await bagRealmInstance.getDataWithBagIdPOS(item.id);
        if (res && res.length > 0) {
            // setData(res)
            const total = res.map(x => Number(x.config.qty)).reduce((partialSum, a) => partialSum + a, 0);
            if (total && total > 0)
                setTotal(total)
        }
    }

    React.useMemo(async () => {
        const realm = await bagRealmInstance.OpenRealm();
        let realListener = realm.addListener('change', async () => {
            await getDataFromLocal();
        });
        return () => {
            realListener.remove();
        }
    }, [])

    React.useMemo(async () => {
        await getDataFromLocal()
    }, [])

    const onNaviBag = async () => {
        close();
    }

    const onPayment = async () => {
        close();
        navigation?.navigate("CreateOrderPosScreen", { dataPOS: item })
    }

    return (
        <TouchableOpacity onPress={onPayment}>
            <Stack flexDirection={"row"} marginBottom={1} justifyContent="space-between" alignItems="center" height={50} px={3}>
                <Stack flexDirection={"row"} alignItems="center">
                    <Stack justifyContent={"center"} alignItems="center">
                        <View style={{ justifyContent: 'center', alignItems: 'center' }}>
                            <IconBase name="cart-outline" size={24} color={Colors.neutral[1]} />
                            {totalProductInBag && totalProductInBag > 0 &&
                                <View style={{ position: 'absolute', width: 20, height: 20, borderRadius: 10, backgroundColor: 'red', right: -8, top: -8, justifyContent: 'center', alignItems: 'center' }}>
                                    <Text style={[fontStyles.txtWhite, { fontSize: 10 }]}>{totalProductInBag.toString()}</Text>
                                </View>
                            }
                        </View>
                        <Text style={fontStyles.subBlack}>#{("0000" + (index! + 1)).substring(("0000" + (index! + 1)).length - 3, ("0000" + (index! + 1)).length)}</Text>
                    </Stack>
                    <View style={{ marginLeft: 12 }}>
                        <Text style={fontStyles.title}>{item?.name ? item?.name : "Giỏ"}</Text>
                        <Row alignItems={"center"} space={1}>
                            <Text style={fontStyles.sub}>{moment(item.insertDate).format('HH:mm DD/MM/YYYY')}</Text>
                            <Stack py={0.5} px={1} backgroundColor={Colors.primary[1]} borderRadius={4}>
                                <Text style={[fontStyles.txtWhiteSub, { fontSize: 10 }]}>(POS)</Text>
                            </Stack>
                        </Row>
                    </View>
                </Stack>
                <Stack flexDirection={"row"} alignItems="center">
                    <TouchableOpacity
                        onPress={onPayment}
                        // disabled={!totalProductInBag && totalProductInBag === 0}
                        style={{ marginLeft: 8, backgroundColor: Colors.primary[1], paddingHorizontal: 4, paddingVertical: 2, borderRadius: 4 }}>
                        <Text style={fontStyles.txtWhiteSub}>Chọn</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                        onPress={onRemoveBag}
                        hitSlop={hitSlop} style={{ width: 30, alignItems: 'flex-end' }}>
                        <Icon name="trash" color={Colors.neutral[5]} size={16} />
                    </TouchableOpacity>
                </Stack>
            </Stack>
        </TouchableOpacity>
    );

})

