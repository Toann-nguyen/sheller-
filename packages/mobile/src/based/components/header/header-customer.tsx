import { Colors, Fonts, fontStyles } from 'app-assets';
import { useStores } from "app-store";
import { observer } from 'mobx-react';
import { Menu, Pressable, Row, Stack } from 'native-base';
import React, { useEffect, useRef, useState } from 'react';
import { Animated, DeviceEventEmitter, LayoutAnimation, Text, TouchableOpacity, UIManager, View } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { IconBase } from '../common';
import styles from './styles/contact';
// import Swipeable from 'react-native-swipeable';
import { NavigationContext } from '@react-navigation/native';
import { isNullOrEmpty } from "app-common";
import { hitSlop } from "core-assets";
import { CustomerModel } from 'core-model';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import Swipeable from 'react-native-gesture-handler/Swipeable';
import { InfoCustomerContainer } from '../../../containers/customer/info-customer-container';
import { UpdatePhoneContactUC } from '../../../containers/selection/update-phone';

UIManager.setLayoutAnimationEnabledExperimental &&
  UIManager.setLayoutAnimationEnabledExperimental(true);

interface IProps {
  style?: any
  leftButton?: boolean;
  showBag?: boolean;
  customerData?: CustomerModel;
  defaultHide?: boolean;
}
export const HeaderCustomer = observer(({ defaultHide, customerData, style, leftButton }: IProps) => {
  const navigation = React.useContext(NavigationContext);
  const [showInfo, setShowInfo] = useState<boolean>(true)
  const { callStore } = useStores();
  const [rightButtons, setRightButtons] = useState<any>()
  const refSwiper = useRef<any>(null);
  const [action, setAction] = useState<boolean>(false);
  let [height, setHeight] = useState(60)
  const onGoBack = () => {
    navigation?.goBack();
  };

  useEffect(() => {
    if (defaultHide !== undefined) {
      onToggle();
    }
  }, [defaultHide !== undefined])

  const onToggle = () => {
    LayoutAnimation.easeInEaseOut();
    setHeight(showInfo ? 0 : 60)
    setShowInfo(!showInfo)
  }

  const onCall = (phone) => {
    callStore.openDetailCustomer(customerData, phone)
    // refSwiper?.current.recenter();
  }

  const renderRightMenu = () => {
    return <Menu
      backgroundColor={'#393C41'}
      p={1}
      trigger={triggerProps => {
        return <Pressable style={{ marginLeft: 12 }} accessibilityLabel="More options menu" {...triggerProps}>
          <Icon name='ios-ellipsis-vertical' size={24} />
        </Pressable>
      }}>
      <Menu.Item flexDirection={'row'} marginX={2} borderColor="white"
        onPress={() => navigation?.navigate('CustomersUpdateScreen', { data: customerData })}
      >
        <IconBase name="describe-outline" size={16} color="#fff" />
        <Text style={{ fontSize: 12, marginLeft: 8, color: '#fff' }}>Chỉnh sửa thông tin</Text>
      </Menu.Item>
      {/* <Menu.Item flexDirection={'row'} marginX={2}>
        <IconBase name="share-outline" size={16} color="#fff" />
        <Text style={{ fontSize: 12, marginLeft: 8, color: '#fff' }}>Chia sẻ</Text>
      </Menu.Item> */}
    </Menu>
  }

  useEffect(() => {
    let lst: any;
    if (customerData?.phone_number) {
      lst = [<TouchableOpacity
        onPress={() => onCall(customerData.phone_number)}
        style={{ zIndex: 9999, width: 80, height: 44, justifyContent: 'center', alignItems: 'center', backgroundColor: Colors.primary[1], borderLeftWidth: 1, borderColor: "#fff" }}>
        <IconBase name='call' size={20} color='#fff' />
        <Text style={{ fontSize: 10, fontFamily: Fonts.family.SFProDisplay, color: '#fff' }}>{customerData.phone_number}</Text>
      </TouchableOpacity>]
    }
    if (customerData?.phone_number2) {
      const button = <TouchableOpacity
        onPress={() => onCall(customerData.phone_number2)}
        style={{ width: 80, height: 44, justifyContent: 'center', alignItems: 'center', backgroundColor: Colors.primary[1], borderLeftWidth: 1, borderColor: "#fff" }}>
        <IconBase name='call' size={20} color='#fff' />
        <Text style={{ fontSize: 10, fontFamily: Fonts.family.SFProDisplay, color: '#fff' }}>{customerData.phone_number2}</Text>
      </TouchableOpacity>
      lst = [...lst, button]
    }
    if (customerData?.phone_number3) {
      const button = <TouchableOpacity
        onPress={() => onCall(customerData.phone_number3)}
        style={{ width: 80, height: 44, justifyContent: 'center', alignItems: 'center', backgroundColor: Colors.primary[1], borderLeftWidth: 1, borderColor: "#fff" }}>
        <IconBase name='call' size={20} color='#fff' />
        <Text style={{ fontSize: 10, fontFamily: Fonts.family.SFProDisplay, color: '#fff' }}>{customerData.phone_number3}</Text>
      </TouchableOpacity>
      lst = [...lst, button]
    }

    setRightButtons(lst)
  }, [customerData])

  const onUpdatePhoneContact = async () => {
    const uc = new UpdatePhoneContactUC(customerData);
    let res = await uc.process();
    if (!res)
      return;
    else {
      DeviceEventEmitter.emit("refreshDetail")
    }
  }

  const renderLeftActions = (progress, dragX) => {
    const trans = dragX.interpolate({
      inputRange: [0, 50, 100, 101],
      outputRange: [0, 0, 0, 1],
    });
    return (
      <Animated.Text
        style={[
          {
            transform: [{ translateX: trans }],
          },
        ]}>
        {rightButtons}
      </Animated.Text>
    );
  };

  return (
    <>
      <View style={[styles.container, style]}>
        <View style={styles.viewBtnLeft}>
          {leftButton && (
            <TouchableOpacity
              onPress={onGoBack}
              style={styles.leftButton}
              hitSlop={{
                top: 10,
                left: 15,
                bottom: 10,
                right: 10,
              }}
            >
              <Icon name={"chevron-back-outline"} style={styles.iconLeft} />
            </TouchableOpacity>
          )}
        </View>
        <TouchableOpacity style={styles.viewTitle}
          onPress={() => onToggle()}
        >
          <Text numberOfLines={1} style={fontStyles.titleLarge}>
            {customerData?.company ? customerData?.company?.company_name : customerData?.name}
          </Text>
          <Icon name={!showInfo ? 'chevron-down-outline' : "chevron-up"} size={20} style={{ marginLeft: 4 }} />
        </TouchableOpacity>
        <View style={styles.viewBtnRight}>
          {renderRightMenu()}
        </View>
      </View>
      {isNullOrEmpty(customerData?.phone_number) &&
        <Row px={3} space={2}>
          <Row space={2}>
            <IconBase name='mobile-outline' size={16} />
            <Text style={fontStyles.txtNormal}>Chưa có</Text>
          </Row>
          <TouchableOpacity hitSlop={hitSlop} onPress={onUpdatePhoneContact}>
            <Text style={fontStyles.txtLink}>(Cập nhật ngay)</Text>
          </TouchableOpacity>
        </Row>
      }
      {customerData?.company &&
        <Stack px={3} py={1}>
          <Text style={fontStyles.title}>Đầu mối: {customerData?.name}</Text>
        </Stack>
      }
      {!isNullOrEmpty(customerData?.phone_number) &&
        <GestureHandlerRootView>
          <Swipeable renderRightActions={renderLeftActions}
            enabled={rightButtons?.length > 1}
            onSwipeableOpen={() => {
              LayoutAnimation.easeInEaseOut();
              setAction(true)
            }}
            onSwipeableWillOpen={() => {
              LayoutAnimation.easeInEaseOut();
              setAction(true)
            }}
            onSwipeableWillClose={() => {
              LayoutAnimation.easeInEaseOut();
              setAction(false)
            }}
            onSwipeableClose={() => {
              LayoutAnimation.easeInEaseOut();
              setAction(false)
            }}
            ref={refSwiper}
          >
            <TouchableOpacity activeOpacity={1}
              style={{
                backgroundColor: Colors.primary[2], height: 44, alignItems: 'center', flexDirection: 'row',
                paddingHorizontal: 12,
                justifyContent: 'space-between'
              }}>
              <Stack flexDirection={'row'} alignItems="center">
                <IconBase name='mobile-outline' size={16} />
                <Text style={{ fontFamily: Fonts.family.SFProDisplay, marginLeft: 8 }}>{customerData?.phone_number}</Text>
              </Stack>
              {!action &&
                <TouchableOpacity
                  onPress={() => onCall(customerData?.phone_number)}
                  onLongPress={() => {
                    refSwiper.current.openRight();
                  }}
                  style={{ width: 28, height: 28, backgroundColor: Colors.primary[1], borderRadius: 14, justifyContent: 'center', alignItems: 'center' }}>
                  <IconBase name='call' size={16} color="#fff" />
                </TouchableOpacity>
              }
            </TouchableOpacity>
          </Swipeable>
        </GestureHandlerRootView>
      }
      <Animated.View
        style={{
          minHeight: height,
          backgroundColor: '#fff'
        }}
      >
        {showInfo &&
          <InfoCustomerContainer data={customerData} />
        }
      </Animated.View>
    </>
  );
})

