import { NavigationContext } from "@react-navigation/native";
import { Colors, fontStyles, Images } from "app-assets";
import { priceFormatter } from "app-common";
import { Default, IconBase } from "app-component";
import { useStores } from "app-store";
import { ReportAPI } from "core-server";
import { observer } from "mobx-react";
import moment from "moment";
import { Row, ScrollView, Stack } from "native-base";
import * as React from 'react';
import { Image, Text, TouchableOpacity } from "react-native";
import { ImageView } from "../../../components";


interface IProps {
}
export const TopProductsScreen = observer(({ }: IProps) => {
    const { uiStore } = useStores();
    const navigation = React.useContext(NavigationContext);
    const [data, setData] = React.useState<any>([])

    const getData = async () => {
        uiStore.showLoading()
        let param = {
            start_date: moment().startOf('month').format('YYYY-MM-DD'),
            end_date: moment().endOf('month').format('YYYY-MM-DD'),
        }
        let res = await ReportAPI.productsBestSale(param)
        uiStore.hideLoading()
        if (res.Status) {
            setData(res.Data.data.map(item => {
                return {
                    id: item.id,
                    sku: item.sku,
                    name: item.name,
                    image_ids: JSON.parse(item.image_ids),
                    total_revenue: item.total_revenue,
                }
            }))
        }
    }

    React.useMemo(() => {
        getData();
    }, [])


    return (
        <Stack backgroundColor={"#fff"} w="100%" height={"100%"}>
            <Default title="Top sản phẩm bán chạy" leftButton />
            <ScrollView contentContainerStyle={{ paddingBottom: 50 }} showsVerticalScrollIndicator={false}>
                {data.map((item, index) =>
                    <TouchableOpacity onPress={() => navigation?.navigate("ProductDetailScreen", { id: item.id })}>
                        <Row key={index} space={2} mx={2} flex={1} alignItems="center">
                            {item?.image_ids && item?.image_ids?.length > 0 ?
                                <ImageView id={item.image_ids[0]} style={{ width: 131, height: 131, borderRadius: 4, resizeMode: 'cover' }} />
                                :
                                <Image source={Images.imageDefault} style={{ width: 131, height: 131, borderRadius: 4, resizeMode: 'cover' }} />
                            }
                            <Stack flex={1} space={1}>
                                <Text style={fontStyles.txtNormal} numberOfLines={2}>{item.name}</Text>
                                <Text numberOfLines={1} style={fontStyles.sub}>SKU: {item.sku}</Text>
                                <Row space={1}>
                                    <IconBase name="money" color={Colors.semantic[6]} size={16} />
                                    <Text style={fontStyles.txtPrice}>{priceFormatter(Number(item.total_revenue))}</Text>
                                </Row>
                            </Stack>
                        </Row>
                    </TouchableOpacity>
                )}
            </ScrollView>
        </Stack>
    );
})