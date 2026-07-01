import { Colors, fontStyles, Images } from "app-assets";
import { getStatusBarHeight, priceFormatter } from "app-common";
import { IconBase } from "app-component";
import { useStores } from "app-store";
import { hitSlop } from "core-assets";
import { StatisticsAPI } from "core-server";
import { useCoreStores } from "core-store";
import { observer } from "mobx-react";
import moment from "moment";
import { Menu, Pressable, Row, Stack, View } from "native-base";
import * as React from 'react';
import { Animated, Image, PanResponder, Text, TouchableOpacity } from "react-native";
import Icon from "react-native-vector-icons/Ionicons";

export const dataDate = [
    {
        id: 0,
        name: 'Tháng này',
        fromDate: moment().startOf('month'),
        toDate: moment().endOf('month')
    },
    {
        id: 1,
        name: 'Tháng trước',
        fromDate: moment().add('month', -1).startOf('month'),
        toDate: moment().add('month', -1).endOf('month'),
    },
    {
        id: 2,
        name: '2 tháng trước',
        fromDate: moment().add('month', -2).startOf('month'),
        toDate: moment().add('month', -2).endOf('month'),
    },
    {
        id: 3,
        name: '3 tháng trước',
        fromDate: moment().add('month', -3).startOf('month'),
        toDate: moment().add('month', -3).endOf('month'),
    },
]

