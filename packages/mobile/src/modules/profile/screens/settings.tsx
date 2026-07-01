import { CommonActions } from "@react-navigation/native";
import { Colors, fontStyles } from "app-assets";
import { Default } from "app-component";
import { useStores } from "app-store";
import { useCoreStores } from "core-store";
import { observer } from "mobx-react";
import { Row, Switch } from "native-base";
import * as React from 'react';
import { Text, TouchableOpacity, View } from "react-native";
import Icon from "react-native-vector-icons/Ionicons";
import styles from "./styles/settings";

const menu_setting = [
  {
    id: 2,
    title: 'Tài khoản và mật khẩu',
    icon: 'person',
    screen: 'UpdateProfileScreen'
  },
  {
    id: 0,
    title: 'Tài khoản VOIP',
    icon: 'call',
    screen: 'SettingPhoneScreen'
  },
  {
    id: 1,
    title: 'Các giá trị mặc định',
    icon: 'list',
    screen: ''
  },

]

interface IProps {
  navigation: any
}
export const SettingsScreen = observer(({ navigation }: IProps) => {
  const { callStore, uiStore } = useStores();
  const { sessionStore } = useCoreStores();
  const onNavigate = (item) => {
    if (item.screen === 'LoginScreen') {
      sessionStore.onLogout();
      callStore.phone_default = undefined;
      navigation.dispatch(
        CommonActions.reset({
          index: 1,
          routes: [
            {
              name: 'LoginScreen',
            }]
        }))
    } else {
      navigation.navigate(item.screen)
    }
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
      <Row py={3} px={4} justifyContent="space-between" alignItems={"center"}>
        <Text style={fontStyles.txtNormal}>{`Đăng nhập ${sessionStore.isSupportedFaceId ? "FaceId" : "vân tay"}`}</Text>
        <Switch isChecked={uiStore.isLoginFaceId} onValueChange={(value) => { uiStore.isLoginFaceId = value }} />
      </Row>
    </View>
  );
})