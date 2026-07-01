import { Colors, fontStyles } from "app-assets";
import { DV_WIDTH } from "app-common";
import { Default, IconBase } from "app-component";
import { observer } from "mobx-react";
import { Stack, Text } from "native-base";
import * as React from 'react';
import { TouchableOpacity, View } from "react-native";
import styles from "./styles/menu-report";

let dataMenuReport = [
    {
        key: 1,
        route: 'ReportRevenueProductScreen',
        title: 'Bán hàng theo sản phẩm',
        icon: 'product-outline',
        color: Colors.primary[1],
    },
    {
        key: 0,
        route: 'ReportRevenueScreen',
        title: 'Doanh thu',
        icon: 'bill-outline',
        color: Colors.primary[1],
    },
]

interface IProps {
    navigation: any
}
export const MenuReportScreen = observer(({ navigation }: IProps) => {
    const onNavigate = (item) => {
        navigation.navigate(item.route)
    }
    return (
        <View style={styles.container}>
            <Default title="Báo cáo" leftButton />
            <Stack style={{ flexDirection: 'row', flexWrap: 'wrap', marginTop: 12, }}>
                {dataMenuReport.map((item, index) =>
                    <TouchableOpacity key={index}
                        onPress={() => onNavigate(item)}
                        style={{
                            paddingVertical: 8,
                            alignItems: 'center',
                            justifyContent: 'center',
                            marginBottom: 12,
                            width: (DV_WIDTH - 24 - 12 * 3) / 4,
                            // backgroundColor: Colors.background2[2],
                            marginLeft: 12,
                            borderRadius: 8,
                            height: 70,
                        }}
                    >
                        <IconBase name={item.icon} size={30} color={item.color} />
                        <View style={{ width: (DV_WIDTH - 24 - 12 * 3) / 4, height: 60, }}>
                            <Text numberOfLines={2} style={[fontStyles.sub, { textAlign: 'center', marginTop: 4 }]}>{item.title}</Text>
                        </View>
                    </TouchableOpacity>
                )}
            </Stack>
        </View>
    );
})