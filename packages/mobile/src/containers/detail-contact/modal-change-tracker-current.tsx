import { Picker } from "@react-native-picker/picker";
import { fontStyles } from "app-assets";
import { useStores } from "app-store";
import { ColorsBase } from "core-assets";
import { useContactDetailContext } from "core-modules";
import { Row, Text } from "native-base";
import { useEffect, useState } from "react";
import { Alert, TouchableOpacity, View } from "react-native";
import ReactNativeModal from "react-native-modal";
interface IProps {
    trackers: any;
    trackerCurrent: any;
    changeTracker: boolean;
    setChangeTracker: any;
    setTrackerCurrent: any;
}
export const ModalChangeTrackerCurrent = ({ trackers,
    trackerCurrent,
    changeTracker,
    setChangeTracker, setTrackerCurrent
}: IProps) => {
    const [selectedValue, setSelectedValue] = useState(trackerCurrent?.tracker?.id);
    const { uiStore } = useStores()
    const { detail, onUpdateUserConfigs } = useContactDetailContext();

    useEffect(() => {
        setSelectedValue(trackerCurrent?.tracker?.id)
    }, [changeTracker])

    const handleSubmit = async () => {
        if (selectedValue === trackerCurrent?.tracker?.id.toString()) {
            setChangeTracker(false)
            return;
        }
        uiStore.showLoading()
        try {
            const checked = trackers.find((item: any) => String(item.tracker?.id) === String(selectedValue))
            const params = {
                id: detail?.id,
                tracker_id: checked?.tracker?.id
            }
            let resApi = await onUpdateUserConfigs(params)
            if (resApi.Status) {
                setTrackerCurrent(checked)
            } else {
                Alert.alert('Thông báo', resApi.Message)
            }
        } catch (error) {
            console.warn(error)
        } finally {
            uiStore.hideLoading()
            setChangeTracker(false)
        }
    }

    return <ReactNativeModal isVisible={changeTracker}
        onBackdropPress={() => setChangeTracker(false)}
        onBackButtonPress={() => setChangeTracker(false)}
        backdropOpacity={0}
        style={{ margin: 0, justifyContent: 'flex-end' }}

    >
        <View style={{ backgroundColor: '#fff' }}>
            <Row style={{ padding: 10, justifyContent: 'space-between', borderTopWidth: 1, borderBottomWidth: 1, borderColor: ColorsBase.gray[200] }} >
                <Text style={{ fontSize: 16 }}>Chọn tracker</Text>
                <TouchableOpacity onPress={() => handleSubmit()}>
                    <Text style={[fontStyles.txtBlue, { fontSize: 16 }]}>Xác nhận</Text>
                </TouchableOpacity>
            </Row>
            <Picker
                selectedValue={selectedValue}
                onValueChange={(itemValue, itemIndex) => {
                    setSelectedValue(itemValue);
                }}>
                {trackers?.map((item, index) => (
                    <Picker.Item key={index} label={item.tracker?.name} value={item.tracker?.id} />
                ))}
            </Picker>
        </View>
    </ReactNativeModal>
}
