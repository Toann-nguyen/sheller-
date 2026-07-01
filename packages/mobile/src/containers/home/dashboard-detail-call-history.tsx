import { NavigationContext } from "@react-navigation/native";
import { Colors, fontStyles } from "app-assets";
import { IconBase } from "app-component";
import { typeDateData, TYPE_DATE } from "core-assets";
import { StatisticsAPI } from "core-server";
import { observer } from "mobx-react";
import moment from "moment";
import { Row, Stack } from "native-base";
import * as React from 'react';
import { Text, TouchableOpacity } from "react-native";
import Icon from 'react-native-vector-icons/Ionicons';
import { ModalDateFilter } from "./modal-date-filter";

interface IProps {
}
export const DashBoardDetailCallHistory = observer(({ }: IProps) => {
    const navigation = React.useContext(NavigationContext);
    const modalRef = React.useRef<any>(null)
    let [fromDate, setFromDate] = React.useState<number>(moment().startOf('week').valueOf());
    let [toDate, setToDate] = React.useState<number>(moment().endOf('week').valueOf());
    let [type, setType] = React.useState<TYPE_DATE>(TYPE_DATE.WEEKDAY);
    let [typeStr, setTypeStr] = React.useState<string | undefined>(typeDateData.find(x => x.type == TYPE_DATE.WEEKDAY)?.name);
    let typeRef = React.useRef<any>(null);

    const [data, setData] = React.useState<any>();
    const getData = async (fromParam?: number, toParam?: number) => {
        let from = fromParam || fromDate;
        let to = toParam || toDate;
        let res = await StatisticsAPI.callDetailHistory(moment(from).format('YYYY-MM-DD'), moment(to).format('YYYY-MM-DD'))
        if (res.Status)
            setData(res.Data.data)
    }

    React.useMemo(() => {
        getData();
    }, [])

    const onCallBack = (fromDate, toDate, dateType) => {
        setFromDate(fromDate.valueOf())
        setToDate(toDate.valueOf())
        setType(dateType)
        setTypeStr(typeDateData.find(x => x.type == dateType)?.name)
        getData(fromDate, toDate);
        typeRef.current = dateType;
    }

    let callSuccess = data?.call_types.find(x => x.call_status === "END");

    return (
        <Stack mb={5}>
            <Row justifyContent={"space-between"} px={3}>
                <TouchableOpacity style={{ flexDirection: 'row' }}
                    onPress={() => modalRef.current.open()}
                >
                    <Text style={fontStyles.titleLarge}>Cuộc gọi {typeStr ? typeStr?.toLocaleLowerCase() : `${moment(fromDate).format('DD/MM/YYYY')} - ${moment(toDate).format('DD/MM/YYYY')}`}</Text>
                    <Icon name="chevron-down-sharp" size={16} />
                </TouchableOpacity>

            </Row>

            <Stack px={3}>
                {(!data || data?.length == 0) &&
                    <Text>Không có thống kê cuộc gọi</Text>
                }
                {data &&
                    <Row mt={3} space={3}>
                        <Stack space={1} borderRadius={4} flex={1} p={3} borderWidth={1} borderColor={Colors.neutral[3]}>
                            <Row alignItems={"center"} space={1}>
                                <IconBase name="call-outline" size={16} color={Colors.primary[1]} />
                                <Row alignItems={"center"}>
                                    <Text style={fontStyles.primary}>{callSuccess?.call_status_count || 0}</Text>
                                    <Text style={fontStyles.title}>/{data?.total_calls}</Text>
                                </Row>
                            </Row>
                            <Text style={fontStyles.txtNeutral2}>Cuộc gọi thành công</Text>
                        </Stack>
                        <Stack space={1} borderRadius={4} flex={1} p={3} borderWidth={1} borderColor={Colors.neutral[3]}>
                            <Row alignItems={"center"} space={1}>
                                <IconBase name="clock-outline" size={16} color={Colors.primary[1]} />
                                <Text style={fontStyles.primary}>{Math.round(data?.duration / 60)}</Text>
                            </Row>
                            <Text style={fontStyles.txtNeutral2}>Phút gọi thoại</Text>
                        </Stack>
                    </Row>
                }
            </Stack>
            <ModalDateFilter ref={modalRef} callBack={onCallBack} dateType={type} />
        </Stack>
    );
})