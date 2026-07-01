
import { Colors, fontStyles } from "app-assets";
import { IconBase } from "app-component";
import { useStores } from "app-store";
import { ColorsBase } from "core-assets";
import { ContactModel, LeadLevelStatus } from "core-model";
import { useContactDetailContext } from "core-modules";
import { useCoreStores } from "core-store";
import { observer } from "mobx-react";
import { Menu, Row, Stack, Toast } from "native-base";
import * as React from 'react';
import { Alert, Animated, LayoutAnimation, Pressable, Text, TouchableOpacity, View } from "react-native";
import Icon from "react-native-vector-icons/Ionicons";
import { ListLevelContact } from "../../components/item-list/item-chip-level-contact";
import { ModalAddTracker } from "./modal-add-tracker";
import { ModalChangeTracker } from "./modal-change-tracker";
import { ModalChangeTrackerCurrent } from './modal-change-tracker-current';
import { ModalPauseTracker } from "./modal-pause-tracker";
import { ModalResetTracker } from "./modal-reset-tracker";
import { ModalStopTracker } from "./modal-stop-tracker";
interface IProps {
    detail?: ContactModel;
}
export const LevelContactContainer = observer(({ detail }: IProps) => {
    const [statusLevel, setStatusLevel] = React.useState<'1' | '2' | '3'>('1');
    const refScrollView = React.useRef<any>(null);
    const { trackers, continueTracker, onUpdateLevelContactV2, trackersFormatted } = useContactDetailContext();
    const { uiStore } = useStores();
    const addTrackerRef = React.useRef<any>(null);
    const resetTrackerRef = React.useRef<any>(null);
    const changeTrackerRef = React.useRef<any>(null);
    const pauseTrackerRef = React.useRef<any>(null);
    const stopTrackerRef = React.useRef<any>(null);
    const { sessionStore } = useCoreStores()
    const [trackerCurrent, setTrackerCurrent] = React.useState<any>(null)
    const [changeTracker, setChangeTracker] = React.useState<any>(null)

    // Hàm lấy ra bộ tracker mặc định của user ( Với mỗi contact và user sẽ có 1 bộ tracker mặc định)
    const getTrackerCurrentOfUser = () => {
        if (trackers && trackers?.length > 0) {
            if (!detail?.user_configs) {
                setTrackerCurrent(trackers[0])
            } else {
                const idUserSession = sessionStore?.profile?.id
                const rs = detail?.user_configs?.default_tracker?.find(el => Number(el?.user_id) === Number(idUserSession))
                if (rs) {
                    setTrackerCurrent(trackers.find(el => Number(el?.tracker?.id) === Number(rs?.tracker_id)))
                } else {
                    setTrackerCurrent(trackers[0])
                }
            }
        } else {
            setTrackerCurrent(null)
        }
    }

    React.useEffect(() => {
        if (sessionStore?.profile) {
            getTrackerCurrentOfUser()
        }
    }, [sessionStore.profile, detail, trackers])

    const onNextStatus = () => {
        LayoutAnimation.easeInEaseOut();
        if (statusLevel === '1') {
            setStatusLevel('2')
        }

        if (statusLevel === '2') {
            setStatusLevel('3')
        }

        if (statusLevel === '3') {
            setStatusLevel('1')
        }
    }
    let iconStatusLevel = 'detail-1';
    if (statusLevel === '1') {
        iconStatusLevel = 'detail-1'
    }

    if (statusLevel === '2') {
        iconStatusLevel = 'detail-2'
    }

    if (statusLevel === '3') {
        iconStatusLevel = 'detail-3'
    }

    const onUpdateLevel = async (item, index) => {
        Alert.alert('Thông báo', 'Bạn có chắc chắn chuyển level contact',
            [
                {
                    text: 'Hủy',
                    onPress: () => console.log('Cancel Pressed'),
                    style: 'cancel'
                },
                {
                    text: 'Đồng ý',
                    onPress: () => onActionUpdateLevel(item, index)
                }
            ]
        )
    }

    const onActionUpdateLevel = async (item: LeadLevelStatus, index) => {
        try {
            uiStore.showLoading()
            let res = await onUpdateLevelContactV2(item.id!)
            uiStore.hideLoading()
            if (res.status) {
                Toast.show({
                    title: res.message, placement: "top",
                    backgroundColor: Colors.primary[1],
                    duration: 1000
                })
            } else {
                Toast.show({
                    title: res.message, placement: "top",
                    backgroundColor: Colors.semantic[1],
                    duration: 1000
                })
            }
        } catch (error) {
            console.warn(error)
        }
    }


    const onAskToContinue = async (item) => {
        Alert.alert('Thông báo', 'Bạn có chắc tiếp tục theo dõi tracker này',
            [
                {
                    text: 'Hủy',
                    onPress: () => console.log('Cancel Pressed'),
                    style: 'cancel'
                },
                {
                    text: 'Đồng ý',
                    onPress: () => onContinueUsingTracker(item)
                }
            ]
        )
    }

    const onContinueUsingTracker = async (item) => {
        try {
            uiStore.showLoading()
            let res = await continueTracker(item.tracker?.id)
            if (res.status) {
                Toast.show({
                    title: res.message, placement: "top",
                    backgroundColor: Colors.primary[1],
                    duration: 1000
                })
            } else {
                Toast.show({
                    title: res.message, placement: "top",
                    backgroundColor: Colors.semantic[1],
                    duration: 1000
                })
            }
            uiStore.hideLoading()
        } catch (error) {
            console.warn(error)
        }
    }

    const returnActiveLevelId = (levels?: LeadLevelStatus[], id?: number) => {
        let activeID = levels?.find(el => el.is_default == 1)?.id
        if (id) {
            activeID = id
        }
        return activeID
    }

    const renderActionTracker = () => {
        return <Menu
            backgroundColor={'#393C41'}
            // p={1}
            p={0}
            trigger={triggerProps => {
                return <Pressable style={{ marginLeft: 12 }} accessibilityLabel="More options menu" {...triggerProps}>
                    <Icon name='settings-outline' size={20} color={Colors.semantic[5]} />
                </Pressable>
            }}>
            <Menu.Item flexDirection={'row'} borderColor="white"
                px={0} py={2}
                borderBottomWidth={1}
                onPress={() => addTrackerRef.current.open()}
            >
                <Icon name="add-outline" size={20} color={"#fff"} />
                <Text style={{ fontSize: 12, color: '#fff' }}>Thêm tracker</Text>
            </Menu.Item>
            <Menu.Item flexDirection={'row'} borderColor="white"
                px={0} py={2}
                borderBottomWidth={1}
                onPress={() => resetTrackerRef.current.open()}
            >
                <Icon name="reload" size={20} color={"#fff"} />
                <Text style={{ fontSize: 12, color: '#fff' }}>Đặt lại trạng thái</Text>
            </Menu.Item>
            <Menu.Item flexDirection={'row'} borderColor="white"
                px={0} py={2}
                borderBottomWidth={1}
                onPress={() => changeTrackerRef.current.open()}
            >
                <Icon name="repeat" size={20} color={"#fff"} />
                <Text style={{ fontSize: 12, color: '#fff' }}>Thay đổi trạng thái</Text>
            </Menu.Item>
            <Menu.Item flexDirection={'row'} borderColor="white"
                px={0} py={2}
                borderBottomWidth={1}
                onPress={() => pauseTrackerRef.current.open()}
            >
                <Icon name="pause-circle-outline" size={20} color={"#fff"} />
                <Text style={{ fontSize: 12, color: '#fff' }}>Tạm ngừng theo dõi</Text>
            </Menu.Item>
            <Menu.Item flexDirection={'row'} borderColor="white"
                px={0} py={2}
                onPress={() => stopTrackerRef.current.open()}
            >
                <Icon name="stop-circle-outline" size={20} color={"#fff"} />
                <Text style={{ fontSize: 12, color: '#fff' }}>Dừng theo dõi</Text>
            </Menu.Item>
        </Menu >
    }

    return (
        <View style={{ marginTop: 16, marginBottom: 8, }}>
            <Stack marginX={3} flexDirection={"row"} alignItems="center" justifyContent={"space-between"}>
                <Row alignItems={"center"} space={1}>
                    <TouchableOpacity onPress={onNextStatus}>
                        <IconBase name={iconStatusLevel} size={24} color={Colors.primary[1]} />
                    </TouchableOpacity>
                    {/* {renderTracker()} */}
                    <TouchableOpacity onPress={() => setChangeTracker(true)}>
                        <Row alignItems={"center"}>
                            <Text style={fontStyles.titleLarge} numberOfLines={1}>Theo dõi:</Text>
                            <Text style={fontStyles.titleLarge}>{trackerCurrent?.tracker?.name}</Text>
                            {trackers && trackers?.length > 1 &&
                                <Icon name="chevron-down-outline" size={16} color={ColorsBase.gray[500]} />
                            }
                        </Row>
                    </TouchableOpacity>
                </Row>
                {trackers && trackers?.length == 0 &&
                    <TouchableOpacity
                        onPress={() => addTrackerRef.current.open()}
                        style={{ flexDirection: "row", alignItems: "center" }}
                    >
                        <Icon name="add-outline" size={20} color={Colors.semantic[5]} />
                        <Text style={{ color: Colors.semantic[5] }}>Thêm</Text>
                    </TouchableOpacity>
                }
                {trackers && trackers?.length > 0 &&
                    renderActionTracker()
                }
            </Stack>
            <View style={{ flexDirection: 'row', marginTop: 8, alignItems: 'center', }}>
                <Animated.ScrollView
                    scrollEventThrottle={16}
                    onContentSizeChange={(width, height) => {
                        LayoutAnimation.easeInEaseOut()
                    }}

                    ref={refScrollView}
                    scrollEnabled={false}
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={{ flexDirection: 'column', flexWrap: 'wrap', paddingRight: 12 }}
                >
                    {trackersFormatted?.filter(item => Number(item?.id) === Number(trackerCurrent?.id))?.map((el, index) => (
                        <Stack key={index} px={3}>
                            <Row alignItems={"center"} justifyContent={"space-between"}>
                                {Boolean(el.is_active) === false &&
                                    <TouchableOpacity
                                        onPress={() => onAskToContinue(el)}
                                    >
                                        <Icon name={"play-circle-outline"} size={20} color={Colors.semantic[5]} />
                                    </TouchableOpacity>
                                }
                            </Row>
                            <ListLevelContact
                                onUpdateLevel={onUpdateLevel}
                                statusLevel={statusLevel}
                                tracker={el}
                                activeLevelId={returnActiveLevelId(el.tracker?.levels, el.current_level?.id)}
                                trackerCurrent={trackerCurrent}
                            />
                        </Stack>
                    ))}
                    {trackers?.length === 0 &&
                        <Stack width={"100%"} h={50} justifyContent={"center"} alignItems={"center"}>
                            <Text style={{ color: Colors.text.Gray }}>Chưa có Tracker</Text>
                        </Stack>
                    }
                </Animated.ScrollView>

            </View>
            <ModalAddTracker ref={addTrackerRef} />
            <ModalResetTracker ref={resetTrackerRef} />
            <ModalChangeTracker ref={changeTrackerRef} />
            <ModalPauseTracker ref={pauseTrackerRef} />
            <ModalStopTracker ref={stopTrackerRef} />
            <ModalChangeTrackerCurrent
                trackers={trackers}
                trackerCurrent={trackerCurrent}
                changeTracker={changeTracker}
                setChangeTracker={setChangeTracker}
                setTrackerCurrent={setTrackerCurrent}
            />
        </View>
    );
})
