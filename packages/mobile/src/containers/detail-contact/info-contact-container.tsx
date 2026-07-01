import { Fonts, fontStyles } from "app-assets";
import { IconBase, TextIconBase } from "app-component";
import { ContactModel } from "core-model";
import { observer } from 'mobx-react';
import moment from "moment";
import { Stack } from "native-base";
import * as React from 'react';
import { StyleSheet, Text, View } from "react-native";

interface IProps {
    data?: ContactModel
}
export const InfoContactContainer = observer(({ data }: IProps) => {
    let address = data?.default_address ? `${data.default_address.address}, ${data.default_address.ward}, ${data.default_address.district}, ${data.default_address.province}` : "Không có dữ liệu";

    let dataGender = [
        {
            id: 1,
            name: 'Nữ'
        },
        {
            id: 2,
            name: 'Nam'
        },
        {
            id: 3,
            name: 'Khác'
        }
    ]

    return (
        <View style={styles.container}>
            <Stack space={1}>
                {data?.email_list && data?.email_list.length > 0 && data?.email_list.map((item, index) =>
                    <TextIconBase
                        key={index}
                        icon="mail-outline"
                        text={item || "Không có dữ liệu"}
                        iconSize={18}
                    />
                )}
                <TextIconBase
                    icon="location-outline"
                    text={address}
                    iconSize={18}
                />
                {String(data?.gender) !== "0" &&
                    <TextIconBase
                        icon="gender-outline"
                        text={dataGender.find(x => x.id === data?.gender)?.name || "Không có dữ liệu"}
                        iconSize={18}
                    />
                }
                <Stack flexDirection={"row"}>
                    <IconBase name="clock-outline" size={18} />
                    <Text style={{ fontFamily: Fonts.family.SFProDisplay, marginLeft: 8 }}>
                        Sản xuất: {data?.created_at ? moment(data.created_at).format('DD/MM/YYYY') : 'Không có dữ liệu'} {" - "}
                        Nhập vào: {data?.imported_at ? moment(data.imported_at).format('HH:mm DD/MM/YYYY ') : 'Không có dữ liệu'}
                    </Text>
                </Stack>
                {data?.latest_care_at &&
                    <TextIconBase
                        icon="clock-outline"
                        text={"Chăm sóc cuối: " + moment(data?.latest_care_at).format('HH:mm DD/MM/YYYY')}
                        iconSize={18}
                    />
                }
                {data?.callback_at &&
                    <TextIconBase
                        icon="clock-outline"
                        text={"Gọi lại: " + moment(data?.callback_at).format('HH:mm DD/MM/YYYY')}
                        iconSize={18}
                        textStyle={moment(data?.callback_at).isBefore() ? fontStyles.txtOrange : fontStyles.txtBlue}
                    />
                }
                {data?.created_by_name &&
                    <TextIconBase
                        icon="profile-outline"
                        text={"Người tạo: " + data?.created_by_name}
                        iconSize={18}
                    />
                }
            </Stack>

        </View>
    );
})


const styles = StyleSheet.create({
    container: {
        paddingHorizontal: 12,
        marginTop: 4,
        // paddingVertical: 8,
    },
})