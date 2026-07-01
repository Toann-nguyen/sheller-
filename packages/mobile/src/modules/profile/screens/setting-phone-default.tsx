import { Colors } from "app-assets";
import { Default } from "app-component";
import { useStores } from "app-store";
import { useCoreStores } from "core-store";
import { observer } from "mobx-react";
import { Checkbox } from "native-base";
import * as React from 'react';
import { Text, TouchableOpacity, View } from "react-native";
import styles from "./styles/settings-phone";


interface IProps {
    navigation: any
}
export const SettingPhoneScreen = observer(({ navigation }: IProps) => {
    const { callStore } = useStores();
    const { sessionStore } = useCoreStores();
    return (
        <View style={styles.container}>
            <Default title="Số máy mặc định" leftButton />
            {sessionStore.profile?.call_accounts && sessionStore.profile?.call_accounts.filter(x => x.api_version === 'v2').map((item, index) =>
                <TouchableOpacity key={index}
                    onPress={() => callStore.phone_default = item}
                    style={{
                        flexDirection: 'row', justifyContent: 'space-between',
                        paddingHorizontal: 16, paddingVertical: 12,
                        borderBottomWidth: 1, borderBottomColor: Colors.border.Gray
                    }}>
                    <Text>{item.username}</Text>
                    <Checkbox value={""} isChecked={item.id === callStore.phone_default?.id}
                        onChange={() => callStore.phone_default = item}
                    />
                </TouchableOpacity>
            )}
        </View>
    );
})