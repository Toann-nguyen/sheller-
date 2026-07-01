import { NavigationContext } from "@react-navigation/native";
import { Colors, fontStyles } from "app-assets";
import { hitSlop } from "core-assets";
import { contactRealm } from "core-realm";
import { observer } from "mobx-react";
import moment from "moment";
import { Stack } from "native-base";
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
    onSelect: () => void;
    isSelected?: boolean;
}
export const ItemBagSelect = observer(({ onSelect, isSelected, onRemoveBag, index, close, isAll, item }: IProps) => {
    const navigation = React.useContext(NavigationContext);
    // let bagRealmInstance = bagRealm.getInstance();
    // const [totalProductInBag, setTotal] = React.useState<any>();

    // const getDataFromLocal = async () => {
    //     let res = await bagRealmInstance.getDataWithContactId(isAll ? null : item.lead_id || item.customer_id);
    //     if (res && res.length > 0) {
    //         const total = res.map(x => Number(x.config.qty)).reduce((partialSum, a) => partialSum + a, 0);
    //         if (total && total > 0)
    //             setTotal(total)
    //     }
    // }

    // React.useMemo(async () => {
    //     const realm = await bagRealmInstance.OpenRealm();
    //     let realListener = realm.addListener('change', async () => {
    //         await getDataFromLocal();
    //     });
    //     return () => {
    //         realListener.remove();
    //     }
    // }, [])

    // React.useMemo(async () => {
    //     await getDataFromLocal()
    // }, [])

    const onNaviBag = async () => {
        close();
        let contactInstance = contactRealm.getInstance();
        let res = await contactInstance.getContact(item.lead_id);
        navigation?.navigate('BagInContactScreen', { infoContact: res, })
    }

    const onAllBag = () => {
        close();
        navigation?.navigate('BagsScreen')
    }

    if (isAll) {
        return (
            <TouchableOpacity onPress={onAllBag} disabled style={{ flexDirection: 'row', alignItems: "center", flex: 1, backgroundColor: Colors.background2[4] }}>
                <TouchableOpacity onPress={onSelect} hitSlop={hitSlop} style={{ marginHorizontal: 12 }}>
                    <Icon name={isSelected ? "ios-checkbox-outline" : "square-outline"} size={20} />
                </TouchableOpacity>
                <Stack flex={1} flexDirection={"row"} marginBottom={1} justifyContent="space-between" alignItems="center" height={50} px={3}>
                    <Stack flexDirection={"row"} alignItems="center">
                        <View style={{ justifyContent: 'center', alignItems: 'center' }}>
                            <IconBase name="cart-outline" size={24} color={Colors.neutral[1]} />
                            {String(item.items_qty) != "0" && item?.items_qty &&
                                <View style={{ position: 'absolute', width: 20, height: 20, borderRadius: 10, backgroundColor: 'red', right: -8, top: -8, justifyContent: 'center', alignItems: 'center' }}>
                                    <Text style={[fontStyles.txtWhite, { fontSize: 10 }]}>{String(item.items_qty)}</Text>
                                </View>
                            }
                        </View>
                        <View style={{ marginLeft: 12 }}>
                            <Text style={fontStyles.title}>Giỏ chung</Text>
                        </View>
                    </Stack>
                </Stack>
            </TouchableOpacity>
        );
    } else {
        return (
            <TouchableOpacity onPress={onNaviBag} disabled style={{ flexDirection: 'row', alignItems: "center" }}>
                <TouchableOpacity onPress={onSelect} hitSlop={hitSlop} style={{ marginHorizontal: 12 }}>
                    <Icon name={isSelected ? "ios-checkbox-outline" : "square-outline"} size={20} />
                </TouchableOpacity>
                <Stack flex={1} flexDirection={"row"} marginBottom={1} justifyContent="space-between" alignItems="center" height={50} px={3}>
                    <Stack flexDirection={"row"} alignItems="center">
                        <Stack justifyContent={"center"} alignItems="center">
                            <View style={{ justifyContent: 'center', alignItems: 'center' }}>
                                <IconBase name="cart-outline" size={24} color={Colors.neutral[1]} />
                                {String(item.items_qty) != "0" && item?.items_qty &&
                                    <View style={{ position: 'absolute', width: 20, height: 20, borderRadius: 10, backgroundColor: 'red', right: -8, top: -8, justifyContent: 'center', alignItems: 'center' }}>
                                        <Text style={[fontStyles.txtWhite, { fontSize: 10 }]}>{item?.items_qty}</Text>
                                    </View>
                                }
                            </View>
                            <Text style={fontStyles.subBlack}>#{("0000" + (index! + 1)).substring(("0000" + (index! + 1)).length - 3, ("0000" + (index! + 1)).length)}</Text>
                        </Stack>
                        <View style={{ marginLeft: 12 }}>
                            <Text style={fontStyles.title}>{item.name}</Text>
                            <Text style={fontStyles.sub}>{moment(item.insertDate).format('HH:mm DD/MM/YYYY')}</Text>
                        </View>
                    </Stack>
                    <Stack flexDirection={"row"} alignItems="center">
                        <TouchableOpacity
                            onPress={onRemoveBag}
                            hitSlop={hitSlop} style={{ width: 30, alignItems: 'flex-end' }}>
                            <Icon name="trash" color={Colors.neutral[5]} size={16} />
                        </TouchableOpacity>
                    </Stack>
                </Stack>
            </TouchableOpacity>
        );
    }
})

