import { Colors, fontStyles } from "app-assets";
import { getStatusBarHeight } from "app-common";
import { IconBase } from "app-component";
import { ROLE, TYPE_DATE } from 'core-assets';
import { checkPermission } from "core-common";
import { observer } from "mobx-react";
import { Row, Stack } from "native-base";
import * as React from 'react';
import { DeviceEventEmitter, RefreshControl, ScrollView, StatusBar, Text, TouchableOpacity, View } from "react-native";
import Icon from 'react-native-vector-icons/Ionicons';
import { ModalMultiBag } from "../../../containers/bag/modal-multi-bag";
import { DashboardMenu } from "../../../containers/home/dashboad-menu";
import { DashboardCallHistory } from "../../../containers/home/dashboard-call-history";
import { DashBoardDetailCallHistory } from "../../../containers/home/dashboard-detail-call-history";
import { DashboardOrderHome } from "../../../containers/home/dashboard-order-home";
import { LevelTarget } from "../../../containers/home/level-target";
import { ProductBestSale } from "../../../containers/home/product-best-sale";
import { TopSale } from "../../../containers/home/top-sale";
import styles from "./styles/home";

interface IProps {
  navigation: any
}
export const HomeScreen = observer(({ navigation }: IProps) => {
  const [dateType, setDateType] = React.useState<TYPE_DATE>(TYPE_DATE.TODAY);
  const refBag = React.useRef<any>(null);
  const refreshControl = () => {
    return (
      <RefreshControl
        onRefresh={onRefresh}
        refreshing={false}
        progressViewOffset={30}
      />
    );
  }

  const onRefresh = () => {
    DeviceEventEmitter.emit('refreshDashboard')
  }

  return (
    <View style={styles.container}>
      <StatusBar translucent barStyle="dark-content" backgroundColor="transparent" />
      <ScrollView
        showsVerticalScrollIndicator={false}
        style={styles.scollview}
        refreshControl={refreshControl()}
        contentContainerStyle={{ paddingBottom: 100, paddingTop: getStatusBarHeight() + 20, }}
      >
        <Stack backgroundColor={Colors.primary[1]} w="100%"
          height={150} position="absolute" top={0}
        />
        <Stack px={3} flexDirection="row" alignItems={'center'} justifyContent="space-between">
          <Row space={1} alignItems="center">
            <Icon name="location-outline" size={18} color="#fff" />
            <Text style={fontStyles.txtWhiteLarge}>315 Bạch Mai</Text>
            <Icon name="chevron-down-sharp" size={20} color="#fff" />
          </Row>
          <Row space={2}>
            <TouchableOpacity onPress={() => { refBag.current.open() }}>
              <IconBase name="multicart-outline" size={24} color="#fff" />
            </TouchableOpacity>
            <TouchableOpacity>
              <Icon name="notifications-outline" size={24} color="#fff" />
            </TouchableOpacity>
          </Row>
        </Stack>
        <DashboardOrderHome navigation={navigation} showActionDetail callBackDateType={(value) => setDateType(value)} />

        <DashboardMenu />
        {checkPermission(ROLE.ROLE_TYPE_OWS_SALE_STAFF) &&
          <DashBoardDetailCallHistory />
        }
        {(checkPermission(ROLE.ROLE_TYPE_ADMIN) || checkPermission(ROLE.ROLE_TYPE_OWS_SALE_MANAGER)) &&
          <DashboardCallHistory />
        }
        {!(checkPermission(ROLE.ROLE_TYPE_ADMIN) || checkPermission(ROLE.ROLE_TYPE_OWS_SALE_MANAGER)) &&
          <LevelTarget />
        }
        <TopSale />
        <ProductBestSale />
      </ScrollView>
      <ModalMultiBag ref={refBag} />
    </View>
  );
})