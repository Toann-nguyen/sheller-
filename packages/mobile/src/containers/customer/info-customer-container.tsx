import { TextIconBase } from "app-component";
import { CustomerModel } from 'core-model';
import { observer } from 'mobx-react';
import { Stack } from "native-base";
import * as React from 'react';
import { StyleSheet, View } from "react-native";

interface IProps {
    data?: CustomerModel
}
export const InfoCustomerContainer = observer(({ data }: IProps) => {

    return (
        <View style={styles.container}>
            <Stack space={1}>
                <TextIconBase
                    icon="mail-outline"
                    text={data?.email || "Không có dữ liệu"}
                    iconSize={18}
                />
                <TextIconBase
                    icon="location-outline"
                    text={data?.company?.company_address || "Không có dữ liệu"}
                    iconSize={18}
                />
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