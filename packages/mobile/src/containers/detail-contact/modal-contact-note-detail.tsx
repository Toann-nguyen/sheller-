import { Colors, fontStyles } from "app-assets";
import { DV_HEIGHT, DV_WIDTH } from "app-common";
import { ButtonBase } from "app-component";
import { observer } from "mobx-react";
import moment from "moment";
import { Input, Stack, TextArea } from "native-base";
import * as React from 'react';
import { Alert, Text, TouchableOpacity, View } from "react-native";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import ReactNativeModal from "react-native-modal";
import Icon from "react-native-vector-icons/Ionicons";
import styles from "./styles/detail-contact-social-call";
interface IProps {
    item?: any;
    onRemove?: () => void;
    onSave?: ({ title, content }: { title: string, content: string }) => void;
}
const ContactNoteDetail = React.forwardRef(({ item, onRemove, onSave }: IProps, ref) => {
    const [isOpen, setOpen] = React.useState(false);
    const [isEdit, setEdit] = React.useState(false);
    const [title, setTitle] = React.useState("");
    const [content, setContent] = React.useState("");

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

    const onDelete = () => {
        Alert.alert("Thông báo", "Bạn có chắc chăn muốn xóa ghi chú này không?", [
            {
                text: "Hủy",
                onPress: () => { },
                style: "cancel"
            },
            {
                text: "Xóa",
                onPress: () => {
                    onRemove && onRemove()
                    close()
                }
            }
        ])
    }

    const onSubmit = () => {
        if (!title || !content) {
            Alert.alert("Thông báo", "Vui lòng nhập đủ thông tin")
            return;
        }
        onSave && onSave({ title, content })
        close()
        setContent("")
        setTitle("")
    }

    React.useEffect(() => {
        if (item) {
            setTitle(item.title)
            setContent(item.content)
        }
    }, [item, isEdit])

    return (
        <ReactNativeModal isVisible={isOpen} style={{ margin: 0, flex: 1, }}
            deviceHeight={DV_HEIGHT}
            deviceWidth={DV_WIDTH}
            onBackButtonPress={close}
            onBackdropPress={close}
        >
            <View style={styles.container}>

                <Stack alignItems={"center"} justifyContent="space-between" flexDirection={'row'} p={3}>
                    <TouchableOpacity onPress={close} style={{ width: 40 }}>
                        <Icon name="close" size={20} color={Colors.neutral[2]} />
                    </TouchableOpacity>
                    <Text style={fontStyles.titleLarge}>Chi tiết ghi chú</Text>
                    <View style={{ width: 40 }}>
                        {item &&
                            <TouchableOpacity onPress={onDelete} style={{ width: 40, justifyContent: 'center', alignItems: 'center' }}>
                                <Icon name="trash-outline" size={20} color={Colors.neutral[2]} />
                            </TouchableOpacity>
                        }
                    </View>
                </Stack>
                {(item && !isEdit) &&
                    <>
                        <Stack space={2} style={{ padding: 12, }}>
                            <Text style={fontStyles.titleLarge}>{item?.title}</Text>
                            <Stack space={2}>
                                <Text>{moment(item?.lastest_update_at).format("HH:mm DD/MM/YYYY")}</Text>
                                <Text>{item.content}</Text>
                            </Stack>
                        </Stack>
                        <Stack position={"absolute"} bottom={4} right={3} left={3} p={3}>
                            <ButtonBase
                                onPress={() => setEdit(true)}
                                label="Sửa"
                                template="PRIMARY"
                            />
                        </Stack>
                    </>
                }
                {(isEdit || !item) &&
                    <KeyboardAwareScrollView contentContainerStyle={{ flex: 1 }}>
                        <Stack flex={1}>
                            <Stack space={2} style={{ padding: 12, }}>
                                <Stack space={1}>
                                    <Text>Tiêu đề:</Text>
                                    <Input placeholder="Nhập tiêu đề"
                                        value={title}
                                        onChangeText={setTitle}
                                    />
                                </Stack>
                                <Stack space={1}>
                                    <Text>Nôi dung:</Text>
                                    <TextArea
                                        autoCompleteType={undefined}
                                        placeholder="Nhập nội dung"
                                        h={300}
                                        value={content}
                                        onChangeText={setContent}
                                    />
                                </Stack>
                            </Stack>
                            <Stack position={"absolute"} bottom={4} right={3} left={3} p={3}>
                                <ButtonBase
                                    onPress={onSubmit}
                                    label={item ? "Cập nhật" : "Thêm mới"}
                                    template="PRIMARY"
                                />
                            </Stack>
                        </Stack>
                    </KeyboardAwareScrollView>
                }
            </View>
        </ReactNativeModal>

    );
})

export const ModalContactNoteDetail = observer(ContactNoteDetail);