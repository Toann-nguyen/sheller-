import { Colors, fontStyles } from "app-assets";
import { DV_HEIGHT, DV_WIDTH, getStatusBarHeight } from "app-common";
import { LeadLevelStatus, TrackerModel } from "core-model";
import { useContactDetailContext } from "core-modules";
import { observer } from "mobx-react";
import moment from "moment";
import { Stack } from "native-base";
import * as React from 'react';
import { Alert, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import ReactNativeModal from "react-native-modal";
import Icon from "react-native-vector-icons/Ionicons";
import { useLoading } from "../../context";
interface IProps {
}
export const ResetTracker = React.forwardRef(({ }: IProps, ref) => {
    const { setLoading } = useLoading();
    const [isOpen, setOpen] = React.useState(false)
    const [trackerSelect, setTrackerSelect] = React.useState<TrackerModel>()
    const [level, setLevel] = React.useState<LeadLevelStatus>()
    const { trackers, resetTrackerTolead } = useContactDetailContext();

    const onClear = () => {
        setLevel(undefined)
        setOpen(false)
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

            let resApi = await resetTrackerTolead(trackerSelect?.tracker?.id)
            if (resApi.status) {
            } else {
                Alert.alert("Thông báo", resApi.message)
            }
            onClear()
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

    React.useEffect(() => {
        if (trackerSelect) {
            let finđefault = trackerSelect?.tracker?.levels?.find(item => item.is_default == 1)
            setLevel(finđefault)
        }
    }, [trackerSelect])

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
                    <Text style={fontStyles.titleLarge}>Đặt lại Tracker</Text>
                    <View style={{ width: 40 }} />
                </Stack>
                <ScrollView style={styles.scrollContainer}>
                    <View style={styles.iconContainer}>
                        <Icon name="warning" size={70} color={Colors.semantic[1]} />
                    </View>
                    <View style={styles.itemListContainer}>
                        <Text>{"Chọn tracker để đặt lại"}:</Text>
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
                    <View style={styles.infoRow}>
                        <Text>Level của contact hiện tại:</Text>
                        <Text> {level?.short_name} - {level?.name}</Text>
                    </View>
                    <View style={styles.infoRow}>
                        <Text>Ngày bắt đầu theo dõi:</Text>
                        <Text> {trackerSelect?.created_at && moment(trackerSelect?.created_at).format("DD/MM/YYYY")}</Text>
                    </View>
                    <View style={styles.notifyRow}>
                        <Text>Bạn có chắc muốn thực hiện hành động đặt lại trạng thái của contact này <Text style={styles.fontMedium}>"{trackerSelect?.tracker?.name || " "}"</Text></Text>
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

export const ModalResetTracker = observer(ResetTracker);

const styles = StyleSheet.create({
    container: {
        flex: 1,
        width: '100%',
        height: 600,
        flexDirection: 'column',
    },
    header: {
        flexDirection: 'row',
        paddingHorizontal: 12,
        alignItems: 'center',
        justifyContent: 'space-between',
        borderBottomWidth: 1,
        borderBottomColor: '#E5E7EB',
    },
    scrollContainer: {
        flex: 1,
        paddingHorizontal: 12,
        paddingVertical: 8,
    },
    iconContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        marginBottom: 12,
    },
    itemListContainer: {
        flexDirection: 'column',
        marginBottom: 12,
    },
    itemButton: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 4,
    },
    iconWrapper: {
        width: 20,
        height: 20,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 10,
        marginRight: 8,
    },
    infoRow: {
        flexDirection: 'row',
        marginBottom: 4,
    },
    notifyRow: {
        flexDirection: 'row',
        marginBottom: 4,
    },
    fontMedium: {
        fontWeight: '500',
    },
    footer: {
        flexDirection: 'row',
        justifyContent: 'flex-end',
        paddingHorizontal: 12,
        paddingVertical: 8,
        borderTopWidth: 1,
        borderTopColor: '#E5E7EB',
    },
    cancelButton: {
        backgroundColor: '#E5E7EB',
        marginRight: 8,
    },
    confirmButton: {
        backgroundColor: '#2563EB',
    },
});
