import { NavigationContext } from "@react-navigation/native";
import { Colors, fontStyles } from "app-assets";
import { ConvertSecondToTime } from "app-common";
import { StatisticsAPI } from "core-server";
import { observer } from "mobx-react";
import { Row, Stack } from "native-base";
import * as React from 'react';
import { ActivityIndicator, DeviceEventEmitter, Text, TouchableOpacity } from "react-native";


interface IProps {
}
export const DashboardCallHistory = observer(({ }: IProps) => {
    let [isLoading, setLoading] = React.useState(false);
    const navigation = React.useContext(NavigationContext);
    const [data, setData] = React.useState<any[]>([]);
    const getData = async () => {
        setLoading(true)
        let res = await StatisticsAPI.callHistory()
        setLoading(false)
        if (res.Status)
            setData(res.Data.data)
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
                <Text style={fontStyles.titleLarge}>Thống kê cuộc gọi</Text>
                <TouchableOpacity onPress={() => {
                    navigation?.navigate('DashboardCallScreen');
                }}>
                    <Text style={fontStyles.primary}>Xem thêm</Text>
                </TouchableOpacity>
            </Row>
            {isLoading &&
                <Stack left={0} right={0} bottom={0} top={0} justifyContent="center" alignItems={"center"}
                    position={"absolute"} backgroundColor="rgba(255,255,255,0.5)">
                    <ActivityIndicator size={"large"} />
                </Stack>
            }
            <Stack px={3}>
                {(!data || data?.length == 0) &&
                    <Text>Không có thống kê cuộc gọi</Text>
                }
                {data && data.length > 0 &&
                    <Stack mt={3}>
                        <Row flex={1}>
                            <Text style={[fontStyles.sub, { flex: 6 }]}>Tên</Text>
                            <Text style={[fontStyles.sub, { flex: 3 }]}>Hôm nay</Text>
                            <Text style={[fontStyles.sub, { flex: 2 }]}>Tuần này</Text>
                        </Row>
                        {data.slice(0, 5).map((item, index) =>
                            <Row key={item.user_id} flex={1} borderBottomWidth={1} borderBottomColor={Colors.neutral[3]} py={3}>
                                <Text style={[fontStyles.txtNormal, { flex: 6 }]}>{item.fullname}</Text>
                                <Text style={[fontStyles.txtNormal, { flex: 3 }]}>{ConvertSecondToTime(Number(item.duration_today))}</Text>
                                <Text style={[fontStyles.txtNormal, { flex: 2 }]}>{ConvertSecondToTime(Number(item.duration))}</Text>
                            </Row>
                        )}
                    </Stack>
                }
            </Stack>
        </Stack>
    );
})