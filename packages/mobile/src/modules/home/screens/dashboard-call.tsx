import { Colors, fontStyles } from "app-assets";
import { ConvertSecondToTime } from "app-common";
import { Default } from "app-component";
import { useStores } from "app-store";
import { StatisticsAPI } from "core-server";
import { observer } from "mobx-react";
import { Row, Stack } from "native-base";
import * as React from 'react';
import { ScrollView, Text } from "react-native";

interface IProps {
    navigation: any;
}
export const DashboardCallScreen = observer(({ navigation }: IProps) => {
    const [data, setData] = React.useState<any[]>([]);
    const { uiStore } = useStores();
    const getData = async () => {
        uiStore.showLoading()
        let res = await StatisticsAPI.callHistory()
        uiStore.hideLoading()
        if (res.Status)
            setData(res.Data.data)
    }

    React.useMemo(() => {
        getData();
    }, [])


    return (
        <Stack backgroundColor={"#fff"} w="100%" height={"100%"}>
            <Default title="Thống kê cuộc gọi" leftButton />
            <ScrollView contentContainerStyle={{ paddingHorizontal: 12, paddingBottom: 50 }} showsVerticalScrollIndicator={false}>
                <Stack>
                    {(!data || data?.length == 0) &&
                        <Text>Không có thống kê cuộc gọi</Text>
                    }
                    {data &&
                        <Stack mt={3}>
                            <Row flex={1}>
                                <Text style={[fontStyles.sub, { flex: 6 }]}>Tên</Text>
                                <Text style={[fontStyles.sub, { flex: 3 }]}>Hôm nay</Text>
                                <Text style={[fontStyles.sub, { flex: 2 }]}>Tuần này</Text>
                            </Row>
                            {data.map((item, index) =>
                                <Row key={item.user_id} flex={1} borderBottomWidth={1} borderBottomColor={Colors.neutral[3]} py={3}>
                                    <Text style={[fontStyles.txtNormal, { flex: 6 }]}>{item.fullname}</Text>
                                    <Text style={[fontStyles.txtNormal, { flex: 3 }]}>{ConvertSecondToTime(Number(item.duration_today))}</Text>
                                    <Text style={[fontStyles.txtNormal, { flex: 2 }]}>{ConvertSecondToTime(Number(item.duration))}</Text>
                                </Row>
                            )}
                        </Stack>
                    }
                </Stack>
            </ScrollView>
        </Stack >
    );
})