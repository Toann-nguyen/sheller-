import { Colors, fontStyles } from "app-assets";
import { DV_HEIGHT, DV_WIDTH, getStatusBarHeight } from "app-common";
import { TrackerModel } from "core-model";
import { useContactDetailContext } from "core-modules";
import { observer } from "mobx-react";
import { Stack } from "native-base";
import * as React from 'react';
import { Alert, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import ReactNativeModal from "react-native-modal";
import Icon from "react-native-vector-icons/Ionicons";
interface IProps {
}
export const PauseTracker = React.forwardRef(({ }: IProps, ref) => {
    const [isOpen, setOpen] = React.useState(false)
    const [trackerSelect, setTrackerSelect] = React.useState<TrackerModel>()
    const { trackers, pauseTrackerToLead } = useContactDetailContext();

    const onClear = () => {
        setOpen(false)
        setTimeout(() => {
            setTrackerSelect(undefined)
        }, 500)
    }

    React.useEffect(() => {
        if (trackers && trackers?.length > 0) {
            setTrackerSelect(trackers?.[0])
        }
    }, [trackers])


    const onConfirmHandler = async () => {
        try {
            if (!trackerSelect?.tracker?.id) {
                Alert.alert("Thông báo", "Vui lòng chọn tracker để tiếp tục")
                return;
            }
            let resApi = await pauseTrackerToLead(trackerSelect.tracker?.id)
            if (resApi.status) {
                onClear()
            } else {
                Alert.alert("Thông báo", resApi.message)
            }
        } catch (error) {
            console.warn("error", error)
        }
    }

    const onCancelHandler = () => {
        onClear()
    }

    React.useImperativeHandle<any, any>(ref, () => ({
        close: () => onCancelHandler(),
        open: () => setOpen(true),
    }), [])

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
                    <Text style={fontStyles.titleLarge}>Tạm dừng Tracker</Text>
                    <View style={{ width: 40 }} />
                </Stack>
                <ScrollView style={styles.scrollContainer}>
                    <View style={{ paddingHorizontal: 12 }}>
                        <Text style={{ fontWeight: '600', fontSize: 16 }}>Tracker muốn tạm dừng:</Text>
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

export const ModalPauseTracker = observer(PauseTracker);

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