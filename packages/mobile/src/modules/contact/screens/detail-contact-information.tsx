import { fontStyles } from "app-assets";
import { ShowError } from "app-common";
import { HeaderBase, IconBase } from "app-component";
import { useStores } from "app-store";
import { ColorsBase } from "core-assets";
import { ContactModel } from "core-model";
import { ContactDetailProvider, useContactDetailContext } from "core-modules";
import { observer } from "mobx-react";
import { Stack } from "native-base";
import * as React from 'react';
import { ScrollView, Text, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { ItemPhoneEmailEdit } from "../components/detail-contact/item-phone-email-edit";

interface IProps {
    navigation: any;
    route: any;
}
export const DetailContactInformationScreen = observer(({ navigation, route }: IProps) => {
    let data: ContactModel = route.params?.infoContact;
    return (
        <ContactDetailProvider id={String(data.id)} type="CONTACT">
            <ContactInformation />
        </ContactDetailProvider>
    );
})

interface IInformationProps {
}
const ContactInformation = observer(({ }: IInformationProps) => {
    const { detail, loading, onUpdateContact, getDetail } = useContactDetailContext();
    const { uiStore } = useStores();
    React.useEffect(() => {
        if (detail && !loading) {
            uiStore.hideLoading();
        } else {
            uiStore.showLoading();
        }
    }, [detail, loading])

    const onUpdate = async () => {
        uiStore.showLoading();
        let res = await onUpdateContact(detail);
        uiStore.hideLoading();
        if (res.Status) {

        } else {
            if (detail)
                getDetail(String(detail.id));
            ShowError(res.Message)
        }
    }

    return <SafeAreaView style={{ backgroundColor: 'white', flex: 1 }}>
        <HeaderBase title={"Thông tin chi tiết"} leftButton />
        <ScrollView contentContainerStyle={{ padding: 12 }}>
            <Stack space={1}>
                <Stack space={1}>
                    <Text style={{ fontSize: 16, fontWeight: "500" }}>Điện thoại</Text>
                    {detail?.phone_list.map((item, index) =>
                        <ItemPhoneEmailEdit item={item} key={index}
                            onUpdate={onUpdate}
                            detail={detail}
                            index={index}
                            type="phone"
                        />
                    )}
                    {detail?.phone_list.length === 0 &&
                        <Text style={fontStyles.txtNormal}>Chưa có sđt</Text>
                    }
                    {detail?.phone_list && detail?.phone_list?.length < 3 &&
                        <TouchableOpacity style={{ flexDirection: 'row' }}>
                            <IconBase name="add-outline" size={16} color={ColorsBase.blue[400]} />
                            <Text style={{ color: ColorsBase.blue[400], marginLeft: 4 }}>Thêm mới</Text>
                        </TouchableOpacity>
                    }

                </Stack>
                <Stack space={1}>
                    <Text style={{ fontSize: 16, fontWeight: "500" }}>Email</Text>
                    {detail?.email_list.map((item, index) =>
                        <ItemPhoneEmailEdit item={item} key={index}
                            onUpdate={onUpdate}
                            detail={detail}
                            index={index}
                            type="email"
                        />
                    )}
                    {detail?.email_list.length === 0 &&
                        <Text style={fontStyles.txtNormal}>Chưa có email</Text>
                    }
                    {detail?.email_list && detail?.email_list?.length < 3 &&
                        <TouchableOpacity style={{ flexDirection: 'row' }}>
                            <IconBase name="add-outline" size={16} color={ColorsBase.blue[400]} />
                            <Text style={{ color: ColorsBase.blue[400], marginLeft: 4 }}>Thêm mới</Text>
                        </TouchableOpacity>
                    }
                </Stack>
                
            </Stack>
        </ScrollView>
    </SafeAreaView>
})