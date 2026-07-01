import { Colors, fontStyles } from "app-assets";
import { DV_HEIGHT, DV_WIDTH, getStatusBarHeight } from "app-common";
import { LeadLevelSetModel, TrackerModel } from "core-model";
import { useContactDetailContext } from "core-modules";
import { AddvanceSettingAPI } from "core-server";
import { observer } from "mobx-react";
import { Stack } from "native-base";
import * as React from 'react';
import { Alert, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import ReactNativeModal from "react-native-modal";
import Icon from "react-native-vector-icons/Ionicons";
interface IProps {
}
export const ChangeTracker = React.forwardRef(({ }: IProps, ref) => {
    const [isOpen, setOpen] = React.useState(false)
    const [levelSet, setNewLevel] = React.useState<LeadLevelSetModel>()
    const { changeTracker, trackers } = useContactDetailContext()
    const [trackerSelect, setTrackerSelect] = React.useState<TrackerModel | undefined>()

    const [data, setData] = React.useState<LeadLevelSetModel[]>([])

    React.useMemo(async () => {
        let resApi = await AddvanceSettingAPI.getListLevelSet({
            page_size: 100,
            is_active: 1
        })
        if (resApi.Status) {
            setData(resApi.Data.data)
        }
    }, [])

    const onClear = () => {
        setNewLevel(undefined)
        setOpen(false)
    }

    React.useEffect(() => {
        if (trackers && trackers?.length > 0) {
            setTrackerSelect(trackers?.[0])
        }
    }, [trackers])

    const onConfirmHandler = async () => {
        let pass = true
        if (trackerSelect?.tracker?.id == levelSet?.id) {
            pass = false
        }
        if (pass) {
            let resApi = await changeTracker({
                from_tracker_id: trackerSelect?.tracker?.id!,
                to_tracker_id: levelSet?.id!
            })
            if (resApi.status) {
            }
            else {
                Alert.alert("Thông báo", resApi.message)
            }
            onClear()
        } else {
            Alert.alert("Thông báo", "Tracker hiện tại và tracker mới không được trùng nhau")
        }
    }

    const onCancelHandler = () => {
        onClear()
    }

    React.useImperativeHandle<any, any>(ref, () => ({
        close: () => onCancelHandler(),
        open: () => setOpen(true),
    }), [])

    const handleSelectLevelSet = (levelset: LeadLevelSetModel) => {
        setNewLevel(levelset)
    }

    return (
        <ReactNativeModal isVisible={isOpen} style={{ margin: 0, flex: 1, justifyContent: 'flex-end' }}
            deviceHeight={DV_HEIGHT}
            deviceWidth={DV_WIDTH}
        >
            <View style={{ paddingTop: getStatusBarHeight() + 16, backgroundColor: "#FFF", flex: 1, }}>

                <Stack alignItems={"center"} justifyContent="space-between" flexDirection={'row'} p={3}>
                    <TouchableOpacity onPress={() => setOpen(false)} style={{ width: 40 }}>
                        <Icon name="close" size={20} color={Colors.neutral[2]} />
                    </TouchableOpacity>
                    <Text style={fontStyles.titleLarge}>Thay đổi Tracker</Text>
                    <View style={{ width: 40 }} />
                </Stack>
                <ScrollView style={styles.scrollContainer}>
                    <View style={{ paddingHorizontal: 12 }}>
                        <Text style={{ fontWeight: '600', fontSize: 16 }}>Tracker muốn thay đổi:</Text>
                        <View style={styles.column}>
                            {trackers?.map((item, index) => (
                                <TouchableOpacity
                                    key={index}
                                    onPress={(e) => {
                                        setTrackerSelect(item);
                                        e.stopPropagation();
                                    }}
                                    style={styles.itemButton}
                                >
                                    <View style={styles.iconWrapper}>
                                        {trackerSelect?.tracker?.id !== item.tracker?.id ? (
                                            <Icon name="radio-button-off" size={12} color={Colors.text.Gray} />
                                        ) : (
                                            <Icon name="radio-button-on" size={12} color={Colors.semantic[5]} />
                                        )}
                                    </View>
                                    <Text>{item.tracker?.name}</Text>
                                </TouchableOpacity>
                            ))}
                        </View>
                    </View>
                    <View style={{ paddingHorizontal: 12 }}>
                        <Text style={{ fontWeight: '600', fontSize: 16 }}>Chuyển sang tracker mới:</Text>
                        <ScrollView style={{ maxHeight: 400 }}>
                            {data.map((item, index) => (
                                <>
                                    {!trackers?.find(tracker => tracker?.tracker?.id === item.id) &&
                                        <TouchableOpacity
                                            key={index}
                                            onPress={(e) => {
                                                handleSelectLevelSet(item!)
                                                e.stopPropagation();
                                            }}
                                            style={styles.itemButton}
                                        >
                                            <View style={styles.iconWrapper}>
                                                {levelSet?.id !== item?.id ? (
                                                    <Icon name="radio-button-off" size={12} color={Colors.text.Gray} />
                                                ) : (
                                                    <Icon name="radio-button-on" size={12} color={Colors.semantic[5]} />
                                                )}
                                            </View>
                                            <Text>{item?.name}</Text>
                                        </TouchableOpacity>
                                    }</>
                            ))}
                        </ScrollView>
                    </View>
                </ScrollView>
                <Stack alignItems={"center"} justifyContent="space-between" flexDirection={'row'} p={3} backgroundColor={"#fff"}>
                    <TouchableOpacity onPress={() => setOpen(false)}
                        style={{ borderRadius: 4, paddingVertical: 12, width: DV_WIDTH / 2 - 24, backgroundColor: Colors.semantic[1], justifyContent: 'center', alignItems: 'center' }}>
                        <Text style={{ fontSize: 16, color: "#fff", fontWeight: "600" }}>Huỷ bỏ</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                        onPress={() => onConfirmHandler()}
                        style={{ borderRadius: 4, paddingVertical: 12, width: DV_WIDTH / 2 - 24, backgroundColor: Colors.semantic[5], justifyContent: 'center', alignItems: 'center' }}>
                        <Text style={{ fontSize: 16, color: "#fff", fontWeight: "600" }}>Xác nhận</Text>
                    </TouchableOpacity>
                </Stack>
            </View>
        </ReactNativeModal>

    );
})

export const ModalChangeTracker = observer(ChangeTracker);

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 12,
    },
    scrollContainer: {
        flex: 1,
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 12,
    },
    column: {
        flexDirection: 'column',
        marginLeft: 8,
    },
    itemButton: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 4,
        marginBottom: 8,
    },
    iconWrapper: {
        width: 20,
        height: 20,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 10,
        marginRight: 8,
    },
});

const pickerSelectStyles = StyleSheet.create({
    inputIOS: {
        fontSize: 16,
        paddingVertical: 12,
        paddingHorizontal: 10,
        borderWidth: 1,
        borderColor: 'gray',
        borderRadius: 4,
        color: 'black',
        paddingRight: 30, // to ensure the text is never behind the icon
    },
    inputAndroid: {
        fontSize: 16,
        paddingHorizontal: 10,
        paddingVertical: 8,
        borderWidth: 0.5,
        borderColor: 'purple',
        borderRadius: 8,
        color: 'black',
        paddingRight: 30, // to ensure the text is never behind the icon
    },
});