interface IProps {
    navigation: any;
}
export const TopSaleScreen = observer(({ navigation }: IProps) => {
    const { uiStore } = useStores();
    const { sessionStore } = useCoreStores();
    const [data, setData] = React.useState<any>([])
    const [date, setDate] = React.useState(dataDate[0])
    const [month, setMonth] = React.useState(moment())
    const [flingDirection, setFlingDirection] = React.useState<any>(null);

    const getData = async (monthParam?: any) => {
        let newMonth = monthParam || month;
        uiStore.showLoading();
        let param = {
            start_date: newMonth.startOf('month').format('YYYY-MM-DD'),
            end_date: newMonth.endOf('month').format('YYYY-MM-DD'),
        }
        let res = await StatisticsAPI.topSale(param)
        uiStore.hideLoading()
        if (res.Status) {
            setData(res.Data.data);
            setMonth(newMonth)
        }
    }

    React.useMemo(() => {
        getData();
    }, [])

    React.useEffect(() => {
        if (!flingDirection) return;
        let monthTemp = moment(month);
        if (flingDirection === "left") {
            if (moment(monthTemp.add('month', 1).format('MM/YYYY'), 'MM/YYYY').valueOf() > moment(moment().format('MM/YYYY'), 'MM/YYYY').valueOf())
                return;
            getData(month.add("month", 1));
        } else {
            getData(month.add("month", -1));
        }
    }, [flingDirection])

    const renderTitleDropdown = () => {
        return <Menu
            backgroundColor={'#393C41'}
            p={0}
            trigger={triggerProps => {
                return <Pressable hitSlop={hitSlop}
                    accessibilityLabel="More options menu" {...triggerProps}>
                    <Row>
                        <Text style={fontStyles.txtSubLink}>{date.name}</Text>
                        <Icon name={"chevron-down-outline"} size={16} color={Colors.semantic[5]} />
                    </Row>
                </Pressable>
            }}>
            {dataDate.filter(x => x.id !== date.id).map((item, index) =>
                <Menu.Item flexDirection={'row'}
                    px={0}
                    key={index}
                    onPress={() => setDate(item)}
                >
                    <Icon name="time-outline" size={16} color="#fff" />
                    <Text style={fontStyles.txtWhiteSub}>{item.name}</Text>
                </Menu.Item>
            )}
        </Menu>
    }

    const panResponder = React.useRef(
        PanResponder.create({
            onMoveShouldSetPanResponder: (evt, gestureState) => {
                return Math.abs(gestureState.dx) > 10;
            },
            onPanResponderGrant: (evt, gestureState) => {
                setFlingDirection(null);
            },
            onPanResponderRelease: (evt, gestureState) => {
                if (gestureState.vx > 0) {
                    setFlingDirection('right');
                } else if (gestureState.vx < 0) {
                    setFlingDirection('left');
                }
            },
        })
    ).current;

    let myRanking = data.find(x => x.id === sessionStore.profile?.id)
    let myRankingIndex = data.findIndex(x => x.id === sessionStore.profile?.id)


    return (
        <Stack backgroundColor={"#fff"} w="100%" height={"100%"}>
            <Row style={{ paddingTop: getStatusBarHeight(), height: 76, }} px={3} justifyContent="space-between" alignItems={"center"}>
                <TouchableOpacity hitSlop={hitSlop} style={{ width: 80 }}
                    onPress={() => navigation.goBack()}
                >
                    <Icon name={"chevron-back-outline"} size={22} color={Colors.neutral[1]} />
                </TouchableOpacity>
                <Text style={fontStyles.titleLarge}>Xếp hạng</Text>
                <View style={{ width: 80, justifyContent: 'flex-end', alignItems: 'flex-end' }}>
                    {/* {renderTitleDropdown()} */}
                    <Text>{month.format("MM/YYYY")}</Text>
                </View>
            </Row>
            <View {...panResponder.panHandlers} style={{ flex: 1 }}>
                <Animated.ScrollView contentContainerStyle={{ paddingBottom: 100 }} bounces={false} showsVerticalScrollIndicator={false}>
                    {myRanking &&
                        <Stack mb={3}>
                            <Stack px={3} py={1}>
                                <Text style={fontStyles.title}>Hạng của tôi</Text>
                            </Stack>
                            <Row my={1} flex={1} alignItems={"center"} justifyContent="space-between" backgroundColor={Colors.primary[1]} px={3} py={2}>
                                <Row alignItems={"center"} space={3} flex={1}>
                                    <Stack w={6} alignItems="center">
                                        <Text style={[fontStyles.title, { color: '#fff' }]}>{myRankingIndex + 1}</Text>
                                    </Stack>
                                    <Image source={myRanking.avatar ? { uri: myRanking.avatar } : Images.avatarDefault1}
                                        style={{ width: 32, height: 32, borderRadius: 18, backgroundColor: Colors.background2[2] }}
                                    />
                                    <Text numberOfLines={1} style={[fontStyles.title, { flex: 1, color: "#fff" }]}>{myRanking.fullname}</Text>
                                </Row>
                                <Row space={1}>
                                    <IconBase name="money" color={Colors.semantic[6]} size={16} />
                                    <Text style={fontStyles.txtWhite}>{priceFormatter(Number(myRanking.revenue))}</Text>
                                </Row>
                            </Row>
                        </Stack>
                    }
                    {data && data.length > 0 &&
                        <>
                            <Stack px={3}>
                                <Text style={fontStyles.title}>Top {data.length} nhân viên tiêu biểu</Text>
                            </Stack>
                            {data.map((item, index) =>
                                <Row mb={2} key={index} flex={1} px={3} alignItems={"center"} justifyContent="space-between" py={2} borderRadius={4}>
                                    <Row alignItems={"center"} space={3} flex={1}>
                                        <Stack w={6} alignItems="center">
                                            <Text style={fontStyles.title}>{index + 1}</Text>
                                        </Stack>
                                        <Image source={item.avatar ? { uri: item.avatar } : Images.avatarDefault1}
                                            style={{ width: 32, height: 32, borderRadius: 18, backgroundColor: Colors.background2[2] }}
                                        />
                                        <Text numberOfLines={1} style={[fontStyles.title, { flex: 1 }]}>{item.fullname}</Text>
                                    </Row>
                                    <Row space={1} width={65}>
                                        <IconBase name="money" color={Colors.semantic[6]} size={16} />
                                        <Text style={fontStyles.txtPrice}>{priceFormatter(Number(item.revenue))}</Text>
                                    </Row>
                                </Row>
                            )}
                        </>
                    }
                    {(!data || data.length === 0) &&
                        <Stack alignSelf={'center'}>
                            <Text style={fontStyles.sub}>Chưa có dữ liệu xếp hạng tháng này</Text>
                        </Stack>
                    }
                </Animated.ScrollView>
            </View>
        </Stack >
    );
})