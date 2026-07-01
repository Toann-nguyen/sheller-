import { Colors, Fonts } from "app-assets";
import { ContactModel, CustomerModel } from "core-model";
import { useCoreStores } from "core-store";
import { observer } from "mobx-react";
import { Stack } from "native-base";
import * as React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import ReactNativeModal from "react-native-modal";
import Icon from "react-native-vector-icons/Ionicons";

interface IProps {
    isVisible?: boolean;
    onClose: () => void;
    contact?: ContactModel;
    customer?: CustomerModel;
    onCallback?: (priceConfig) => void;
}
export const SelectPricingOptionContainer = observer(({ onClose, isVisible, contact, customer, onCallback }: IProps) => {

    const [type, setType] = React.useState<number>();
    const { userStore, cacheStore } = useCoreStores();
    const onPriceSetting = (id) => {
        userStore.onPriceSetting(contact?.id, id)
    }
    React.useEffect(() => {

        if (contact?.id) {
            if (userStore.users_price_settings && userStore.users_price_settings.has(contact.id)) {
                setType(userStore.users_price_settings.get(contact.id))
            } else {
                onPriceSetting(0)
                setType(0)
            }
        }
        if (customer?.id) {
            if (userStore.users_price_settings && userStore.users_price_settings.has(customer?.id)) {
                setType(userStore.users_price_settings.get(customer?.id))
            } else {
                onPriceSetting(0)
                setType(0)
            }
        }

    }, [contact, userStore.users_price_settings, customer])

    const onSubmit = () => {
        onPriceSetting(type)
        onClose()
    }

    return (
        <>
            <ReactNativeModal
                onBackdropPress={() => onClose()}
                animationIn={'fadeIn'}
                animationOut='fadeOut'
                isVisible={isVisible}
                style={{ margin: 0, justifyContent: 'center', alignItems: 'center' }}>
                <View style={{ width: '80%', maxHeight: 300, backgroundColor: '#fff', borderRadius: 8, }}>
                    <Stack padding={3} borderBottomWidth={1} borderColor={Colors.border.Gray}>
                        <Text style={styles.txtTitle}>Hiển thị theo giá bán</Text>
                    </Stack>
                    <ScrollView contentContainerStyle={{ padding: 12 }}>
                        {cacheStore.listCustomerTypes.map((item, index) =>
                            <TouchableOpacity key={index}
                                onPress={() => setType(item.id)}
                                style={{ marginBottom: 12, flexDirection: 'row', alignItems: 'center', }}>
                                <Icon name={type === item.id ? 'radio-button-on' : "ellipse-outline"} size={22} color={type === item.id ? Colors.primary[1] : Colors.neutral[1]} />
                                <Text style={styles.txtName}>{item.name}</Text>
                            </TouchableOpacity>
                        )}
                    </ScrollView>
                    <TouchableOpacity style={styles.btnSubmit} onPress={onSubmit}>
                        <Text style={styles.txtSubmit}>Hiển thị</Text>
                    </TouchableOpacity>
                </View>
            </ReactNativeModal>
        </>
    );
})

const styles = StyleSheet.create({
    container: {
        paddingHorizontal: 12,
        marginBottom: 10,
        // paddingVertical: 8,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    txtTitle: {
        fontFamily: Fonts.family.SFProDisplay,
        fontWeight: '500',
    },
    txtName: {
        fontFamily: Fonts.family.SFProDisplay,
        fontWeight: '500',
        marginLeft: 12,
    },
    btnSubmit: {
        backgroundColor: Colors.primary[1],
        height: 40,
        borderRadius: 4,
        justifyContent: 'center',
        alignItems: 'center',
        margin: 12,

    },
    txtSubmit: {
        fontFamily: Fonts.family.SFProDisplay,
        color: '#fff',
        fontWeight: '500'
    }
})