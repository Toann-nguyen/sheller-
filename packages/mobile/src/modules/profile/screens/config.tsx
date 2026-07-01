import { Colors } from "app-assets";
import { Default } from "app-component";
import { observer } from "mobx-react";
import * as React from 'react';
import { Text, TouchableOpacity, View } from "react-native";
import Icon from "react-native-vector-icons/Ionicons";
import styles from "./styles/settings";

const menu_setting = [
  {
    id: 0,
    title: 'Thiết lập phiếu thu',
    icon: 'receipt-outline',
    screen: 'SettingBillPrinterScreen'
  },
  {
    id: 1,
    title: 'Thiết lập máy in',
    icon: 'print-outline',
    screen: 'PrinterManagerScreen'
  },
]

interface IProps {
  navigation: any
}
export const ConfigScreen = observer(({ navigation }: IProps) => {
  const onNavigate = (item) => {
    navigation.navigate(item.screen)
  }
  return (
    <View style={styles.container}>
      <Default title="Thiết lập" leftButton />
      {menu_setting.map((item, index) =>
        <TouchableOpacity key={index}
          onPress={() => onNavigate(item)}
          style={{ flexDirection: 'row', paddingHorizontal: 16, paddingVertical: 12, alignItems: 'center', borderBottomWidth: 1, borderBottomColor: Colors.border.Gray }}>
          <Icon name={item.icon} size={18} color={Colors.text.Black} />
          <Text style={{ color: Colors.text.Black, marginLeft: 8, fontSize: 14 }}>{item.title}</Text>
          {/* {item.screen === 'SettingPhoneScreen' &&
            <Text style={{ position: "absolute", right: 16, fontSize: 12, color: Colors.text.Orange }}>Mặc định: {callStore?.phone_default?.name}</Text>
          } */}
        </TouchableOpacity>
      )}

    </View>
  );
})