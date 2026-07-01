import { Colors, fontStyles } from "app-assets";
import { currencyFormat } from "app-common";
import { BaseList, Default } from "app-component";
import { CURRENCY_MONEY, dataDateRangeFilter, TYPE_DATE } from 'core-assets';
import { ListOrderProvider } from "core-modules";
import { observer } from "mobx-react";
import moment from "moment";
import { Row, Stack, Text } from "native-base";
import * as React from 'react';
import { TouchableOpacity, View } from "react-native";
import { DashboardOrderHome } from "../../../containers/home/dashboard-order-home";
import styles from "./styles/detail-dashboard-order";

interface IProps {
    navigation: any;
    route: any;
}
export const DetailDashboardOrderScreen = observer(({ navigation, route }: IProps) => {
    let typeDate = route.params.type;
    const [dateType, setDateType] = React.useState<TYPE_DATE>(typeDate);
    let provider = React.useMemo(() => {
        let p = new ListOrderProvider();
        return p;
    }, [])

    React.useMemo(() => {
        let result = dataDateRangeFilter.find(x => x.type === dateType);
        provider.filter = {
            ...provider.filter,
            start_date: moment(result?.fromDate).format('YYYY-MM-DD'),
            end_date: moment(result?.toDate).format('YYYY-MM-DD'),
        }
        provider.refreshData();
    }, [dateType])

    const renderItem = (item) => {
        return <TouchableOpacity onPress={() => navigation.navigate('DetailOrderScreen', { id: item.id })}>
            <Stack p={3} space={1} borderBottomWidth={1} borderBottomColor={Colors.neutral[3]}>
                <Row justifyContent={"space-between"}>
                    <Row alignItems={"center"} space={1}>
                        <Text style={fontStyles.title}>#{item.code}</Text>
                    </Row>
                    <Text style={fontStyles.title}>Đã thu: {currencyFormat(parseInt(item.total_bill_done_amount))} {CURRENCY_MONEY.VND}</Text>
                </Row>

                <Row justifyContent={"space-between"}>
                    <Text style={fontStyles.sub}>Tổng: <Text style={fontStyles.primarySmall}>{currencyFormat(item.value_total)} {CURRENCY_MONEY.VND}</Text></Text>
                    {item.status === 'CANCELED' ?
                        <Text style={fontStyles.txtError}>Đã hủy</Text>
                        :
                        <>
                            {(parseInt(item.value_total) - parseInt(item.total_bill_done_amount) === 0) ?
                                <Text style={fontStyles.subBlack}>Đơn hàng đã thanh toán hết</Text>
                                :
                                <Text style={fontStyles.sub}>Nợ: <Text style={fontStyles.subOrange}>{currencyFormat(parseInt(item.value_total) - parseInt(item.total_bill_done_amount))} {CURRENCY_MONEY.VND}</Text></Text>
                            }
                        </>
                    }

                </Row>
                <Text style={fontStyles.sub}>Ngày tạo: {moment(item.created_at).format('HH:mm DD/MM/YYYY')}</Text>
            </Stack>
        </TouchableOpacity>
    }

    let result = dataDateRangeFilter.find(x => x.type === dateType);

    return (
        <View style={styles.container}>
            <Default title="Chi tiết" leftButton />
            <DashboardOrderHome navigation={navigation} typeDate={typeDate} callBackDateType={(value) => setDateType(value)} isShowPrice />
            <Stack px={3}>
                <Text style={fontStyles.titleLarge}>Các đơn hàng {result?.name.toLocaleLowerCase()}</Text>
            </Stack>
            <BaseList dataProvider={provider}
                renderItem={({ item }) => renderItem(item)} />
        </View>
    );
})