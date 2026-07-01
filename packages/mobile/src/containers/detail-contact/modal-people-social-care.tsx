import { Colors, fontStyles } from "app-assets";
import { DV_HEIGHT, DV_WIDTH } from "app-common";
import { ContactModel } from "core-model";
import { observer } from "mobx-react";
import { Stack } from "native-base";
import * as React from 'react';
import { Text, TouchableOpacity, View } from "react-native";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import ReactNativeModal from "react-native-modal";
import Icon from "react-native-vector-icons/Ionicons";
import { CallDetailSocialContainer } from "./call-contact-detail/call-detail-social-container";
import styles from "./styles/detail-contact-social-call";
interface IProps {
    infoContact?: ContactModel;
}
export const ModalPeopleSocialCare = React.forwardRef(({ infoContact }: IProps, ref) => {
    const [isOpen, setOpen] = React.useState(false);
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

    return (

        <ReactNativeModal isVisible={isOpen} style={{ margin: 0, flex: 1, justifyContent: 'flex-end' }}
            deviceHeight={DV_HEIGHT}
            deviceWidth={DV_WIDTH}
            onBackButtonPress={close}
            onBackdropPress={close}
        >
            <View>
                <KeyboardAwareScrollView bounces={false}>
                    <View style={styles.container}>
                        <Stack alignItems={"center"} justifyContent="space-between" flexDirection={'row'} p={3}>
                            <TouchableOpacity onPress={close} style={{ width: 40 }}>
                                <Icon name="close" size={20} color={Colors.neutral[2]} />
                            </TouchableOpacity>
                            <Text style={fontStyles.titleLarge}>Chăm sóc/Mạng xã hội</Text>
                            <View style={{ width: 40 }} />
                        </Stack>
                        {isOpen &&
                            <CallDetailSocialContainer detail={infoContact} />
                        }
                    </View>
                </KeyboardAwareScrollView>
            </View>
        </ReactNativeModal>

    );
})

export const ModalPeopleSocialCareDetail = observer(ModalPeopleSocialCare);