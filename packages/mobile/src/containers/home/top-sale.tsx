import { NavigationContext } from "@react-navigation/native";
import { Colors, fontStyles, Images } from "app-assets";
import { DV_WIDTH, priceFormatter } from "app-common";
import { IconBase } from "app-component";
import { StatisticsAPI } from "core-server";
import { observer } from "mobx-react";
import { Row, Stack } from "native-base";
import * as React from 'react';
import { ActivityIndicator, DeviceEventEmitter, Image, Text, TouchableOpacity } from "react-native";


interface IProps {
}
export const TopSale = observer(({ }: IProps) => {
    const navigation = React.useContext(NavigationContext);
    let [isLoading, setLoading] = React.useState(false);
    const [data, setData] = React.useState<any>([])
    const getData = async () => {
        setLoading(true)
        let res = await StatisticsAPI.topSale()
        setLoading(false)
        if (res.Status) {
            setData(res.Data.data);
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
        <Stack mb={5}>
            <Row justifyContent={"space-between"} alignItems="center" px={3}>
                <Text style={fontStyles.titleLarge}>Xếp hạng tháng này</Text>
                <TouchableOpacity onPress={() => navigation?.navigate('TopSaleScreen')}>
                    <Text style={fontStyles.primary}>Xem thêm</Text>
                </TouchableOpacity>
            </Row>
            {isLoading &&
                <Stack left={0} right={0} bottom={0} top={0} justifyContent="center" alignItems={"center"}
                    position={"absolute"} backgroundColor="rgba(255,255,255,0.5)">
                    <ActivityIndicator size={"large"} />
                </Stack>
            }
            {data.length === 0 &&
                <Stack justifyContent={"center"} alignItems="center">
                    <Image source={Images.emptyRanking} style={{ width: 90, height: 90 }} />
                    <Text style={fontStyles.sub}>Vị trí vẫn sẵn sàng dành cho bạn</Text>
                </Stack>
            }
            {data.length > 0 &&
                <Row px={3} flex={1} justifyContent={"center"}>
                    <Row flex={1} alignItems="flex-end" justifyContent={"space-between"}>

                        <Stack space={1} width={(DV_WIDTH - 24) / 6 * 1.3} alignItems="center">
                            {data.length > 1 &&
                                <Stack space={1} width={(DV_WIDTH - 24) / 6 * 1.3} alignItems="center">
                                    <IconBase name="crown" size={16} color={Colors.neutral[3]} />
                                    <Stack style={{
                                        width: (DV_WIDTH - 24) / 6 * 1.3, height: (DV_WIDTH - 24) / 6 * 1.3, borderRadius: (DV_WIDTH - 24) / 6 * 1.3 / 2,
                                        borderWidth: 1, borderColor: Colors.primary[1],
                                        alignItems: 'center', justifyContent: 'center'
                                    }}>
                                        <Image source={data[1].avatar ? { uri: data[1].avatar } : Images.avatarDefault1}
                                            style={{
                                                width: (DV_WIDTH - 24) / 6 * 1.3, height: (DV_WIDTH - 24) / 6 * 1.3, borderRadius: (DV_WIDTH - 24) / 6 / 2 * 1.3,
                                            }} />
                                    </Stack>
                                    <Stack space={1} justifyContent="center" alignItems={"center"}>
                                        <Text style={fontStyles.txtNormal} numberOfLines={2}>{data[1].fullname}</Text>
                                        <Row space={1}>
                                            <IconBase name="money" color={Colors.semantic[6]} size={16} />
                                            <Text style={fontStyles.txtPrice}>{priceFormatter(Number(data[1].revenue))}</Text>
                                        </Row>
                                    </Stack>
                                </Stack>
                            }
                        </Stack>
                        <Stack space={1} width={(DV_WIDTH - 24) / 6 * 2} mx={3} alignItems="center">
                            {data.length > 0 &&
                                <Stack space={1} width={(DV_WIDTH - 24) / 6 * 2} mx={3} alignItems="center">
                                    <IconBase name="crown" size={20} color={Colors.semantic[3]} />
                                    <Stack style={{
                                        width: (DV_WIDTH - 24) / 6 * 2, height: (DV_WIDTH - 24) / 6 * 2, borderRadius: (DV_WIDTH - 24) / 6 * 2 / 2,
                                        borderWidth: 1, borderColor: Colors.primary[1],
                                        alignItems: 'center', justifyContent: 'center'
                                    }}>
                                        <Image source={data[0].avatar ? { uri: data[0].avatar } : Images.avatarDefault1}
                                            style={{
                                                width: (DV_WIDTH - 24) / 6 * 2, height: (DV_WIDTH - 24) / 6 * 2, borderRadius: (DV_WIDTH - 24) / 6 * 2 / 2,
                                            }} />
                                    </Stack>
                                    <Stack space={1} justifyContent="center" alignItems={"center"}>
                                        <Text style={fontStyles.txtNormal} numberOfLines={2}>{data[0].fullname}</Text>
                                        <Row space={1}>
                                            <IconBase name="money" color={Colors.semantic[6]} size={16} />
                                            <Text style={fontStyles.txtPrice}>{priceFormatter(Number(data[0].revenue))}</Text>
                                        </Row>
                                    </Stack>
                                </Stack>
                            }
                        </Stack>
                        <Stack space={1} width={(DV_WIDTH - 24) / 6 * 1.3} alignItems="center">
                            {data.length > 2 &&
                                <Stack space={1} width={(DV_WIDTH - 24) / 6 * 1.3} alignItems="center">
                                    <IconBase name="crown" size={16} color={Colors.semantic[6]} />
                                    <Stack style={{
                                        width: (DV_WIDTH - 24) / 6 * 1.3, height: (DV_WIDTH - 24) / 6 * 1.3, borderRadius: (DV_WIDTH - 24) / 6 * 1.3 / 2,
                                        borderWidth: 1, borderColor: Colors.primary[1],
                                        alignItems: 'center', justifyContent: 'center'
                                    }}>
                                        <Image source={data[2].avatar ? { uri: data[2].avatar } : Images.avatarDefault1}
                                            style={{
                                                width: (DV_WIDTH - 24) / 6 * 1.3, height: (DV_WIDTH - 24) / 6 * 1.3, borderRadius: (DV_WIDTH - 24) / 6 / 2 * 1.3,
                                            }} />
                                    </Stack>
                                    <Stack space={1} justifyContent="center" alignItems={"center"}>
                                        <Text style={fontStyles.txtNormal} numberOfLines={2}>{data[2].fullname}</Text>
                                        <Row space={1}>
                                            <IconBase name="money" color={Colors.semantic[6]} size={16} />
                                            <Text style={fontStyles.txtPrice}>{priceFormatter(Number(data[2].revenue))}</Text>
                                        </Row>
                                    </Stack>
                                </Stack>
                            }
                        </Stack>
                    </Row>
                </Row>
            }
        </Stack >
    );
})