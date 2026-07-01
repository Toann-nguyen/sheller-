import { NavigationContext } from "@react-navigation/native";
import { Colors, fontStyles } from "app-assets";
import { ButtonBase, ButtonOutline, CheckBoxOutline } from "app-component";
import { useStores } from "app-store";
import { TYPE_DATE } from "core-assets";
import { ContactAPI, StatisticsAPI } from "core-server";
import { observer } from "mobx-react";
import { Row, Stack } from "native-base";
import * as React from 'react';
import { ActivityIndicator, Alert, DeviceEventEmitter, ScrollView, Text, TouchableOpacity } from "react-native";
import ReactNativeModal from "react-native-modal";
import Icon from "react-native-vector-icons/Ionicons";

interface IProps {
}
export const LevelTarget = observer(({ }: IProps) => {
    const navigation = React.useContext(NavigationContext);
    const { settingStore } = useStores();
    const [isVisibleSettings, setVisibleSetting] = React.useState<boolean>(false)
    const [data, setData] = React.useState<any>([])
    const [dataLevelSelect, setDataLevelSelect] = React.useState<any>([])
    const [dataWithLevelId, setDataWithLevelId] = React.useState<any>([])
    let [isLoading, setLoading] = React.useState(false);
    const [levelStatus, setLevelStatus] = React.useState<any[]>([])

    React.useEffect(() => {
        ContactAPI.listStatusContact({ is_get_all: 1 }).then((res) => {
            if (res.Status)
                setLevelStatus(res.Data.data);
        })
    }, [])
    const getData = async () => {
        setLoading(true)
        let res = await StatisticsAPI.levelTarget()
        setLoading(false)
        if (res.Status) {
            if (!settingStore.showLevelDashboard || settingStore.showLevelDashboard.length === 0) {
                settingStore.showLevelDashboard = res.Data.data?.level_counter.map(x => x.id).slice(0, 5)
            }
            setData(res.Data.data?.level_counter);
            showData(res.Data.data?.level_counter);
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

    const onShow = () => {
        settingStore.showLevelDashboard = dataLevelSelect;
        setVisibleSetting(false)
        showData(data)
    }

    const onChange = (obj) => {
        if (dataLevelSelect.includes(obj.id)) {
            setDataLevelSelect([...dataLevelSelect.filter(x => x !== obj.id)])
        } else {
            if (dataLevelSelect.length === 5) {
                Alert.alert('Thông báo', "Chỉ được hiển thị tối đa 5 level")
                return;
            }
            setDataLevelSelect([...dataLevelSelect, obj.id])
        }
    }

    const showData = (dataParams) => {
        let temp: any = [];
        dataParams.map(item => {
            if (settingStore.showLevelDashboard && settingStore.showLevelDashboard.includes(item.id)) {
                temp.push(item);
            }
        })
        setDataWithLevelId(temp)
    }

    const onNavigate = (item) => {
        navigation?.navigate('BottomTabCare', {
            screen: 'ListContactScreen', params: {
                filter: {
                    levelId: item.id,
                    dateType: TYPE_DATE.TODAY
                }
            }
        });
    }

    return (
        <Stack mb={5}>
            <Row justifyContent={"space-between"} alignItems="center" px={3}>
                <Text style={fontStyles.titleLarge}>Được giao hôm nay</Text>
                <TouchableOpacity onPress={() => {
                    setVisibleSetting(true)
                    setDataLevelSelect(settingStore.showLevelDashboard)
                }}>
                    <Text style={fontStyles.primary}>Thiết lập</Text>
                </TouchableOpacity>
            </Row>
            {isLoading &&
                <Stack left={0} right={0} bottom={0} top={0} justifyContent="center" alignItems={"center"}
                    position={"absolute"} backgroundColor="rgba(255,255,255,0.5)">
                    <ActivityIndicator size={"large"} />
                </Stack>
            }
            <Stack>
                {(!settingStore.showLevelDashboard || settingStore.showLevelDashboard.length === 0) &&
                    <Stack px={3}>
                        <Text style={fontStyles.sub}>Bạn chưa thiết lập hiển thị</Text>
                    </Stack>
                }
                {settingStore.showLevelDashboard && dataWithLevelId.length === 0 &&
                    <Stack px={3}>
                        <Text style={fontStyles.sub}>Không có dữ liệu để hiển thị</Text>
                    </Stack>
                }
                {settingStore.showLevelDashboard && dataWithLevelId.map((item, index) =>
                    <TouchableOpacity onPress={() => onNavigate(item)}>
                        <Row key={item.id} mx={3} flex={1} alignItems="center" borderBottomWidth={1} borderBottomColor={Colors.neutral[3]} py={2}>
                            <Row space={2} flex={1} alignItems="center">
                                <Icon name="person-outline" size={16} color={Colors.primary[1]} />
                                <Text numberOfLines={1} style={[fontStyles.txtNormal, { width: "70%" }]}>{item.name}</Text>
                            </Row>
                            <Row>
                                <Text style={fontStyles.title}>{item.count}</Text>
                                <Icon name="chevron-forward" size={18} color={Colors.neutral[2]} />
                            </Row>
                        </Row>
                    </TouchableOpacity>
                )}
            </Stack>
            <ReactNativeModal isVisible={isVisibleSettings}>
                <Stack backgroundColor={"#fff"} borderRadius={4}>
                    <Stack p={3}>
                        <Text style={fontStyles.title}>Thiết lập hiển thị</Text>
                    </Stack>
                    <ScrollView style={{ height: '50%' }}>
                        {levelStatus.map((item) =>
                            <Stack px={3} space={2} mb={3} flex={1} key={item.id}>
                                <Stack>
                                    <Text style={fontStyles.title}>{item.name}</Text>
                                </Stack>
                                <Stack space={2} pl={3}>
                                    {item.levels?.map((obj) =>
                                        <Row flex={1} key={obj.id}>
                                            <CheckBoxOutline template="PRIMARY"
                                                isChecked={dataLevelSelect?.includes(obj.id)}
                                                onPress={() => onChange(obj)}
                                            />
                                            <Text style={[fontStyles.txtNormal, { flex: 1, color: dataLevelSelect?.includes(obj.id) ? Colors.primary[1] : Colors.neutral[1] }]}>
                                                {obj.name}
                                            </Text>
                                        </Row>
                                    )}
                                </Stack>
                            </Stack>
                        )}
                    </ScrollView>
                    <Row p={3} justifyContent="space-between">
                        <ButtonOutline
                            onPress={() => { setVisibleSetting(false) }}
                            label="Huỷ bỏ" template="RED" style={{ width: '48%' }} />
                        <ButtonBase label="Hiển thị" template="PRIMARY" style={{ width: '48%' }}
                            onPress={() => { onShow() }}
                        />
                    </Row>
                </Stack>
            </ReactNativeModal>
        </Stack >
    );
})