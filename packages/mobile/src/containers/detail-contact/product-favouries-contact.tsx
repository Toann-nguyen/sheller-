import { Colors, fontStyles, Images } from "app-assets";
import { currencyFormat } from "app-common";
import { CURRENCY_MONEY } from "core-assets";
import { ContactModel } from "core-model";
import { ListWishlishProductProvider } from "core-modules";
import { observer } from "mobx-react";
import { Stack } from "native-base";
import * as React from 'react';
import { Image, Text, TouchableOpacity, View } from "react-native";
import Icon from 'react-native-vector-icons/Ionicons';

interface IProps {
    contact?: ContactModel;
    navigation: any;
}
export const ProductFavouriesContact = observer(({ contact, navigation }: IProps) => {
    let provider = React.useMemo(() => {
        let p = new ListWishlishProductProvider();
        // if (contact) {
        p.setFilter({ lead_id: contact?.id })
        // } else {
        //     p.setFilter({ customer_id: customer?.id })
        // }
        return p;
    }, [contact])

    React.useEffect(() => {
        provider.refreshData()
    }, [provider])

    const renderItem = (item, index) => {
        let maxPrice = item?.price_settings && item.price_settings.length > 0 ? item?.price_settings?.filter(x => x.customer_group_id === 0).reduce(function (prev, curr) {
            return prev.price! > curr.price! ? prev : curr;
        }) : {
            price: 0,
        };
        let minPrice = item?.price_settings && item.price_settings.length > 0 ? item?.price_settings?.filter(x => x.customer_group_id === 0).reduce(function (prev, curr) {
            return prev.price! < curr.price! ? prev : curr;
        }) : {
            price: 0,
        };
        return <TouchableOpacity key={index} style={{ flexDirection: 'row', alignItems: 'center' }}>
            <Image source={{ uri: item.logo }} style={{ width: 40, height: 40, borderRadius: 2 }} />
            <View style={{ marginLeft: 12, flex: 1, justifyContent: 'space-between', }}>
                <Text style={fontStyles.title}>{item.name}</Text>
                <View style={{ flex: 1, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                    <Text style={fontStyles.sub}>SKU: {item.sku}</Text>
                    {item?.price_settings && item?.price_settings.filter(x => x.customer_group_id === 0)?.length > 1 ?
                        <Stack flexDirection={"row"} alignItems="center">
                            <Text style={fontStyles.txtPrice}>{currencyFormat(minPrice?.price)} {CURRENCY_MONEY.VND}</Text>
                            <Text style={fontStyles.txtPrice}> - </Text>
                            <Text style={fontStyles.txtPrice}>{currencyFormat(maxPrice?.price)} {CURRENCY_MONEY.VND}</Text>
                        </Stack>
                        :
                        <Text style={fontStyles.txtPrice}>{currencyFormat(maxPrice?.price)} {CURRENCY_MONEY.VND}</Text>
                    }
                </View>
            </View>
        </TouchableOpacity>
    }

    return (
        <View style={{ paddingHorizontal: 12, marginTop: 12, }}>
            <Stack flexDirection={"row"} justifyContent="space-between" alignItems={"center"}>
                <Text style={fontStyles.titleLarge}>Quan tâm ({provider.total || 0})</Text>
                <TouchableOpacity onPress={() => { navigation.navigate('DetailContactAddProductsFavouriesScreen', { contact }) }}>
                    <Icon name="add-circle-outline" color={Colors.primary[1]} size={20} />
                </TouchableOpacity>
            </Stack>
            {provider.total && provider.total > 0 ?
                <View style={{ marginTop: 8, marginBottom: provider?.total && provider?.total > 3 ? 25 : 0 }}>
                    <Stack space={2.5}>
                        {provider.data.map((item, index) =>
                            renderItem(item, index)
                        )}
                    </Stack>
                    {provider?.total && provider?.total > 3 &&
                        <View style={{ justifyContent: 'center', alignItems: 'center', position: 'absolute', bottom: -25, left: 0, right: 0, }}>
                            <Image source={Images.whiteGrandient} style={{ width: '100%', height: 56 }} />
                            <TouchableOpacity style={{ position: 'absolute', bottom: 0, flexDirection: 'row', alignItems: 'center' }}>
                                <Text style={{ color: Colors.primary[1], marginRight: 4, }}>Xem tất cả ({provider.total})</Text>
                                <Icon name="chevron-forward-outline" color={Colors.primary[1]} size={16} />
                            </TouchableOpacity>
                        </View>
                    }
                </View>
                :
                <Text style={fontStyles.sub}>Bạn chưa quan tâm sản phẩm nào!</Text>
            }
        </View>
    );
})