import { Colors, fontStyles } from "app-assets";
import { currencyFormat, tronLog } from "app-common";
import { CURRENCY_MONEY, dataDateRangeFilter, TYPE_DATE, typeDateData } from "core-assets";
import { OverviewData } from "core-modules";
import { DashboardAPI } from "core-server";
import { observer } from "mobx-react";
import moment from "moment";
import { Row, Stack } from "native-base";
import * as React from 'react';
import { ActivityIndicator, DeviceEventEmitter, Text, TouchableOpacity } from "react-native";
import Icon from "react-native-vector-icons/Ionicons";
import { ModalDateFilter } from "./modal-date-filter";
interface IDataProps {
    bill_done_amount: number;
    canceled_order_count: number;
    pending_confirmation_order_count: number;
    order_count: number;
    total_order_amount: number;
}

interface IProps {
    navigation: any;
    showActionDetail?: boolean;
    typeDate?: TYPE_DATE;
    callBackDateType: (value: TYPE_DATE) => void;
    isShowPrice?: boolean;
}
export const DashboardOrderHome = observer(({ callBackDateType, typeDate, navigation, showActionDetail, isShowPrice }: IProps) => {
    const modalRef = React.useRef<any>(null)
    let [overviewData, setData] = React.useState<OverviewData>()
    let [fromDate, setFromDate] = React.useState<number>(moment().startOf('month').valueOf());
    let [toDate, setToDate] = React.useState<number>(moment().endOf('month').valueOf());
    let [type, setType] = React.useState<TYPE_DATE>(TYPE_DATE.IN_MONTH);
    let [typeStr, setTypeStr] = React.useState<string | undefined>(typeDateData.find(x => x.type == TYPE_DATE.IN_MONTH)?.name);
    let typeRef = React.useRef<any>(null);
    let [isLoading, setLoading] = React.useState(false);
    const getData = async (fromParam?: number, toParam?: number) => {
        setLoading(true)
        let from = fromParam || fromDate;
        let to = toParam || toDate;

        let param = {
            start_date: moment(from).format('YYYY-MM-DD'),
            end_date: moment(to).add(1, 'day').format('YYYY-MM-DD')
        }
        let res = await DashboardAPI.getOverview(param);
        if (res.Status) {
            setData(res.Data.data)
        }
        setLoading(false)
    }

    React.useMemo(() => {
        typeRef.current = TYPE_DATE.IN_MONTH
        getData();
        let eventRefreshAddress = DeviceEventEmitter.addListener("refreshDashboard", () => {
            let result = dataDateRangeFilter.find(x => x.type == typeRef.current);
            if (result)
                getData(result.fromDate.valueOf(), result.toDate.valueOf())
            setTypeStr(typeDateData.find(x => x.type == typeRef.current)?.name)
        })
        return () => {
            eventRefreshAddress.remove()
        }
    }, [])


    React.useMemo(() => {
        if (!typeDate) return;
        let result = dataDateRangeFilter.find(x => x.type == typeDate);
        if (result) {
            getData(result.fromDate.valueOf(), result.toDate.valueOf())
            setFromDate(result.fromDate.valueOf())
            setToDate(result.toDate.valueOf())
            setType(typeDate)
            setTypeStr(typeDateData.find(x => x.type == typeDate)?.name)
            tronLog('typeDate', typeDate)
        }
    }, [typeDate])

    const onCallBack = (fromDate, toDate, dateType) => {
        setFromDate(fromDate.valueOf())
        setToDate(toDate.valueOf())
        setType(dateType)
        setTypeStr(typeDateData.find(x => x.type == dateType)?.name)
        getData(fromDate, toDate);
        callBackDateType(dateType)
        typeRef.current = dateType;
    }

    return (
        <Stack>
            <Stack m={3} p={3} shadow={1} backgroundColor="#fff" borderRadius={4}>
                <Row justifyContent={"space-between"}>
                    <TouchableOpacity style={{ flexDirection: 'row' }}
                        onPress={() => modalRef.current.open()}
                    >
                        <Text>Thực thu {typeStr ? typeStr?.toLocaleLowerCase() : `${moment(fromDate).format('DD/MM/YYYY')} - ${moment(toDate).format('DD/MM/YYYY')}`}</Text>
                        <Icon name="chevron-down-sharp" size={16} />
                    </TouchableOpacity>
                    {showActionDetail &&
                        <TouchableOpacity onPress={() => navigation.navigate("DetailDashboardOrderScreen", { type: type })}>
                            <Row space={1}>
                                <Text style={fontStyles.primarySmall}>Chi tiết</Text>
                                <Icon name="chevron-forward-sharp" size={16} color={Colors.primary[1]} />
                            </Row>
                        </TouchableOpacity>
                    }
                </Row>
                <Stack mt={2}>
                    <Text style={fontStyles.titleVeryLarge}>{currencyFormat(overviewData?.real_revenue?.value || 0)} {CURRENCY_MONEY.VND}</Text>
                </Stack>
                <Row mt={5} justifyContent={"space-between"}>
                    <Stack width={77}>
                        <Text style={fontStyles.sub}>Số đơn bán</Text>
                        <Text style={fontStyles.titleLarge}>{overviewData?.order?.total || 0}</Text>
                    </Stack>
                    <Stack width={77} >
                        <Text style={fontStyles.sub}>Contact mới</Text>
                        <Row alignItems={"flex-end"}>
                            <Text style={fontStyles.titleLarge}>{overviewData?.contact?.total || 0} </Text>
                            <Stack pb={0.5}>
                                <Text style={[fontStyles.verySmallSub, { color: Colors.neutral[5] }]}></Text>
                            </Stack>
                        </Row>

                    </Stack>
                    <Stack width={77}>
                        <Text style={fontStyles.sub}>Số phút gọi</Text>
                        <Text style={fontStyles.titleLarge}>{overviewData?.call?.value || 0}</Text>
                    </Stack>
                </Row>

                {isLoading &&
                    <Stack left={0} right={0} bottom={0} top={0} justifyContent="center" alignItems={"center"}
                        position={"absolute"} backgroundColor="rgba(255,255,255,0.5)">
                        <ActivityIndicator size={"large"} />
                    </Stack>
                }

            </Stack>
            {/* {isShowPrice &&
                <Row px={3} mb={3} justifyContent={"space-between"} space={3}>
                    <Stack borderRadius={4} backgroundColor={Colors.background2[4]} px={3} py={2} flex={1} style={{ height: 60 }}>
                        <Text style={fontStyles.txtNeutral2}>Nợ ({CURRENCY_MONEY.VND})</Text>
                        <Text style={fontStyles.txtOrangeLarge}>{currencyFormat(parseInt(String(data?.total_order_amount || 0)) - (data?.bill_done_amount || 0))}</Text>
                    </Stack>
                    <Stack borderRadius={4} backgroundColor={Colors.background2[4]} px={3} py={2} flex={1} style={{ height: 60 }}>
                        <Text style={fontStyles.txtNeutral2}>Tổng giá trị ({CURRENCY_MONEY.VND})</Text>
                        <Text style={fontStyles.titlePrimaryLarge}>{data?.total_order_amount ? currencyFormat(parseInt(String(data.total_order_amount))) : 0}</Text>
                    </Stack>
                </Row>
            } */}
            <ModalDateFilter ref={modalRef} callBack={onCallBack} dateType={type} />
        </Stack>
    );
})