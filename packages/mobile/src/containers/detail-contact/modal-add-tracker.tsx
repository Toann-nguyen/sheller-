import { Colors, fontStyles } from "app-assets";
import { DV_HEIGHT, DV_WIDTH, getStatusBarHeight } from "app-common";
import { LeadLevelSetModel } from "core-model";
import { ContactStatusLevelProvider, useContactDetailContext, useContactStatusLevelContext } from "core-modules";
import { observer } from "mobx-react";
import { Row, Stack, Toast } from "native-base";
import * as React from 'react';
import { Alert, FlatList, Text, TouchableOpacity, View } from "react-native";
import ReactNativeModal from "react-native-modal";
import Icon from "react-native-vector-icons/Ionicons";
import { useLoading } from "../../context";
interface IProps {
}
export const AddTracker = React.forwardRef(({ }: IProps, ref) => {
    const [isOpen, setOpen] = React.useState(false);
    const [data, setData] = React.useState<LeadLevelSetModel[]>([])
    const { trackers, asignTrackerToLeadAndCustomer } = useContactDetailContext();
    const { setLoading } = useLoading();
    const close = () => {
        setOpen(false)
    }
    const open = () => {
        setOpen(true)
    }

    React.useImperativeHandle(ref, () => ({
        close,
        open
    }))

    const onClear = () => {
        setData([])
        close()
    }

    const onConfirmHandler = async (levelSet) => {
        try {
            let trackerId: number[] = []
            if (levelSet.length > 0) {
                levelSet.forEach((item) => {
                    if (!!trackers?.find(el => el.tracker?.id == item?.id)) {
                    } else {
                        trackerId.push(item?.id!)
                    }
                })
            }
            if (trackerId.length > 0) {
                setLoading(true)
                let resApi = await asignTrackerToLeadAndCustomer(trackerId)
                setLoading(false)
                if (resApi.status) {
                    Toast.show({
                        title: resApi.message, placement: "top",
                        backgroundColor: Colors.primary[1],
                        duration: 1000
                    })
                    onClear()
                } else {
                    Alert.alert("Thông báo", resApi.message)
                }
            }

            if (trackerId.length == 0)
                return Alert.alert("Thông báo", "Vui lòng chọn tracker khác, các tracker đã chọn đã được sử dụng")
        } catch (error) {

        }
    }

    return (
        <ReactNativeModal isVisible={isOpen} style={{ margin: 0, flex: 1, justifyContent: 'flex-end' }}
            deviceHeight={DV_HEIGHT}
            deviceWidth={DV_WIDTH}
            onBackButtonPress={close}
            onBackdropPress={close}
        >
            <View style={{ paddingTop: getStatusBarHeight() + 16, backgroundColor: "#FFF", flex: 1, }}>

                <Stack alignItems={"center"} justifyContent="space-between" flexDirection={'row'} p={3}>
                    <TouchableOpacity onPress={close} style={{ width: 40 }}>
                        <Icon name="close" size={20} color={Colors.neutral[2]} />
                    </TouchableOpacity>
                    <Text style={fontStyles.titleLarge}>Thêm Tracker</Text>
                    <View style={{ width: 40 }} />
                </Stack>
                {isOpen &&
                    <ContactStatusLevelProvider
                        onSelect={setData}
                    >
                        <ListTracker />
                    </ContactStatusLevelProvider>
                }
                <Stack alignItems={"center"} justifyContent="space-between" flexDirection={'row'} p={3} backgroundColor={"#fff"}>
                    <TouchableOpacity onPress={() => close()}
                        style={{ borderRadius: 4, paddingVertical: 12, width: DV_WIDTH / 2 - 24, backgroundColor: Colors.semantic[1], justifyContent: 'center', alignItems: 'center' }}>
                        <Text style={{ fontSize: 16, color: "#fff", fontWeight: "600" }}>Huỷ bỏ</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                        onPress={() => onConfirmHandler(data)}
                        style={{ borderRadius: 4, paddingVertical: 12, width: DV_WIDTH / 2 - 24, backgroundColor: Colors.semantic[5], justifyContent: 'center', alignItems: 'center' }}>
                        <Text style={{ fontSize: 16, color: "#fff", fontWeight: "600" }}>Xác nhận</Text>
                    </TouchableOpacity>
                </Stack>
            </View>
        </ReactNativeModal>

    );
})

export const ModalAddTracker = observer(AddTracker);


const ListTracker = observer(({ }) => {
    const { data, setDataSelect, dataSelect } = useContactStatusLevelContext();

    return <FlatList
        data={data}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => {
            return <Row width={DV_WIDTH} justifyContent={"space-between"} px={3} alignItems={"center"}>
                <Text style={{ maxWidth: "80%" }} numberOfLines={1}>{item.name}</Text>
                <TouchableOpacity
                    onPress={() => {
                        if (dataSelect.find(x => x.id === item.id)) {
                            setDataSelect(dataSelect.filter(x => x.id !== item.id))
                        }
                        else {
                            setDataSelect([...dataSelect, item])
                        }
                    }}
                >
                    {dataSelect.find(x => x.id === item.id) ?
                        <Icon name={"checkbox-outline"} size={24} color={Colors.semantic[5]} />
                        :
                        <Icon name={"square-outline"} size={24} />
                    }
                </TouchableOpacity>
            </Row>
        }}
    />
})