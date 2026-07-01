import { NavigationContext } from "@react-navigation/native";
import { Colors, fontStyles, Images } from "app-assets";
import { IconBase } from "app-component";
import { formatMoney } from "core-common";
import { ReportAPI } from "core-server";
import { observer } from "mobx-react";
import moment from "moment";
import { Row, ScrollView, Stack } from "native-base";
import * as React from 'react';
import { ActivityIndicator, DeviceEventEmitter, Image, Text, TouchableOpacity } from "react-native";
import { ImageView } from "../../components";


interface IProps {
}
export const ProductBestSale = observer(({ }: IProps) => {
    const navigation = React.useContext(NavigationContext);
    let [isLoading, setLoading] = React.useState(false);
    const [data, setData] = React.useState<any>([])


    const getData = async () => {
        setLoading(true)
        let param = {
            start_date: moment().startOf('month').format('YYYY-MM-DD'),
            end_date: moment().endOf('month').format('YYYY-MM-DD'),
        }
        let res = await ReportAPI.productsBestSale(param)
        setLoading(false)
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
        let eventRefreshAddress = DeviceEventEmitter.addListener("refreshDashboard", () => {
            getData();
        })
        return () => {
            eventRefreshAddress.remove()
        }
    }, [])


    return (
        <Stack>
            <Row justifyContent={"space-between"} alignItems="center" px={3}>
                <Text style={fontStyles.titleLarge}>Sản phẩm bán chạy(Tháng này)</Text>
                <TouchableOpacity onPress={() => navigation?.navigate('TopProductsScreen')}>
                    <Text style={fontStyles.primary}>Xem thêm</Text>
                </TouchableOpacity>
            </Row>
            {isLoading &&
                <Stack left={0} right={0} bottom={0} top={0} justifyContent="center" alignItems={"center"}
                    position={"absolute"} backgroundColor="rgba(255,255,255,0.5)">
                    <ActivityIndicator size={"large"} />
                </Stack>
            }
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                {data.slice(0, 5).map((item, index) =>
                    <TouchableOpacity onPress={() => navigation?.navigate("ProductDetailScreen", { id: item.id })}>
                        <Stack width={131} key={index} ml={3} my={3} shadow={1} backgroundColor="#fff" borderColor={Colors.neutral[3]} borderRadius={4}>
                            {item?.image_ids && item?.image_ids?.length > 0 ?
                                <ImageView id={item.image_ids[0]} style={{ width: 131, height: 131, borderRadius: 4, resizeMode: 'cover' }} />
                                :
                                <Image source={Images.imageDefault} style={{ width: 131, height: 131, borderRadius: 4, resizeMode: 'cover' }} />
                            }
                            <Stack p={2} space={1}>
                                <Stack height={9}>
                                    <Text style={fontStyles.txtNormal} numberOfLines={2}>{item.name}</Text>
                                </Stack>
                                <Text numberOfLines={1} style={fontStyles.sub}>SKU: {item.sku}</Text>
                                <Row space={1}>
                                    <IconBase name="money" color={Colors.semantic[6]} size={16} />
                                    <Text style={fontStyles.txtPrice}>{formatMoney(Number(item.total_revenue))}</Text>
                                </Row>
                            </Stack>
                        </Stack>
                    </TouchableOpacity>
                )}
            </ScrollView>
        </Stack>
    );
})